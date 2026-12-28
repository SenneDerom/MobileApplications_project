import {StyleSheet, Text, View} from "react-native";
import {Icon} from "@/components/primitives/Icon";
import {PageContainer} from "@/components/PageContainer";
import {COLORS} from "@/constants/colors";
import {MAX_HEADING_SCALE} from "@/constants/typography";

type TourCompletedPageProps = {
    visited: number;
    total: number;
}

export function TourCompletedPage({visited, total}: TourCompletedPageProps) {
    return (
        <PageContainer scrollable>
            <View style={styles.content}>
                <View style={styles.checkCircle} testID="tour-completed-check">
                    <Icon name="checkmark" size={56} color={COLORS.primary} />
                </View>
                <Text style={styles.title} accessibilityRole="header" maxFontSizeMultiplier={MAX_HEADING_SCALE} testID="tour-completed-title">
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
        flexGrow: 1,
        paddingVertical: 24,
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
        color: COLORS.onPrimary,
        fontSize: 16,
        fontFamily: "WorkSans_400Regular",
        lineHeight: 24,
        textAlign: "center",
    },
});
