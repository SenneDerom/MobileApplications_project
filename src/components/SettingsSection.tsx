import {StyleSheet, View} from "react-native";
import {Text} from "@/components/primitives/Text";
import {COLORS} from "@/constants/colors";

type SettingsSectionProps = {
    title: string;
    description?: string;
    children?: React.ReactNode;
}

// White card with a title and a short explanation, for one group of settings.
export function SettingsSection({title, description, children}: SettingsSectionProps) {
    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <Text weight="bold" style={styles.title} accessibilityRole="header">{title}</Text>
                {description !== undefined && <Text style={styles.description}>{description}</Text>}
            </View>
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        gap: 16,
        padding: 20,
        borderRadius: 20,
        backgroundColor: COLORS.card,
    },
    header: {
        gap: 4,
    },
    title: {
        color: COLORS.onCard,
        fontSize: 18,
        lineHeight: 24,
    },
    description: {
        color: COLORS.onCardMuted,
        fontSize: 14,
        lineHeight: 20,
    },
});
