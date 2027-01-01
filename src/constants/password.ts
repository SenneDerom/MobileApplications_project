// Must match the minimum password length in Supabase (Authentication > Sign In / Providers > Email).
// Supabase refuses a shorter password, even when the app accepts it.
export const MIN_PASSWORD_LENGTH = 8;

export const PASSWORD_HINT = `Gebruik minstens ${MIN_PASSWORD_LENGTH} tekens, bijvoorbeeld enkele woorden na elkaar.`;
export const PASSWORD_TOO_SHORT = `Je wachtwoord moet minstens ${MIN_PASSWORD_LENGTH} tekens lang zijn.`;
