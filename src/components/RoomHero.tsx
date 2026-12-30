import {StyleSheet, View} from "react-native";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import {RoundIconButton} from "@/components/RoundIconButton";
import {Icon} from "@/components/primitives/Icon";
import {Text} from "@/components/primitives/Text";
import {COLORS} from "@/constants/colors";

type RoomHeroProps = {
    onBack: () => void;
    scanned: boolean;
}

export function RoomHero({onBack, scanned}: RoomHeroProps) {
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.hero, {paddingTop: insets.top + 12}]}>
            <RoundIconButton
                icon="arrow-back"
                label="Terug"
                onPress={onBack}
                backgroundColor={COLORS.card}
                iconColor={COLORS.onCard}
            />
            <View style={styles.icon}>
                <Icon name="business-outline" size={40} color={COLORS.onPrimary} />
            </View>
            {scanned && (
                <View style={styles.badge}>
                    <Icon name="checkmark-circle" size={16} color={COLORS.onPrimary} />
                    <Text weight="medium" style={styles.badgeLabel}>Gescand</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    hero: {
        minHeight: 240,
        paddingHorizontal: 20,
        paddingBottom: 16,
        backgroundColor: COLORS.primary,
    },
    icon: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 16,
    },
    badge: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 999,
        backgroundColor: COLORS.success,
    },
    badgeLabel: {
        color: COLORS.onPrimary,
        fontSize: 13,
    },
});
