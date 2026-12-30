import {Pressable, StyleSheet} from "react-native";
import {Text} from "@/components/primitives/Text";
import {COLORS} from "@/constants/colors";

type TextLinkProps = {
    label: string;
    onPress: () => void;
    testID?: string;
}

// Underlined link on the red background.
export function TextLink({label, onPress, testID}: TextLinkProps) {
    return (
        <Pressable onPress={onPress} style={styles.link} accessibilityRole="link" accessibilityLabel={label} testID={testID}>
            <Text weight="medium" style={styles.label}>{label}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    link: {
        minHeight: 48,
        justifyContent: "center",
        alignItems: "center",
    },
    label: {
        textAlign: "center",
        color: COLORS.onPrimary,
        fontSize: 15,
        textDecorationLine: "underline",
    },
});
