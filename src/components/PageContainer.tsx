import {ScrollView, StyleSheet, View} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {COLORS} from "@/constants/colors";

type PageContainerProps = {
    children: React.ReactNode;
    footer?: React.ReactNode;
    // Lets the page scroll when the content does not fit, for example with enlarged system text.
    scrollable?: boolean;
}

export function PageContainer({children, footer, scrollable = false}: PageContainerProps) {
    // The footer handles the bottom safe area itself, so it can run to the edge of the screen.
    const edges = footer !== undefined ? ["top", "left", "right"] as const : undefined;

    return (
        <SafeAreaView style={styles.container} edges={edges}>
            {scrollable ? (
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    {children}
                </ScrollView>
            ) : (
                <View style={styles.content}>
                    {children}
                </View>
            )}
            {footer}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.primary,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 28,
    },
    content: {
        flex: 1,
        paddingHorizontal: 28,
    },
});
