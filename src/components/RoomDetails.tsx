import {StyleSheet} from "react-native";
import {Text} from "@/components/primitives/Text";
import {COLORS} from "@/constants/colors";
import {MAX_HEADING_SCALE} from "@/constants/typography";

type RoomDetailsProps = {
    title: string;
    location?: string;
    information?: string;
}

export function RoomDetails({title, location, information}: RoomDetailsProps) {
    return (
        <>
            {/* Restaurant and coffee lounge have no location in the database. */}
            {location !== undefined && <Text weight="bold" style={styles.eyebrow}>Lokaal {location}</Text>}
            <Text weight="bold" style={styles.title} accessibilityRole="header" maxFontSizeMultiplier={MAX_HEADING_SCALE}>{title}</Text>
            {information !== undefined && <Text style={styles.information}>{information}</Text>}
        </>
    );
}

const styles = StyleSheet.create({
    eyebrow: {
        color: COLORS.primaryDark,
        fontSize: 12,
        letterSpacing: 1,
        textTransform: "uppercase",
    },
    title: {
        color: COLORS.onCard,
        fontSize: 28,
        lineHeight: 34,
    },
    information: {
        marginTop: 4,
        color: COLORS.onCardMuted,
        fontSize: 16,
        lineHeight: 24,
    },
});
