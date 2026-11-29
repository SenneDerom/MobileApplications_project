import {ActivityIndicator, StyleSheet, Text} from "react-native";
import {COLORS} from "@/constants/colors";

type ScanHintProps = {
    text: string;
    checking: boolean;
}

// Hint under the viewfinder; shows a spinner while a scanned code is checked.
export function ScanHint({text, checking}: ScanHintProps) {
    if (checking) {
        return <ActivityIndicator color={COLORS.onPrimary} accessibilityLabel="Code controleren" />;
    }
    return <Text style={styles.hint}>{text}</Text>;
}

const styles = StyleSheet.create({
    hint: {
        color: COLORS.onPrimary,
        fontSize: 13,
        fontFamily: "WorkSans_400Regular",
        textAlign: "center",
    },
});
