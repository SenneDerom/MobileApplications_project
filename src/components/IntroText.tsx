import {View, StyleSheet} from "react-native";
import {Text} from "@/components/primitives/Text";
import {COLORS} from "@/constants/colors";
import {MAX_HEADING_SCALE} from "@/constants/typography";

type IntroTextProps = {
    title: string;
    body: string;
}

export function IntroText({title, body}: IntroTextProps) {
    return (
        <View style={styles.content}>
            <Text weight="bold" style={styles.title} accessibilityRole="header" maxFontSizeMultiplier={MAX_HEADING_SCALE}>{title}</Text>
            <Text style={styles.body}>{body}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    content: {
        flexGrow: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 24,
    },
    title: {
        color: COLORS.onPrimary,
        fontSize: 32,
        lineHeight: 38,
        textAlign: "center",
        marginBottom: 12,
    },
    body: {
        color: COLORS.onPrimary,
        fontSize: 15,
        lineHeight: 22,
        textAlign: "center",
    },
});
