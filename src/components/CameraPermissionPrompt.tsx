import {StyleSheet, View} from "react-native";
import {Button} from "@/components/Button";
import {Text} from "@/components/primitives/Text";
import {COLORS} from "@/constants/colors";
import {useIosAnnouncement} from "@/lib/useIosAnnouncement";

export type CameraProblem = "blocked" | "failed";

const PERMISSION_TEXT = "De app heeft toegang tot je camera nodig om QR-codes te scannen.";
const PROBLEM_TEXT: Record<CameraProblem, string> = {
    blocked: "Je browser blokkeert de camera. Sta de camera toe in de instellingen van deze website en probeer opnieuw.",
    failed: "De camera kon niet starten. Sluit andere apps die de camera gebruiken en probeer opnieuw.",
};

type CameraPermissionPromptProps = {
    canAskAgain: boolean;
    problem?: CameraProblem;
    onPress: () => void;
}

export function CameraPermissionPrompt({canAskAgain, problem, onPress}: CameraPermissionPromptProps) {
    const problemText = problem !== undefined ? PROBLEM_TEXT[problem] : undefined;
    const permissionLabel = canAskAgain ? "Geef toegang tot camera" : "Open instellingen";

    useIosAnnouncement(problemText);

    return (
        <View style={styles.container}>
            <Text style={styles.text} accessibilityLiveRegion="polite">
                {problemText ?? PERMISSION_TEXT}
            </Text>
            <Button
                label={problem !== undefined ? "Opnieuw proberen" : permissionLabel}
                variant="primary"
                onPress={onPress}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignSelf: "stretch",
        alignItems: "center",
        gap: 16,
    },
    text: {
        color: COLORS.onPrimary,
        fontSize: 15,
        lineHeight: 22,
        textAlign: "center",
    },
});
