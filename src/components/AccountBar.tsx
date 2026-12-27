import {Pressable, StyleSheet, Text, View} from "react-native";
import {Icon} from "@/components/primitives/Icon";
import {COLORS} from "@/constants/colors";

type AccountBarProps = {
    name: string;
    onLogout: () => void;
}

// Shows who is logged in, with a logout button.
export function AccountBar({name, onLogout}: AccountBarProps) {
    return (
        <View style={styles.bar}>
            <Icon name="person-circle-outline" size={22} color={COLORS.onPrimary} />
            <Text style={styles.name} numberOfLines={1}>{name}</Text>
            <Pressable onPress={onLogout} style={styles.logout} accessibilityRole="button" accessibilityLabel="Uitloggen" testID="logout-button">
                <Text style={styles.logoutLabel}>Uitloggen</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    bar: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        paddingTop: 12,
    },
    name: {
        flex: 1,
        color: COLORS.onPrimary,
        fontSize: 15,
        fontFamily: "WorkSans_600SemiBold",
    },
    logout: {
        minHeight: 48,
        justifyContent: "center",
    },
    logoutLabel: {
        color: COLORS.onPrimary,
        fontSize: 15,
        fontFamily: "WorkSans_600SemiBold",
        textDecorationLine: "underline",
    },
});
