import {Redirect, router} from "expo-router";
import {Button} from "@/components/Button";
import {ButtonGroup} from "@/components/ButtonGroup";
import {IntroText} from "@/components/IntroText";
import {LoadingScreen} from "@/components/LoadingScreen";
import {LogoHeader} from "@/components/LogoHeader";
import {PageContainer} from "@/components/PageContainer";
import {COLORS} from "@/constants/colors";
import {useAuthStore} from "@/state/useAuthStore";

export default function LandingScreen() {
    const isInitialized = useAuthStore((state) => state.isInitialized);
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

    // Until the saved session is checked, show only the loading screen,
    // so a logged-in visitor never sees the welcome page.
    if (!isInitialized) return <LoadingScreen />;
    // A visitor with a saved session skips the welcome page.
    if (isAuthenticated) return <Redirect href="/explanation" />;

    return (
        <PageContainer>
            <LogoHeader />

            <IntroText
                title="Welkom op Campus Connect"
                body="Ontdek de campus op je eigen tempo. Scan de QR-codes op de borden en leer alles over je toekomstige opleiding."
            />

            <ButtonGroup>
                <Button label="Registreren" onPress={() => router.push("/register")} testID="landing-register-button" />
                <Button
                    label="Inloggen"
                    onPress={() => router.push("/login")}
                    textColor={COLORS.onPrimary}
                    backgroundColor={COLORS.primary}
                    borderColor={COLORS.onPrimary}
                    testID="landing-login-button"
                />
            </ButtonGroup>
        </PageContainer>
    );
}
