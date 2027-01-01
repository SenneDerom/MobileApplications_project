import {useState} from "react";
import {Pressable, StyleSheet, TextInput, View, type TextInputProps} from "react-native";
import {Icon} from "@/components/primitives/Icon";
import {Text} from "@/components/primitives/Text";
import {COLORS} from "@/constants/colors";

type TextFieldProps = {
    label: string;
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
    // Stays visible under the field, unlike the placeholder.
    hint?: string;
    secureTextEntry?: boolean;
    keyboardType?: TextInputProps["keyboardType"];
    autoCapitalize?: TextInputProps["autoCapitalize"];
    autoComplete?: TextInputProps["autoComplete"];
    textContentType?: TextInputProps["textContentType"];
    returnKeyType?: TextInputProps["returnKeyType"];
    onSubmitEditing?: () => void;
    testID?: string;
}

// Labeled text input on a white card. Password fields get an eye button to show the password.
export function TextField({label, hint, autoCapitalize = "none", secureTextEntry = false, testID, ...inputProps}: TextFieldProps) {
    const [visible, setVisible] = useState(false);

    return (
        <View style={styles.field}>
            <Text weight="medium" style={styles.label}>{label}</Text>
            <View style={styles.inputRow}>
                <TextInput
                    {...inputProps}
                    secureTextEntry={secureTextEntry && !visible}
                    autoCapitalize={autoCapitalize}
                    autoCorrect={false}
                    placeholderTextColor={COLORS.onCardMuted}
                    style={styles.input}
                    accessibilityLabel={label}
                    testID={testID}
                />
                {secureTextEntry && (
                    <Pressable
                        onPress={() => setVisible((v) => !v)}
                        style={styles.eyeButton}
                        accessibilityRole="button"
                        accessibilityLabel={visible ? "Verberg wachtwoord" : "Toon wachtwoord"}
                        testID={testID !== undefined ? `${testID}-toggle` : undefined}
                    >
                        <Icon name={visible ? "eye-off-outline" : "eye-outline"} size={22} color={COLORS.onCardMuted} />
                    </Pressable>
                )}
            </View>
            {hint !== undefined && <Text style={styles.hint}>{hint}</Text>}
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
    },
    hint: {
        color: COLORS.onCardMuted,
        fontSize: 13,
        lineHeight: 18,
    },
    inputRow: {
        flexDirection: "row",
        alignItems: "center",
        minHeight: 48,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: COLORS.inputBorder,
    },
    input: {
        flex: 1,
        minWidth: 0,
        minHeight: 48,
        paddingHorizontal: 16,
        color: COLORS.onCard,
        fontSize: 15,
        fontFamily: "WorkSans_400Regular",
    },
    eyeButton: {
        width: 48,
        minHeight: 48,
        alignItems: "center",
        justifyContent: "center",
    },
});
