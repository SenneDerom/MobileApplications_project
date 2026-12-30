import {View, StyleSheet} from "react-native";
import {Icon} from "@/components/primitives/Icon";
import {Text} from "@/components/primitives/Text";
import {COLORS} from "@/constants/colors";
import {MAX_FIXED_SPACE_SCALE} from "@/constants/typography";

type TourStopBadgeProps = {
    number: number;
    visited: boolean;
}

export function TourStopBadge({number, visited}: TourStopBadgeProps) {
    if (visited) {
        return (
            <View style={[styles.badge, styles.visited]}>
                <Icon name="checkmark" size={20} color={COLORS.onPrimary} />
            </View>
        );
    }

    return (
        <View style={[styles.badge, styles.notVisited]}>
            <Text weight="bold" style={styles.number} maxFontSizeMultiplier={MAX_FIXED_SPACE_SCALE}>{number}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    badge: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: "center",
        alignItems: "center",
    },
    visited: {
        backgroundColor: COLORS.success,
    },
    notVisited: {
        borderWidth: 1,
        borderColor: COLORS.badgeBorder,
        backgroundColor: COLORS.card,
    },
    number: {
        color: COLORS.onCardMuted,
        fontSize: 15,
    },
});
