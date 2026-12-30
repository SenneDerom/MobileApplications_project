import {Pressable, StyleSheet, Text, View} from "react-native";
import {COLORS} from "@/constants/colors";

type VibrationSettingProps = {
    enabled: boolean;
    disabled: boolean;
    onChange: (enabled: boolean) => void;
}

export function VibrationSetting({enabled, disabled, onChange}: VibrationSettingProps) {
    return (
        <View style={styles.row}>
            <View style={styles.textContainer}>
                <Text style={styles.label}>Trillen bij scannen</Text>
                <Text style={styles.description}>Je telefoon trilt kort als de camera een stop herkent.</Text>
            </View>
            <Pressable
                onPress={() => onChange(!enabled)}
                disabled={disabled}
                accessibilityRole="switch"
                accessibilityLabel="Trillen bij scannen"
                accessibilityState={{checked: enabled, disabled}}
                aria-checked={enabled}
                testID="vibration-switch"
                style={styles.switchTarget}
            >
                <View style={[styles.track, enabled ? styles.trackOn : styles.trackOff]}>
                    <View style={[styles.thumb, enabled ? styles.thumbOn : styles.thumbOff]} />
                </View>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    row: {
        minHeight: 48,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    textContainer: {
        flex: 1,
    },
    label: {
        color: COLORS.onCard,
        fontSize: 16,
        fontFamily: "WorkSans_600SemiBold",
        lineHeight: 24,
    },
    description: {
        color: COLORS.onCardMuted,
        fontSize: 14,
        fontFamily: "WorkSans_400Regular",
        lineHeight: 20,
    },
    switchTarget: {
        minWidth: 48,
        minHeight: 48,
        alignItems: "center",
        justifyContent: "center",
    },
    track: {
        width: 52,
        height: 32,
        justifyContent: "center",
        padding: 3,
        borderRadius: 16,
    },
    trackOn: {
        alignItems: "flex-end",
        backgroundColor: COLORS.primary,
    },
    trackOff: {
        alignItems: "flex-start",
        backgroundColor: COLORS.inputBorder,
    },
    thumb: {
        width: 26,
        height: 26,
        borderRadius: 13,
        backgroundColor: COLORS.card,
    },
    thumbOn: {
        alignSelf: "flex-end",
    },
    thumbOff: {
        alignSelf: "flex-start",
    },
});
