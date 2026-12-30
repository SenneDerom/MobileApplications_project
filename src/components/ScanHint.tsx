import {ActivityIndicator, StyleSheet} from "react-native";
import {Text} from "@/components/primitives/Text";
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
        textAlign: "center",
    },
});
