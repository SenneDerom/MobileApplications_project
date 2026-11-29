import {StyleSheet, Text} from "react-native";
import {COLORS} from "@/constants/colors";

type StatusMessageProps = {
    message: string;
}

// Error or info message on a light background.
export function StatusMessage({message}: StatusMessageProps) {
    return <Text style={styles.message} accessibilityRole="alert">{message}</Text>;
}

const styles = StyleSheet.create({
    message: {
        color: COLORS.onCard,
        fontSize: 15,
        fontFamily: "WorkSans_600SemiBold",
        lineHeight: 22,
    },
});
