import {StyleSheet, Text} from "react-native";
import {COLORS} from "@/constants/colors";
import {MAX_HEADING_SCALE} from "@/constants/typography";

type RoomDetailsProps = {
    title: string;
    location?: string | null;
    information?: string | null;
}

export function RoomDetails({title, location, information}: RoomDetailsProps) {
    return (
        <>
            {/* Restaurant and coffee lounge have no location in the database. */}
            {location ? <Text style={styles.eyebrow}>Lokaal {location}</Text> : null}
            <Text style={styles.title} accessibilityRole="header" maxFontSizeMultiplier={MAX_HEADING_SCALE}>{title}</Text>
            {information ? <Text style={styles.information}>{information}</Text> : null}
        </>
    );
}

const styles = StyleSheet.create({
    eyebrow: {
        color: COLORS.primaryDark,
        fontSize: 12,
        fontFamily: "WorkSans_700Bold",
        letterSpacing: 1,
        textTransform: "uppercase",
    },
    title: {
        color: COLORS.onCard,
        fontSize: 28,
        fontFamily: "WorkSans_700Bold",
        lineHeight: 34,
    },
    information: {
        marginTop: 4,
        color: COLORS.onCardMuted,
        fontSize: 16,
        fontFamily: "WorkSans_400Regular",
        lineHeight: 24,
    },
});
