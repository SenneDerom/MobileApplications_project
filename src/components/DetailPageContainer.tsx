import {ScrollView, StyleSheet, View} from "react-native";
import {COLORS} from "@/constants/colors";

type DetailPageContainerProps = {
    header: React.ReactNode;
    children: React.ReactNode;
    action?: React.ReactNode;
    footer?: React.ReactNode;
}

// Light page with a full-width header that scrolls with the content,
// and an action and footer that stay at the bottom.
export function DetailPageContainer({header, children, action, footer}: DetailPageContainerProps) {
    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scroll}>
                {header}
                <View style={styles.content}>
                    {children}
                </View>
            </ScrollView>
            {action !== undefined && <View style={styles.action}>{action}</View>}
            {footer}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.pageBackground,
    },
    scroll: {
        flexGrow: 1,
    },
    content: {
        paddingHorizontal: 28,
        paddingVertical: 24,
        gap: 8,
    },
    action: {
        paddingHorizontal: 28,
        paddingVertical: 12,
    },
});
