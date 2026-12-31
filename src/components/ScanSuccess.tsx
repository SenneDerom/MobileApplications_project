import {StyleSheet, View} from "react-native";
import {Icon} from "@/components/primitives/Icon";
import {Text} from "@/components/primitives/Text";
import {COLORS} from "@/constants/colors";
import {useIosAnnouncement} from "@/lib/useIosAnnouncement";

const SUCCESS = "Code succesvol gescand";

type ScanSuccessProps = {
    stopTitle: string;
}

// Confirmation over the camera, shown just before the page of the stop opens.
export function ScanSuccess({stopTitle}: ScanSuccessProps) {
    useIosAnnouncement(`${SUCCESS}. ${stopTitle}`);

    return (
        <View style={styles.card} accessibilityRole="alert" accessibilityLiveRegion="assertive" testID="scan-success">
            <Icon name="checkmark-circle" size={56} color={COLORS.success} />
            <Text weight="bold" style={styles.title}>{SUCCESS}</Text>
            <Text style={styles.stop}>{stopTitle}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        alignItems: "center",
        gap: 8,
        paddingVertical: 24,
        paddingHorizontal: 28,
        borderRadius: 20,
        // The signs are white too, so the card needs a border to stand out.
        borderWidth: 3,
        borderColor: COLORS.success,
        backgroundColor: COLORS.card,
    },
    title: {
        color: COLORS.onCard,
        fontSize: 18,
        lineHeight: 24,
        textAlign: "center",
    },
    stop: {
        color: COLORS.onCardMuted,
        fontSize: 15,
        lineHeight: 22,
        textAlign: "center",
    },
});
