import {Pressable, View, StyleSheet} from "react-native";
import {Icon} from "@/components/primitives/Icon";
import {Text} from "@/components/primitives/Text";
import {COLORS} from "@/constants/colors";
import {MAX_FIXED_SPACE_SCALE} from "@/constants/typography";

type ExplanationStepProps = {
    number: number;
    title: string;
    description: string;
    onPress?: () => void;
}

export function ExplanationStep({number, title, description, onPress}: ExplanationStepProps) {
    const label = `Stap ${number}: ${title}. ${description}`;

    const content = (
        <>
            <View style={styles.badge} aria-hidden>
                <Text weight="bold" style={styles.badgeText} maxFontSizeMultiplier={MAX_FIXED_SPACE_SCALE}>{number}</Text>
            </View>
            <View style={styles.textContainer}>
                <Text weight="medium" style={styles.title}>{title}</Text>
                <Text style={styles.description}>{description}</Text>
            </View>
        </>
    );

    if (onPress !== undefined) {
        return (
            <View role="listitem">
                <Pressable
                    style={styles.card}
                    onPress={onPress}
                    accessibilityRole="button"
                    accessibilityLabel={label}
                    testID={`explanation-step-${number}`}
                >
                    {content}
                    <View style={styles.arrow}>
                        <Icon name="chevron-forward" color={COLORS.onCardMuted} />
                    </View>
                </Pressable>
            </View>
        );
    }

    return (
        // iOS and Android read the card as one element with this label. On the web the label is not
        // read, so the number is hidden and the list announces the position ("1 van 4") instead.
        <View style={styles.card} role="listitem" accessible accessibilityLabel={label}>
            {content}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 14,
        padding: 16,
        borderRadius: 14,
        backgroundColor: COLORS.card,
        shadowColor: COLORS.shadow,
        shadowOpacity: 0.12,
        shadowRadius: 8,
        shadowOffset: {width: 0, height: 2},
        elevation: 3,
    },
    badge: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: COLORS.primary,
        justifyContent: "center",
        alignItems: "center",
    },
    badgeText: {
        color: COLORS.onPrimary,
        fontSize: 15,
    },
    textContainer: {
        flex: 1,
    },
    arrow: {
        alignSelf: "center",
    },
    title: {
        color: COLORS.onCard,
        fontSize: 16,
        lineHeight: 22,
        marginBottom: 2,
    },
    description: {
        color: COLORS.onCardMuted,
        fontSize: 14,
        lineHeight: 20,
    },
});
