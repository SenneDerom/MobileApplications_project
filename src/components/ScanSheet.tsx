import {ScrollView, StyleSheet} from "react-native";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import {Text} from "@/components/primitives/Text";
import {COLORS} from "@/constants/colors";
import {useIosAnnouncement} from "@/lib/useIosAnnouncement";

type ScanSheetProps = {
    title: string;
    body: string;
    error?: string | null;
    children?: React.ReactNode;
}

// White sheet at the bottom of the scan screen.
export function ScanSheet({title, body, error, children}: ScanSheetProps) {
    const insets = useSafeAreaInsets();
    useIosAnnouncement(error ?? null);

    return (
        <ScrollView
            style={styles.sheet}
            contentContainerStyle={[styles.content, {paddingBottom: insets.bottom + 24}]}
            keyboardShouldPersistTaps="handled"
        >
            <Text weight="bold" style={styles.title}>{title}</Text>
            <Text style={styles.body}>{body}</Text>
            {error ? <Text weight="medium" style={styles.error} accessibilityRole="alert" accessibilityLiveRegion="assertive">{error}</Text> : null}
            {children}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    sheet: {
        flexGrow: 0,
        // Leaves room for the camera when the text is enlarged; the sheet then scrolls.
        maxHeight: "60%",
        backgroundColor: COLORS.card,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
    },
    content: {
        paddingTop: 24,
        paddingHorizontal: 20,
        gap: 12,
    },
    title: {
        color: COLORS.onCard,
        fontSize: 18,
        lineHeight: 24,
    },
    body: {
        color: COLORS.onCardMuted,
        fontSize: 14,
        lineHeight: 21,
    },
    error: {
        color: COLORS.primary,
        fontSize: 14,
        lineHeight: 20,
    },
});
