import {StyleSheet, Text, View} from "react-native";
import {Button} from "@/components/Button";
import {COLORS} from "@/constants/colors";

type CameraPermissionPromptProps = {
    canAskAgain: boolean;
    onPress: () => void;
}

export function CameraPermissionPrompt({canAskAgain, onPress}: CameraPermissionPromptProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>
                De app heeft toegang tot je camera nodig om QR-codes te scannen.
            </Text>
            <Button
                label={canAskAgain ? "Geef toegang tot camera" : "Open instellingen"}
                backgroundColor={COLORS.primary}
                textColor={COLORS.onPrimary}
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
        fontFamily: "WorkSans_400Regular",
        lineHeight: 22,
        textAlign: "center",
    },
});
