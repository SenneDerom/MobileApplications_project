import {Pressable, StyleSheet, Text, View} from "react-native";
import {Icon} from "@/components/primitives/Icon";
import {COLORS} from "@/constants/colors";

type AccountBarProps = {
    name: string;
    onOpenAccount: () => void;
    onLogout: () => void;
}

// Shows who is logged in. The name and the gear open the settings; next to them is a logout button.
export function AccountBar({name, onOpenAccount, onLogout}: AccountBarProps) {
    return (
        <View style={styles.bar}>
            <Pressable
                onPress={onOpenAccount}
                style={styles.account}
                accessibilityRole="button"
                accessibilityLabel={`Instellingen van ${name}`}
                testID="account-button"
            >
                <Icon name="person-circle-outline" size={22} color={COLORS.onPrimary} />
                <Text style={styles.name} numberOfLines={1}>{name}</Text>
                <Icon name="settings-outline" size={22} color={COLORS.onPrimary} />
            </Pressable>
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
        gap: 16,
        paddingTop: 12,
    },
    account: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        minHeight: 48,
    },
    name: {
        flexShrink: 1,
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
