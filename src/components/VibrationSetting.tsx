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
            <Text style={styles.label}>Trillen bij scannen</Text>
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
    label: {
        flex: 1,
        color: COLORS.onCard,
        fontSize: 16,
        fontFamily: "WorkSans_600SemiBold",
        lineHeight: 24,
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
        backgroundColor: COLORS.badgeBorder,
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
