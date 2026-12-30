import {secureStorage} from "@/lib/secureStorage";

const VIBRATION_PREFERENCE_KEY = "campus-connect.vibration-enabled";

export async function getVibrationEnabled(): Promise<boolean> {
    const savedValue = await secureStorage.getItem(VIBRATION_PREFERENCE_KEY);
    if (savedValue === null) return true;
    if (savedValue === "true") return true;
    if (savedValue === "false") return false;

    throw new Error("Stored vibration preference is invalid.");
}

export async function saveVibrationEnabled(enabled: boolean): Promise<void> {
    await secureStorage.setItem(VIBRATION_PREFERENCE_KEY, String(enabled));
}
