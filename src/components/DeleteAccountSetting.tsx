import {useState} from "react";
import {StyleSheet, Text} from "react-native";
import {Button} from "@/components/Button";
import {FormError} from "@/components/FormError";
import {COLORS} from "@/constants/colors";

type DeleteAccountSettingProps = {
    onDelete: () => void;
    isDeleting: boolean;
    error: string | null;
}

// Two-step delete: the first tap asks for confirmation, the second deletes.
// No browser or OS dialog, so it works the same on web and on the phone.
export function DeleteAccountSetting({onDelete, isDeleting, error}: DeleteAccountSettingProps) {
    const [confirming, setConfirming] = useState(false);

    return (
        <>
            {error !== null && <FormError message={error} />}
            {confirming ? (
                <>
                    <Text style={styles.warning} accessibilityRole="alert">Weet je het zeker?</Text>
                    <Button
                        label="Ja, verwijder mijn account"
                        onPress={onDelete}
                        isLoading={isDeleting}
                        backgroundColor={COLORS.error}
                        textColor={COLORS.onPrimary}
                        testID="confirm-delete-button"
                    />
                    <Button
                        label="Annuleren"
                        onPress={() => setConfirming(false)}
                        disabled={isDeleting}
                        backgroundColor={COLORS.card}
                        textColor={COLORS.onCard}
                        borderColor={COLORS.badgeBorder}
                    />
                </>
            ) : (
                <Button
                    label="Account verwijderen"
                    onPress={() => setConfirming(true)}
                    backgroundColor={COLORS.card}
                    textColor={COLORS.error}
                    borderColor={COLORS.error}
                    testID="delete-account-button"
                />
            )}
        </>
    );
}

const styles = StyleSheet.create({
    warning: {
        color: COLORS.error,
        fontSize: 15,
        fontFamily: "WorkSans_600SemiBold",
    },
});
