import {ActivityIndicator, Pressable, StyleSheet} from "react-native";
import {Text} from "@/components/primitives/Text";
import {COLORS} from "@/constants/colors";

// light: white button. primary: red button. outline: red button with a white border. soft: pale red button.
// neutral, danger and dangerOutline are for use on a white card.
type ButtonVariant = "light" | "primary" | "outline" | "soft" | "neutral" | "danger" | "dangerOutline";

type ButtonProps = {
    label: string;
    variant?: ButtonVariant;
    onPress?: () => void;
    disabled?: boolean;
    isLoading?: boolean;
    testID?: string;
}

const LABEL_COLORS: Record<ButtonVariant, string> = {
    light: COLORS.primary,
    primary: COLORS.onPrimary,
    outline: COLORS.onPrimary,
    soft: COLORS.primaryDark,
    neutral: COLORS.onCard,
    danger: COLORS.onPrimary,
    dangerOutline: COLORS.error,
};

export function Button({
    label,
    variant = "light",
    onPress,
    disabled = false,
    isLoading = false,
    testID,
}: ButtonProps) {
    const inactive = disabled || isLoading;
    const labelColor = LABEL_COLORS[variant];

    return (
        <Pressable
            onPress={onPress}
            disabled={inactive}
            style={[styles.button, styles[variant], inactive && styles.inactive]}
            accessibilityRole="button"
            accessibilityLabel={label}
            accessibilityState={{disabled: inactive, busy: isLoading}}
            testID={testID}
        >
            {isLoading ? (
                <ActivityIndicator color={labelColor} />
            ) : (
                <Text weight="medium" style={[styles.label, {color: labelColor}]}>
                    {label}
                </Text>
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        width: "100%",
        minHeight: 48,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 14,
        justifyContent: "center",
        alignItems: "center",
    },
    light: {
        backgroundColor: COLORS.card,
    },
    primary: {
        backgroundColor: COLORS.primary,
    },
    outline: {
        backgroundColor: COLORS.primary,
        borderWidth: 1,
        borderColor: COLORS.onPrimary,
    },
    soft: {
        backgroundColor: COLORS.primarySoft,
    },
    neutral: {
        backgroundColor: COLORS.card,
        borderWidth: 1,
        borderColor: COLORS.inputBorder,
    },
    danger: {
        backgroundColor: COLORS.error,
    },
    dangerOutline: {
        backgroundColor: COLORS.card,
        borderWidth: 1,
        borderColor: COLORS.error,
    },
    inactive: {
        opacity: 0.6,
    },
    label: {
        textAlign: "center",
        fontSize: 15,
        lineHeight: 22,
    },
});
