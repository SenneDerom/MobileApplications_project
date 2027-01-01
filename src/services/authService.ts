import type { AuthError, User as SupabaseUser } from '@supabase/supabase-js';
import { MIN_PASSWORD_LENGTH } from '../constants/password';
import { supabase } from '../lib/supabase';
import type { User } from '../types/User';

function toUser(user: SupabaseUser): User {
  const fullName: unknown = user.user_metadata?.full_name;
  return {
    id: user.id,
    email: user.email ?? '',
    name: typeof fullName === 'string' ? fullName : '',
  };
}

const ERROR_MESSAGES: Record<string, string> = {
  invalid_credentials: 'E-mailadres of wachtwoord is fout.',
  user_already_exists: 'Er bestaat al een account met dit e-mailadres. Log in.',
  email_exists: 'Er bestaat al een account met dit e-mailadres. Log in.',
  weak_password: `Kies een sterker wachtwoord van minstens ${MIN_PASSWORD_LENGTH} tekens.`,
  email_address_invalid: 'Dit e-mailadres is ongeldig.',
  validation_failed: 'Controleer je e-mailadres en wachtwoord.',
  over_request_rate_limit: 'Te veel pogingen. Wacht even en probeer opnieuw.',
  over_email_send_rate_limit: 'Te veel pogingen. Wacht even en probeer opnieuw.',
  current_password_incorrect: 'Je huidige wachtwoord is fout.',
  password_same_as_current: 'Kies een ander wachtwoord dan je huidige.',
};

const GENERIC_ERROR = 'Er ging iets mis. Controleer je internetverbinding en probeer opnieuw.';

function toError(error: AuthError): Error {
  return new Error((error.code !== undefined && ERROR_MESSAGES[error.code]) || GENERIC_ERROR);
}

// Turns any thrown value into a message for the user.
export function authErrorMessage(error: unknown): string {
  return error instanceof Error && Object.values(ERROR_MESSAGES).includes(error.message)
    ? error.message
    : GENERIC_ERROR;
}

// Email confirmation is off in Supabase (no mail service), so sign-up logs the user in at once.
export async function register(name: string, email: string, password: string): Promise<User> {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: { data: { full_name: name.trim() } },
  });

  if (error) throw toError(error);

  if (data.session === null) {
    // Only happens when "Confirm email" is still on in the Supabase dashboard.
    console.error('Sign-up returned no session: turn off "Confirm email" in Supabase.');
    throw new Error(GENERIC_ERROR);
  }

  return toUser(data.session.user);
}

export async function login(email: string, password: string): Promise<User> {
  const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
  if (error) throw toError(error);
  return toUser(data.user);
}

export async function updateProfileName(name: string): Promise<User> {
  const { data, error } = await supabase.auth.updateUser({
    data: { full_name: name.trim() },
  });
  if (error) throw toError(error);
  return toUser(data.user);
}

export async function changePassword(email: string, currentPassword: string, newPassword: string): Promise<void> {
  const { error: verificationError } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password: currentPassword,
  });
  if (verificationError) {
    if (verificationError.code === 'invalid_credentials') {
      throw new Error(ERROR_MESSAGES.current_password_incorrect);
    }
    throw toError(verificationError);
  }

  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) throw toError(error);
}

// Revokes the refresh token on the server and removes the tokens from secure storage.
export async function logout(): Promise<void> {
  const { error } = await supabase.auth.signOut();
  if (error) {
    // Offline: at least remove the session on this device.
    await supabase.auth.signOut({ scope: 'local' });
  }
}

// Restores the session saved on the device, if any.
export async function getCurrentUser(): Promise<User | undefined> {
  const { data } = await supabase.auth.getSession();
  return data.session !== null ? toUser(data.session.user) : undefined;
}

// Deletes the account and its tour progress on the server, then removes the session on this device.
export async function deleteAccount(): Promise<void> {
  const { error } = await supabase.rpc('delete_own_account');
  if (error) {
    console.error(error);
    throw new Error(GENERIC_ERROR);
  }
  // The user no longer exists on the server, so only the local session is left to remove.
  await supabase.auth.signOut({ scope: 'local' });
}

// Calls the listener on every login, logout and token refresh.
export function onAuthChange(listener: (user: User | undefined) => void): () => void {
  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    listener(session !== null ? toUser(session.user) : undefined);
  });
  return () => data.subscription.unsubscribe();
}
