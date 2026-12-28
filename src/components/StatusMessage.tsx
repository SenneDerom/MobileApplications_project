import {StyleSheet, Text} from "react-native";
import {COLORS} from "@/constants/colors";
import {useIosAnnouncement} from "@/lib/useIosAnnouncement";

type StatusMessageProps = {
    message: string;
}

// Error or info message on a light background.
export function StatusMessage({message}: StatusMessageProps) {
    useIosAnnouncement(message);

    return (
        <Text style={styles.message} accessibilityRole="alert" accessibilityLiveRegion="assertive">
            {message}
        </Text>
    );
}

const styles = StyleSheet.create({
    message: {
        color: COLORS.onCard,
        fontSize: 15,
        fontFamily: "WorkSans_600SemiBold",
        lineHeight: 22,
    },
});
