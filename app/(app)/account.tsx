import {useEffect, useState} from "react";
import {router} from "expo-router";
import {Button} from "@/components/Button";
import {DeleteAccountSetting} from "@/components/DeleteAccountSetting";
import {SettingsPage} from "@/components/SettingsPage";
import {SettingsSection} from "@/components/SettingsSection";
import {StatusMessage} from "@/components/StatusMessage";
import {TextField} from "@/components/TextField";
import {authErrorMessage} from "@/services/authService";
import {useAuthStore} from "@/state/useAuthStore";

export default function AccountScreen() {
    const user = useAuthStore((state) => state.user);
    const deleteAccount = useAuthStore((state) => state.deleteAccount);
    const updateProfileName = useAuthStore((state) => state.updateProfileName);
    const changePassword = useAuthStore((state) => state.changePassword);
    const [name, setName] = useState(user?.name ?? "");
    const [profileMessage, setProfileMessage] = useState<string | null>(null);
    const [savingName, setSavingName] = useState(false);
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [passwordMessage, setPasswordMessage] = useState<string | null>(null);
    const [savingPassword, setSavingPassword] = useState(false);
    const [deleteError, setDeleteError] = useState<string | null>(null);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        setName((currentName) => currentName.trim().length === 0 ? (user?.name ?? "") : currentName);
    }, [user?.name]);

    async function handleSaveName() {
        if (name.trim().length === 0) {
            setProfileMessage("Vul je volledige naam in.");
            return;
        }

        setSavingName(true);
        setProfileMessage(null);
        try {
            await updateProfileName(name);
            setName(name.trim());
            setProfileMessage("Je naam is gewijzigd.");
        } catch (err: unknown) {
            setProfileMessage(authErrorMessage(err));
        } finally {
            setSavingName(false);
        }
    }

    async function handleChangePassword() {
        if (newPassword.length < 6) {
            setPasswordMessage("Je wachtwoord moet minstens 6 tekens lang zijn.");
            return;
        }
        if (newPassword === currentPassword) {
            setPasswordMessage("Kies een ander wachtwoord dan je huidige.");
            return;
        }

        setSavingPassword(true);
        setPasswordMessage(null);
        try {
            await changePassword(currentPassword, newPassword);
            setCurrentPassword("");
            setNewPassword("");
            setPasswordMessage("Je wachtwoord is gewijzigd.");
        } catch (err: unknown) {
            setPasswordMessage(authErrorMessage(err));
        } finally {
            setSavingPassword(false);
        }
    }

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
        <SettingsPage title="Instellingen" intro={`Ingelogd als ${user?.email ?? ""}`}>
            <SettingsSection title="Profiel">
                <TextField
                    label="Volledige naam"
                    value={name}
                    onChangeText={setName}
                    autoCapitalize="words"
                    autoComplete="name"
                    textContentType="name"
                    onSubmitEditing={() => void handleSaveName()}
                    testID="profile-name-input"
                />
                {profileMessage !== null && <StatusMessage message={profileMessage} />}
                <Button
                    label="Opslaan"
                    variant="neutral"
                    onPress={() => void handleSaveName()}
                    isLoading={savingName}
                    testID="profile-save-button"
                />
            </SettingsSection>
            <SettingsSection title="Wachtwoord wijzigen">
                <TextField
                    label="Huidig wachtwoord"
                    value={currentPassword}
                    onChangeText={setCurrentPassword}
                    secureTextEntry
                    autoComplete="current-password"
                    textContentType="password"
                    returnKeyType="next"
                    testID="current-password-input"
                />
                <TextField
                    label="Nieuw wachtwoord"
                    value={newPassword}
                    onChangeText={setNewPassword}
                    secureTextEntry
                    autoComplete="new-password"
                    textContentType="newPassword"
                    returnKeyType="go"
                    onSubmitEditing={() => void handleChangePassword()}
                    testID="new-password-input"
                />
                {passwordMessage !== null && <StatusMessage message={passwordMessage} />}
                <Button
                    label="Wachtwoord wijzigen"
                    variant="neutral"
                    onPress={() => void handleChangePassword()}
                    isLoading={savingPassword}
                    testID="password-change-button"
                />
            </SettingsSection>
            <SettingsSection title="App" />
            <SettingsSection
                title="Account verwijderen"
                description="Je account en je voortgang worden definitief verwijderd. Dit kan je niet ongedaan maken."
            >
                <DeleteAccountSetting onDelete={() => void handleDelete()} isDeleting={deleting} error={deleteError} />
            </SettingsSection>
        </SettingsPage>
    );
}
