import {Pressable, StyleSheet, Text} from "react-native";
import {Icon} from "@/components/primitives/Icon";
import {COLORS} from "@/constants/colors";

type AccountBarProps = {
    name: string;
    onPress: () => void;
}

// Shows who is logged in; tapping it opens the account and settings page.
export function AccountBar({name, onPress}: AccountBarProps) {
    return (
        <Pressable
            onPress={onPress}
            style={styles.bar}
            accessibilityRole="button"
            accessibilityLabel={`Account en instellingen van ${name}`}
            testID="account-button"
        >
            <Icon name="person-circle-outline" size={24} color={COLORS.onPrimary} />
            <Text style={styles.name} numberOfLines={1}>{name}</Text>
            <Icon name="settings-outline" size={22} color={COLORS.onPrimary} />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    bar: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        minHeight: 44,
        paddingTop: 12,
    },
    name: {
        flex: 1,
        color: COLORS.onPrimary,
        fontSize: 15,
        fontFamily: "WorkSans_600SemiBold",
    },
});
