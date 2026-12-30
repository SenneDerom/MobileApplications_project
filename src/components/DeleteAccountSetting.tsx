import {useState} from "react";
import {StyleSheet} from "react-native";
import {Button} from "@/components/Button";
import {FormError} from "@/components/FormError";
import {Text} from "@/components/primitives/Text";
import {COLORS} from "@/constants/colors";
import {useIosAnnouncement} from "@/lib/useIosAnnouncement";

type DeleteAccountSettingProps = {
    onDelete: () => void;
    isDeleting: boolean;
    error?: string;
}

// Two-step delete: the first tap asks for confirmation, the second deletes.
// No browser or OS dialog, so it works the same on web and on the phone.
export function DeleteAccountSetting({onDelete, isDeleting, error}: DeleteAccountSettingProps) {
    const [confirming, setConfirming] = useState(false);

    useIosAnnouncement(confirming ? "Weet je het zeker?" : undefined);

    return (
        <>
            {error !== undefined && <FormError message={error} />}
            {confirming ? (
                <>
                    <Text weight="medium" style={styles.warning} accessibilityRole="alert" accessibilityLiveRegion="polite">Weet je het zeker?</Text>
                    <Button
                        label="Ja, verwijder mijn account"
                        onPress={onDelete}
                        isLoading={isDeleting}
                        variant="danger"
                        testID="confirm-delete-button"
                    />
                    <Button
                        label="Annuleren"
                        onPress={() => setConfirming(false)}
                        disabled={isDeleting}
                        variant="neutral"
                        testID="cancel-delete-button"
                    />
                </>
            ) : (
                <Button
                    label="Account verwijderen"
                    onPress={() => setConfirming(true)}
                    variant="dangerOutline"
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
    },
});
