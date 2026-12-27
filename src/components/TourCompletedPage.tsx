import {StyleSheet, Text, View} from "react-native";
import {Icon} from "@/components/primitives/Icon";
import {PageContainer} from "@/components/PageContainer";
import {COLORS} from "@/constants/colors";

type TourCompletedPageProps = {
    visited: number;
    total: number;
}

export function TourCompletedPage({visited, total}: TourCompletedPageProps) {
    return (
        <PageContainer>
            <View style={styles.content}>
                <View style={styles.checkCircle} testID="tour-completed-check">
                    <Icon name="checkmark" size={56} color={COLORS.primary} />
                </View>
                <Text style={styles.title} accessibilityRole="header" testID="tour-completed-title">
                    Proficiat, rondleiding voltooid!
                </Text>
                <Text
                    style={styles.count}
                    accessibilityLabel={`${visited} van ${total} stops bezocht`}
                    accessibilityLiveRegion="polite"
                    testID="tour-completed-count"
                >
                    {visited}/{total} stops bezocht
                </Text>
            </View>
        </PageContainer>
    );
}

const styles = StyleSheet.create({
    content: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        gap: 22,
    },
    checkCircle: {
        width: 120,
        height: 120,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 60,
        backgroundColor: COLORS.card,
    },
    title: {
        color: COLORS.onPrimary,
        fontSize: 28,
        fontFamily: "WorkSans_700Bold",
        lineHeight: 36,
        textAlign: "center",
    },
    count: {
        color: COLORS.onPrimaryMuted,
        fontSize: 16,
        fontFamily: "WorkSans_400Regular",
        lineHeight: 24,
        textAlign: "center",
    },
});
