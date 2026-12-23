import {useState} from "react";
import {router} from "expo-router";
import {Button} from "@/components/Button";
import {CameraAccessSetting} from "@/components/CameraAccessSetting";
import {DeleteAccountSetting} from "@/components/DeleteAccountSetting";
import {FormError} from "@/components/FormError";
import {FormSuccess} from "@/components/FormSuccess";
import {SettingsPage} from "@/components/SettingsPage";
import {SettingsSection} from "@/components/SettingsSection";
import {TextField} from "@/components/TextField";
import {COLORS} from "@/constants/colors";
import {authErrorMessage} from "@/services/authService";
import {useAuthStore} from "@/state/useAuthStore";
import {MIN_PASSWORD_LENGTH, validateName, validatePassword} from "@/utils/validation";

type Feedback = {type: "error" | "success"; message: string} | null;

function FeedbackMessage({feedback}: {feedback: Feedback}) {
    if (feedback === null) return null;
    return feedback.type === "error" ? <FormError message={feedback.message} /> : <FormSuccess message={feedback.message} />;
}

export default function AccountScreen() {
    const user = useAuthStore((state) => state.user);
    const updateName = useAuthStore((state) => state.updateName);
    const changePassword = useAuthStore((state) => state.changePassword);
    const logout = useAuthStore((state) => state.logout);
    const deleteAccount = useAuthStore((state) => state.deleteAccount);

    const [name, setName] = useState(user?.name ?? "");
    const [nameFeedback, setNameFeedback] = useState<Feedback>(null);
    const [savingName, setSavingName] = useState(false);

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [passwordFeedback, setPasswordFeedback] = useState<Feedback>(null);
    const [savingPassword, setSavingPassword] = useState(false);

    const [deleteError, setDeleteError] = useState<string | null>(null);
    const [deleting, setDeleting] = useState(false);

    async function handleSaveName() {
        const invalid = validateName(name);
        if (invalid !== null) {
            setNameFeedback({type: "error", message: invalid});
            return;
        }
        setSavingName(true);
        try {
            await updateName(name);
            setNameFeedback({type: "success", message: "Je naam is opgeslagen."});
        } catch (err: unknown) {
            setNameFeedback({type: "error", message: authErrorMessage(err)});
        }
        setSavingName(false);
    }

    async function handleChangePassword() {
        if (currentPassword === "") {
            setPasswordFeedback({type: "error", message: "Vul je huidige wachtwoord in."});
            return;
        }
        const invalid = validatePassword(newPassword);
        if (invalid !== null) {
            setPasswordFeedback({type: "error", message: invalid});
            return;
        }
        setSavingPassword(true);
        try {
            await changePassword(currentPassword, newPassword);
            setCurrentPassword("");
            setNewPassword("");
            setPasswordFeedback({type: "success", message: "Je wachtwoord is gewijzigd."});
        } catch (err: unknown) {
            setPasswordFeedback({type: "error", message: authErrorMessage(err)});
        }
        setSavingPassword(false);
    }

    async function handleLogout() {
        await logout();
        router.replace("/");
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
        <SettingsPage title="Account" intro="Beheer je gegevens en de toegang van de app.">
            <SettingsSection title="Profiel" description={`Ingelogd als ${user?.email ?? ""}`}>
                <TextField
                    label="Volledige naam"
                    value={name}
                    onChangeText={setName}
                    autoCapitalize="words"
                    autoComplete="name"
                    textContentType="name"
                    testID="account-name-input"
                />
                <FeedbackMessage feedback={nameFeedback} />
                <Button
                    label="Naam opslaan"
                    onPress={() => void handleSaveName()}
                    isLoading={savingName}
                    disabled={name.trim() === (user?.name ?? "")}
                    backgroundColor={COLORS.primary}
                    textColor={COLORS.onPrimary}
                    testID="save-name-button"
                />
            </SettingsSection>

            <SettingsSection title="Wachtwoord wijzigen" description={`Je nieuwe wachtwoord moet minstens ${MIN_PASSWORD_LENGTH} tekens lang zijn.`}>
                <TextField
                    label="Huidig wachtwoord"
                    value={currentPassword}
                    onChangeText={setCurrentPassword}
                    secureTextEntry
                    autoComplete="current-password"
                    textContentType="password"
                    testID="current-password-input"
                />
                <TextField
                    label="Nieuw wachtwoord"
                    value={newPassword}
                    onChangeText={setNewPassword}
                    secureTextEntry
                    autoComplete="new-password"
                    textContentType="newPassword"
                    testID="new-password-input"
                />
                <FeedbackMessage feedback={passwordFeedback} />
                <Button
                    label="Wachtwoord wijzigen"
                    onPress={() => void handleChangePassword()}
                    isLoading={savingPassword}
                    backgroundColor={COLORS.primary}
                    textColor={COLORS.onPrimary}
                    testID="change-password-button"
                />
            </SettingsSection>

            <SettingsSection title="Camera" description="De app gebruikt je camera alleen om de QR-codes van de rondleiding te scannen. Je kan de toegang altijd intrekken.">
                <CameraAccessSetting />
            </SettingsSection>

            <SettingsSection title="Uitloggen" description="Je voortgang blijft bewaard. Log opnieuw in om verder te gaan.">
                <Button
                    label="Uitloggen"
                    onPress={() => void handleLogout()}
                    backgroundColor={COLORS.primarySoft}
                    textColor={COLORS.primary}
                    testID="logout-button"
                />
            </SettingsSection>

            <SettingsSection title="Account verwijderen" description="Je account en je voortgang worden definitief verwijderd. Dit kan je niet ongedaan maken.">
                <DeleteAccountSetting onDelete={() => void handleDelete()} isDeleting={deleting} error={deleteError} />
            </SettingsSection>
        </SettingsPage>
    );
}
