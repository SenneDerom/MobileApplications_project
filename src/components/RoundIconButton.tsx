import {Pressable, StyleSheet} from "react-native";
import {Icon} from "@/components/primitives/Icon";

type RoundIconButtonProps = {
    icon: React.ComponentProps<typeof Icon>["name"];
    label: string;
    onPress: () => void;
    backgroundColor: string;
    iconColor: string;
    selected?: boolean;
}

export function RoundIconButton({icon, label, onPress, backgroundColor, iconColor, selected}: RoundIconButtonProps) {
    return (
        <Pressable
            onPress={onPress}
            style={[styles.button, {backgroundColor}]}
            accessibilityRole="button"
            accessibilityLabel={label}
            accessibilityState={selected !== undefined ? {selected} : undefined}
            hitSlop={8}
        >
            <Icon name={icon} size={22} color={iconColor} />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
    },
});
