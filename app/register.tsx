import {useState} from "react";
import {Redirect, router} from "expo-router";
import {AuthLayout} from "@/components/AuthLayout";
import {Button} from "@/components/Button";
import {FormError} from "@/components/FormError";
import {TextField} from "@/components/TextField";
import {TextLink} from "@/components/TextLink";
import {MIN_PASSWORD_LENGTH, PASSWORD_HINT, PASSWORD_TOO_SHORT} from "@/constants/password";
import {authErrorMessage} from "@/services/authService";
import {useAuthStore} from "@/state/useAuthStore";

function validate(name: string, email: string, password: string): string | undefined {
    if (name.trim() === "") return "Vul je volledige naam in.";
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return "Vul een geldig e-mailadres in.";
    if (password.length < MIN_PASSWORD_LENGTH) return PASSWORD_TOO_SHORT;
    return undefined;
}

export default function RegisterScreen() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string>();
    const register = useAuthStore((state) => state.register);
    const isLoading = useAuthStore((state) => state.isLoading);
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

    if (isAuthenticated) return <Redirect href="/explanation" />;

    async function handleRegister() {
        const invalid = validate(name, email, password);
        setError(invalid);
        if (invalid !== undefined) return;

        try {
            await register(name, email, password);
            router.replace("/explanation");
        } catch (err: unknown) {
            setError(authErrorMessage(err));
        }
    }

    return (
        <AuthLayout
            title="Account maken"
            intro="Maak een account om je voortgang in de rondleiding te bewaren."
            footer={<TextLink label="Al een account? Log in" onPress={() => router.replace("/login")} testID="login-link" />}
        >
            <TextField
                label="Volledige naam"
                value={name}
                onChangeText={setName}
                placeholder="Voornaam Achternaam"
                autoCapitalize="words"
                autoComplete="name"
                textContentType="name"
                returnKeyType="next"
                testID="name-input"
            />
            <TextField
                label="E-mailadres"
                value={email}
                onChangeText={setEmail}
                placeholder="naam@voorbeeld.be"
                keyboardType="email-address"
                autoComplete="email"
                textContentType="emailAddress"
                returnKeyType="next"
                testID="email-input"
            />
            <TextField
                label="Wachtwoord"
                value={password}
                onChangeText={setPassword}
                hint={PASSWORD_HINT}
                secureTextEntry
                autoComplete="new-password"
                textContentType="newPassword"
                returnKeyType="go"
                onSubmitEditing={() => void handleRegister()}
                testID="password-input"
            />
            {error !== undefined && <FormError message={error} />}
            <Button
                label="Registreren"
                onPress={() => void handleRegister()}
                isLoading={isLoading}
                variant="primary"
                testID="register-button"
            />
        </AuthLayout>
    );
}
