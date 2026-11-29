import {StyleSheet, Text, View} from "react-native";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import {COLORS} from "@/constants/colors";

type ScanSheetProps = {
    title: string;
    body: string;
    error?: string | null;
    children?: React.ReactNode;
}

// White sheet at the bottom of the scan screen.
export function ScanSheet({title, body, error, children}: ScanSheetProps) {
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.sheet, {paddingBottom: insets.bottom + 24}]}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.body}>{body}</Text>
            {error ? <Text style={styles.error} accessibilityRole="alert">{error}</Text> : null}
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    sheet: {
        backgroundColor: COLORS.card,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingTop: 24,
        paddingHorizontal: 20,
        gap: 12,
    },
    title: {
        color: COLORS.onCard,
        fontSize: 18,
        fontFamily: "WorkSans_700Bold",
        lineHeight: 24,
    },
    body: {
        color: COLORS.onCardMuted,
        fontSize: 14,
        fontFamily: "WorkSans_400Regular",
        lineHeight: 21,
    },
    error: {
        color: COLORS.primary,
        fontSize: 14,
        fontFamily: "WorkSans_600SemiBold",
        lineHeight: 20,
    },
});
