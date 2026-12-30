import {Pressable, StyleSheet, TextInput, View} from "react-native";
import {Text} from "@/components/primitives/Text";
import {COLORS} from "@/constants/colors";

type ManualCodeInputProps = {
    value: string;
    onChange: (value: string) => void;
    onSubmit: () => void;
    disabled: boolean;
}

export function ManualCodeInput({value, onChange, onSubmit, disabled}: ManualCodeInputProps) {
    const submitDisabled = disabled || value.trim() === "";

    return (
        <View style={styles.row}>
            <TextInput
                value={value}
                onChangeText={onChange}
                onSubmitEditing={onSubmit}
                placeholder="Bv. aula_D026"
                placeholderTextColor={COLORS.onCardMuted}
                autoCapitalize="none"
                autoCorrect={false}
                autoFocus
                returnKeyType="go"
                style={styles.input}
                accessibilityLabel="Code van de stop"
            />
            <Pressable
                onPress={onSubmit}
                disabled={submitDisabled}
                style={[styles.button, submitDisabled && styles.disabled]}
                accessibilityRole="button"
                accessibilityLabel="Open stop"
                accessibilityState={{disabled: submitDisabled}}
            >
                <Text weight="medium" style={styles.label}>Open</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: "row",
        gap: 8,
        marginTop: 4,
    },
    input: {
        flex: 1,
        minWidth: 0,
        minHeight: 48,
        paddingHorizontal: 16,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: COLORS.inputBorder,
        color: COLORS.onCard,
        fontSize: 15,
        fontFamily: "WorkSans_400Regular",
    },
    button: {
        minHeight: 48,
        paddingHorizontal: 20,
        borderRadius: 14,
        justifyContent: "center",
        backgroundColor: COLORS.primary,
    },
    disabled: {
        opacity: 0.5,
    },
    label: {
        color: COLORS.onPrimary,
        fontSize: 15,
    },
});
