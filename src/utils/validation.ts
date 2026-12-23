// Input rules shared by the registration and account screens.
// The server checks the same things again: these rules only give quick feedback.

export const MIN_PASSWORD_LENGTH = 8;
// bcrypt, which Supabase uses for passwords, only reads the first 72 bytes.
const MAX_PASSWORD_LENGTH = 72;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;

export function validateName(name: string): string | null {
    const trimmed = name.trim();
    if (trimmed === "") return "Vul je volledige naam in.";
    if (trimmed.length > MAX_NAME_LENGTH) return `Je naam mag maximaal ${MAX_NAME_LENGTH} tekens lang zijn.`;
    return null;
}

export function validateEmail(email: string): string | null {
    const trimmed = email.trim();
    if (trimmed.length > MAX_EMAIL_LENGTH || !/^\S+@\S+\.\S+$/.test(trimmed)) return "Vul een geldig e-mailadres in.";
    return null;
}

export function validatePassword(password: string): string | null {
    if (password.length < MIN_PASSWORD_LENGTH) return `Je wachtwoord moet minstens ${MIN_PASSWORD_LENGTH} tekens lang zijn.`;
    if (password.length > MAX_PASSWORD_LENGTH) return `Je wachtwoord mag maximaal ${MAX_PASSWORD_LENGTH} tekens lang zijn.`;
    return null;
}
