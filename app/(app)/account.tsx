import {useEffect, useState} from "react";
import {router} from "expo-router";
import {Button} from "@/components/Button";
import {DeleteAccountSetting} from "@/components/DeleteAccountSetting";
import {FormError} from "@/components/FormError";
import {SettingsPage} from "@/components/SettingsPage";
import {SettingsSection} from "@/components/SettingsSection";
import {StatusMessage} from "@/components/StatusMessage";
import {TextField} from "@/components/TextField";
import {VibrationSetting} from "@/components/VibrationSetting";
import {MIN_PASSWORD_LENGTH, PASSWORD_HINT, PASSWORD_TOO_SHORT} from "@/constants/password";
import {authErrorMessage} from "@/services/authService";
import {useAuthStore} from "@/state/useAuthStore";
import {getVibrationEnabled, saveVibrationEnabled} from "@/lib/vibrationPreference";

type SettingsFeedback = {
    message: string;
    type: "error" | "success";
};

export default function AccountScreen() {
    const user = useAuthStore((state) => state.user);
    const deleteAccount = useAuthStore((state) => state.deleteAccount);
    const updateProfileName = useAuthStore((state) => state.updateProfileName);
    const changePassword = useAuthStore((state) => state.changePassword);
    const [name, setName] = useState(user?.name ?? "");
    const [profileMessage, setProfileMessage] = useState<SettingsFeedback>();
    const [savingName, setSavingName] = useState(false);
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [passwordMessage, setPasswordMessage] = useState<SettingsFeedback>();
    const [savingPassword, setSavingPassword] = useState(false);
    const [deleteError, setDeleteError] = useState<string>();
    const [deleting, setDeleting] = useState(false);
    const [vibrationEnabled, setVibrationEnabled] = useState(true);
    const [vibrationReady, setVibrationReady] = useState(false);
    const [savingVibration, setSavingVibration] = useState(false);
    const [vibrationMessage, setVibrationMessage] = useState<string>();

    useEffect(() => {
        setName((currentName) => currentName.trim().length === 0 ? (user?.name ?? "") : currentName);
    }, [user?.name]);

    useEffect(() => {
        let cancelled = false;

        getVibrationEnabled()
            .then((enabled) => {
                if (cancelled) return;
                setVibrationEnabled(enabled);
                setVibrationReady(true);
            })
            .catch((err: unknown) => {
                console.error("Could not load the vibration preference.", err);
                if (cancelled) return;
                setVibrationMessage("Je trillingsinstelling kon niet worden geladen.");
                setVibrationReady(true);
            });

        return () => {
            cancelled = true;
        };
    }, []);

    async function handleVibrationChange(enabled: boolean) {
        if (!vibrationReady || savingVibration) return;

        const previousValue = vibrationEnabled;
        setVibrationEnabled(enabled);
        setSavingVibration(true);
        setVibrationMessage(undefined);

        try {
            await saveVibrationEnabled(enabled);
        } catch (err: unknown) {
            console.error("Could not save the vibration preference.", err);
            setVibrationEnabled(previousValue);
            setVibrationMessage("Je trillingsinstelling kon niet worden opgeslagen.");
        } finally {
            setSavingVibration(false);
        }
    }

    async function handleSaveName() {
        if (name.trim().length === 0) {
            setProfileMessage({message: "Vul je volledige naam in.", type: "error"});
            return;
        }

        setSavingName(true);
        setProfileMessage(undefined);
        try {
            await updateProfileName(name);
            setName(name.trim());
            setProfileMessage({message: "Je naam is gewijzigd.", type: "success"});
        } catch (err: unknown) {
            setProfileMessage({message: authErrorMessage(err), type: "error"});
        } finally {
            setSavingName(false);
        }
    }

    async function handleChangePassword() {
        if (newPassword.length < MIN_PASSWORD_LENGTH) {
            setPasswordMessage({message: PASSWORD_TOO_SHORT, type: "error"});
            return;
        }
        if (newPassword === currentPassword) {
            setPasswordMessage({message: "Kies een ander wachtwoord dan je huidige.", type: "error"});
            return;
        }

        setSavingPassword(true);
        setPasswordMessage(undefined);
        try {
            await changePassword(currentPassword, newPassword);
            setCurrentPassword("");
            setNewPassword("");
            setPasswordMessage({message: "Je wachtwoord is gewijzigd.", type: "success"});
        } catch (err: unknown) {
            setPasswordMessage({message: authErrorMessage(err), type: "error"});
        } finally {
            setSavingPassword(false);
        }
    }

    async function handleDelete() {
        setDeleting(true);
        setDeleteError(undefined);
        try {
            await deleteAccount();
            router.replace("/");
        } catch (err: unknown) {
            setDeleteError(authErrorMessage(err));
            setDeleting(false);
        }
    }

    function goBack() {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace("/tour");
        }
    }

    return (
        <SettingsPage title="Instellingen" intro={`Ingelogd als ${user?.email ?? ""}`} onBack={goBack}>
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
                {profileMessage !== undefined && (profileMessage.type === "error"
                    ? <FormError message={profileMessage.message} />
                    : <StatusMessage message={profileMessage.message} />)}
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
                    hint={PASSWORD_HINT}
                    value={newPassword}
                    onChangeText={setNewPassword}
                    secureTextEntry
                    autoComplete="new-password"
                    textContentType="newPassword"
                    returnKeyType="go"
                    onSubmitEditing={() => void handleChangePassword()}
                    testID="new-password-input"
                />
                {passwordMessage !== undefined && (passwordMessage.type === "error"
                    ? <FormError message={passwordMessage.message} />
                    : <StatusMessage message={passwordMessage.message} />)}
                <Button
                    label="Wachtwoord wijzigen"
                    variant="neutral"
                    onPress={() => void handleChangePassword()}
                    isLoading={savingPassword}
                    testID="password-change-button"
                />
            </SettingsSection>
            <SettingsSection title="App">
                <VibrationSetting
                    enabled={vibrationEnabled}
                    disabled={!vibrationReady || savingVibration}
                    onChange={(enabled) => void handleVibrationChange(enabled)}
                />
                {vibrationMessage !== undefined && <FormError message={vibrationMessage} />}
            </SettingsSection>
            <SettingsSection
                title="Account verwijderen"
                description="Je account en je voortgang worden definitief verwijderd. Dit kan je niet ongedaan maken."
            >
                <DeleteAccountSetting onDelete={() => void handleDelete()} isDeleting={deleting} error={deleteError} />
            </SettingsSection>
        </SettingsPage>
    );
}
