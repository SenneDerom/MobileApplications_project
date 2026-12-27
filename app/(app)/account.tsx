import {useState} from "react";
import {router} from "expo-router";
import {DeleteAccountSetting} from "@/components/DeleteAccountSetting";
import {SettingsPage} from "@/components/SettingsPage";
import {SettingsSection} from "@/components/SettingsSection";
import {authErrorMessage} from "@/services/authService";
import {useAuthStore} from "@/state/useAuthStore";

export default function AccountScreen() {
    const user = useAuthStore((state) => state.user);
    const deleteAccount = useAuthStore((state) => state.deleteAccount);
    const [deleteError, setDeleteError] = useState<string | null>(null);
    const [deleting, setDeleting] = useState(false);

    async function handleDelete() {
        setDeleting(true);
        setDeleteError(null);
        try {
            await deleteAccount();
            router.replace("/");
        } catch (err: unknown) {
            setDeleteError(authErrorMessage(err));
            setDeleting(false);
        }
    }

    return (
        <SettingsPage title="Account" intro={`Ingelogd als ${user?.email ?? ""}`}>
            <SettingsSection
                title="Account verwijderen"
                description="Je account en je voortgang worden definitief verwijderd. Dit kan je niet ongedaan maken."
            >
                <DeleteAccountSetting onDelete={() => void handleDelete()} isDeleting={deleting} error={deleteError} />
            </SettingsSection>
        </SettingsPage>
    );
}
