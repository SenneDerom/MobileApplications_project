import {Linking, Platform, StyleSheet, Text, View} from "react-native";
import {useCameraPermissions} from "expo-camera";
import {Button} from "@/components/Button";
import {Icon} from "@/components/primitives/Icon";
import {COLORS} from "@/constants/colors";

// Shows whether the app may use the camera, with a way to change it in the system settings.
// The app never shows its own permission dialog: only the OS dialog on the scan screen.
export function CameraAccessSetting() {
    const [permission] = useCameraPermissions();
    const granted = permission?.granted === true;
    const isWeb = Platform.OS === "web";

    return (
        <View style={styles.container}>
            <View style={styles.status}>
                <Icon
                    name={granted ? "checkmark-circle" : "close-circle"}
                    size={20}
                    color={granted ? COLORS.success : COLORS.onCardMuted}
                />
                <Text style={styles.statusLabel}>
                    {permission === null ? "Status laden..." : granted ? "Toegang gegeven" : "Geen toegang"}
                </Text>
            </View>
            {isWeb ? (
                <Text style={styles.hint}>Pas de toegang aan in de site-instellingen van je browser.</Text>
            ) : (
                <Button
                    label="Open instellingen"
                    onPress={() => void Linking.openSettings()}
                    backgroundColor={COLORS.primarySoft}
                    textColor={COLORS.primary}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: 12,
    },
    status: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    statusLabel: {
        color: COLORS.onCard,
        fontSize: 15,
        fontFamily: "WorkSans_600SemiBold",
    },
    hint: {
        color: COLORS.onCardMuted,
        fontSize: 14,
        fontFamily: "WorkSans_400Regular",
        lineHeight: 20,
    },
});
