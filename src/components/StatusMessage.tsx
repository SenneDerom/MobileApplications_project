import {StyleSheet} from "react-native";
import {Text} from "@/components/primitives/Text";
import {COLORS} from "@/constants/colors";
import {useIosAnnouncement} from "@/lib/useIosAnnouncement";

type StatusMessageProps = {
    message: string;
}

// Error or info message on a light background.
export function StatusMessage({message}: StatusMessageProps) {
    useIosAnnouncement(message);

    return (
        <Text weight="medium" style={styles.message} accessibilityRole="alert" accessibilityLiveRegion="assertive">
            {message}
        </Text>
    );
}

const styles = StyleSheet.create({
    message: {
        color: COLORS.onCard,
        fontSize: 15,
        lineHeight: 22,
    },
});
