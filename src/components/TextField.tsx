import {StyleSheet, Text, TextInput, View, type TextInputProps} from "react-native";
import {COLORS} from "@/constants/colors";

type TextFieldProps = {
    label: string;
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
    secureTextEntry?: boolean;
    keyboardType?: TextInputProps["keyboardType"];
    autoCapitalize?: TextInputProps["autoCapitalize"];
    autoComplete?: TextInputProps["autoComplete"];
    textContentType?: TextInputProps["textContentType"];
    returnKeyType?: TextInputProps["returnKeyType"];
    onSubmitEditing?: () => void;
    testID?: string;
}

// Labeled text input on a white card.
export function TextField({label, autoCapitalize = "none", ...inputProps}: TextFieldProps) {
    return (
        <View style={styles.field}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                {...inputProps}
                autoCapitalize={autoCapitalize}
                autoCorrect={false}
                placeholderTextColor={COLORS.onCardMuted}
                style={styles.input}
                accessibilityLabel={label}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    field: {
        gap: 6,
    },
    label: {
        color: COLORS.onCard,
        fontSize: 14,
        fontFamily: "WorkSans_600SemiBold",
    },
    input: {
        minHeight: 48,
        paddingHorizontal: 16,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: COLORS.badgeBorder,
        color: COLORS.onCard,
        fontSize: 15,
        fontFamily: "WorkSans_400Regular",
    },
});
