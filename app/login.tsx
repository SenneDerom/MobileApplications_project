import {useState} from "react";
import {Redirect, router} from "expo-router";
import {AuthLayout} from "@/components/AuthLayout";
import {Button} from "@/components/Button";
import {FormError} from "@/components/FormError";
import {TextField} from "@/components/TextField";
import {TextLink} from "@/components/TextLink";
import {COLORS} from "@/constants/colors";
import {authErrorMessage} from "@/services/authService";
import {useAuthStore} from "@/state/useAuthStore";

export default function LoginScreen() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const login = useAuthStore((state) => state.login);
    const isLoading = useAuthStore((state) => state.isLoading);
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

    if (isAuthenticated) return <Redirect href="/explanation" />;

    async function handleLogin() {
        setError(null);
        if (email.trim() === "" || password === "") {
            setError("Vul je e-mailadres en wachtwoord in.");
            return;
        }
        try {
            await login(email, password);
            router.replace("/explanation");
        } catch (err: unknown) {
            setError(authErrorMessage(err));
        }
    }

    return (
        <AuthLayout
            title="Inloggen"
            intro="Log in om je rondleiding verder te zetten. Je voortgang wordt bewaard."
            footer={<TextLink label="Nog geen account? Registreer" onPress={() => router.replace("/register")} testID="register-link" />}
        >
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
                secureTextEntry
                autoComplete="current-password"
                textContentType="password"
                returnKeyType="go"
                onSubmitEditing={() => void handleLogin()}
                testID="password-input"
            />
            {error !== null && <FormError message={error} />}
            <Button
                label="Inloggen"
                onPress={() => void handleLogin()}
                isLoading={isLoading}
                backgroundColor={COLORS.primary}
                textColor={COLORS.onPrimary}
                testID="login-button"
            />
        </AuthLayout>
    );
}
