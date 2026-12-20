import {ActivityIndicator} from "react-native";
import {router} from "expo-router";
import {Button} from "@/components/Button";
import {ButtonGroup} from "@/components/ButtonGroup";
import {IntroText} from "@/components/IntroText";
import {LogoHeader} from "@/components/LogoHeader";
import {PageContainer} from "@/components/PageContainer";
import {COLORS} from "@/constants/colors";
import {useAuthStore} from "@/state/useAuthStore";

export default function LandingScreen() {
    const isInitialized = useAuthStore((state) => state.isInitialized);
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

    return (
        <PageContainer>
            <LogoHeader />

            <IntroText
                title="Welkom op Campus Connect"
                body="Ontdek de campus op je eigen tempo. Scan de QR-codes op de borden en leer alles over je toekomstige opleiding."
            />

            <ButtonGroup>
                {!isInitialized ? (
                    // Wait for the saved session, so the buttons don't switch after a moment.
                    <ActivityIndicator size="large" color={COLORS.onPrimary} accessibilityLabel="Laden" />
                ) : isAuthenticated ? (
                    <Button label="Start de rondleiding" onPress={() => router.push("/tour")} />
                ) : (
                    <>
                        <Button label="Registreren" onPress={() => router.push("/register")} testID="landing-register-button" />
                        <Button
                            label="Inloggen"
                            onPress={() => router.push("/login")}
                            textColor={COLORS.onPrimary}
                            backgroundColor={COLORS.primary}
                            borderColor={COLORS.onPrimary}
                            testID="landing-login-button"
                        />
                    </>
                )}
            </ButtonGroup>
        </PageContainer>
    );
}
