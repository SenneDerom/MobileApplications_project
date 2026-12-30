import {View, StyleSheet} from "react-native";
import {Text} from "@/components/primitives/Text";
import {COLORS} from "@/constants/colors";
import {MAX_HEADING_SCALE} from "@/constants/typography";

type PageHeaderProps = {
    title: string;
    intro?: string;
}

export function PageHeader({title, intro}: PageHeaderProps) {
    return (
        <View style={styles.header}>
            <Text weight="bold" style={styles.title} accessibilityRole="header" maxFontSizeMultiplier={MAX_HEADING_SCALE}>{title}</Text>
            {intro !== undefined && <Text style={styles.intro}>{intro}</Text>}
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        gap: 8,
        marginBottom: 8,
    },
    title: {
        color: COLORS.onPrimary,
        fontSize: 32,
        lineHeight: 38,
    },
    intro: {
        color: COLORS.onPrimary,
        fontSize: 15,
        lineHeight: 22,
    },
});
