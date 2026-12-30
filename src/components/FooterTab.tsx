import {Pressable, StyleSheet} from "react-native";
import {Icon} from "@/components/primitives/Icon";
import {Text} from "@/components/primitives/Text";
import {COLORS} from "@/constants/colors";
import {MAX_FIXED_SPACE_SCALE} from "@/constants/typography";

type FooterTabProps = {
    label: string;
    icon: React.ComponentProps<typeof Icon>["name"];
    isActive?: boolean;
    onPress?: () => void;
}

export function FooterTab({label, icon, isActive = false, onPress}: FooterTabProps) {
    const color = isActive ? COLORS.primary : COLORS.footerInactive;

    return (
        <Pressable
            onPress={onPress}
            style={styles.tab}
            accessibilityRole="tab"
            aria-selected={isActive}
            accessibilityLabel={label}
        >
            <Icon name={icon} size={26} color={color} />
            <Text
                weight={isActive ? "medium" : "normal"}
                style={[styles.label, {color}]}
                maxFontSizeMultiplier={MAX_FIXED_SPACE_SCALE}
            >
                {label}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    tab: {
        flex: 1,
        minHeight: 48,
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
    },
    label: {
        fontSize: 13,
        lineHeight: 16,
    },
});
