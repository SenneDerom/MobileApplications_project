import {ActivityIndicator, Pressable, Text, StyleSheet} from "react-native";

type ButtonProps = {
    label: string;
    backgroundColor?: string;
    textColor?: string;
    borderColor?: string;
    onPress?: () => void;
    disabled?: boolean;
    isLoading?: boolean;
    testID?: string;
}

export function Button({
    label,
    backgroundColor = "#FFFFFF",
    textColor = "#E30147",
    borderColor,
    onPress,
    disabled = false,
    isLoading = false,
    testID,
}: ButtonProps) {
    const inactive = disabled || isLoading;

    return (
        <Pressable
            onPress={onPress}
            disabled={inactive}
            style={[
                styles.button,
                {backgroundColor},
                borderColor !== undefined && {borderWidth: 1, borderColor},
                inactive && styles.inactive,
            ]}
            accessibilityRole="button"
            accessibilityLabel={label}
            accessibilityState={{disabled: inactive, busy: isLoading}}
            testID={testID}
        >
            {isLoading ? (
                <ActivityIndicator color={textColor} />
            ) : (
                <Text style={[styles.label, {color: textColor}]}>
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
        borderRadius: 14,
        justifyContent: "center",
        alignItems: "center",
    },
    inactive: {
        opacity: 0.6,
    },
    label: {
        fontSize: 15,
        fontFamily: "WorkSans_600SemiBold",
        lineHeight: 22,
    },
});
