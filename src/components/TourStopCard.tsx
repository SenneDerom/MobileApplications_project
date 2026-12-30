import {Pressable, View, StyleSheet} from "react-native";
import {Icon} from "@/components/primitives/Icon";
import {TourStopBadge} from "@/components/TourStopBadge";
import {Text} from "@/components/primitives/Text";
import {COLORS} from "@/constants/colors";
import type {Step} from "@/types/Step";

type TourStopCardProps = {
    number: number;
    stop: Step;
    onPress?: () => void;
}

export function TourStopCard({number, stop, onPress}: TourStopCardProps) {
    const subtitle = stop.visited ? "Bezocht" : stop.location;
    // Some stops (restaurant, coffee lounge) have no location.
    const label = [
        `Stop ${number}: ${stop.title}`,
        stop.location ? `lokaal ${stop.location}` : undefined,
        stop.visited ? "bezocht" : "nog niet bezocht",
    ].filter((part) => part !== undefined).join(", ");

    const content = (
        <>
            <View aria-hidden>
                <TourStopBadge number={number} visited={stop.visited} />
            </View>
            <View style={styles.textContainer}>
                <Text weight="medium" style={styles.title}>{stop.title}</Text>
                {subtitle !== undefined && <Text style={styles.subtitle}>{subtitle}</Text>}
            </View>
            {onPress !== undefined && (
                <View testID={`tour-stop-arrow-${stop.id}`}>
                    <Icon name="chevron-forward" color={COLORS.onCardMuted} />
                </View>
            )}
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
                    testID={`tour-stop-${stop.id}`}
                >
                    {content}
                </Pressable>
            </View>
        );
    }

    return (
        <View
            style={styles.card}
            role="listitem"
            accessible
            accessibilityLabel={label}
            testID={`tour-stop-${stop.id}`}
        >
            {content}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
        padding: 16,
        borderRadius: 14,
        borderWidth: 2,
        borderColor: COLORS.card,
        backgroundColor: COLORS.card,
        shadowColor: COLORS.shadow,
        shadowOpacity: 0.12,
        shadowRadius: 8,
        shadowOffset: {width: 0, height: 2},
        elevation: 3,
    },
    textContainer: {
        flex: 1,
    },
    title: {
        color: COLORS.onCard,
        fontSize: 16,
        lineHeight: 22,
    },
    subtitle: {
        color: COLORS.onCardMuted,
        fontSize: 13,
        lineHeight: 18,
    },
});
