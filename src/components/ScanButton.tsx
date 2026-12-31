import {Pressable, StyleSheet, View} from "react-native";
import {Icon} from "@/components/primitives/Icon";
import {Text} from "@/components/primitives/Text";
import {COLORS} from "@/constants/colors";
import {MAX_FIXED_SPACE_SCALE} from "@/constants/typography";

type ScanButtonProps = {
    onPress?: () => void;
}

export function ScanButton({onPress}: ScanButtonProps) {
    return (
        <Pressable
            onPress={onPress}
            style={styles.tab}
            // A tab like its neighbours in the footer: a button is not allowed inside a tablist.
            accessibilityRole="tab"
            aria-selected={false}
            accessibilityLabel="Scan QR-code"
        >
            <View style={styles.circle}>
                <Icon name="qr-code-outline" size={28} color={COLORS.onPrimary} />
            </View>
            <Text weight="medium" style={styles.label} maxFontSizeMultiplier={MAX_FIXED_SPACE_SCALE}>Scan</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    tab: {
        alignItems: "center",
        gap: 4,
        marginHorizontal: 8,
    },
    label: {
        color: COLORS.footerInactive,
        fontSize: 13,
        lineHeight: 16,
    },
    circle: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: COLORS.primary,
        justifyContent: "center",
        alignItems: "center",
        shadowColor: COLORS.shadow,
        shadowOpacity: 0.15,
        shadowRadius: 8,
        shadowOffset: {width: 0, height: 2},
        elevation: 4,
    },
});
