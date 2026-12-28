import {Pressable, StyleSheet} from "react-native";
import {Icon} from "@/components/primitives/Icon";

type RoundIconButtonProps = {
    icon: React.ComponentProps<typeof Icon>["name"];
    label: string;
    onPress: () => void;
    backgroundColor: string;
    iconColor: string;
    // Set this for a button that turns something on and off.
    checked?: boolean;
}

export function RoundIconButton({icon, label, onPress, backgroundColor, iconColor, checked}: RoundIconButtonProps) {
    return (
        <Pressable
            onPress={onPress}
            style={[styles.button, {backgroundColor}]}
            accessibilityRole={checked === undefined ? "button" : "switch"}
            accessibilityLabel={label}
            aria-checked={checked}
        >
            <Icon name={icon} size={22} color={iconColor} />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: "center",
        alignItems: "center",
    },
});
