import {useCallback, useEffect, useState} from "react";
import {ActivityIndicator, AppState, StyleSheet, Text, View} from "react-native";
import {router, useFocusEffect} from "expo-router";
import {AccountBar} from "@/components/AccountBar";
import {Footer} from "@/components/Footer";
import {PageContainer} from "@/components/PageContainer";
import {PageHeader} from "@/components/PageHeader";
import {TourOverview} from "@/components/TourOverview";
import {COLORS} from "@/constants/colors";
import {getSteps} from "@/services/stepService";
import {useAuthStore} from "@/state/useAuthStore";
import type {TourStop} from "@/types/TourStop";

const TITLE = "Rondleiding";
const INTRO = "Volg de rode QR-borden over de campus. Scan bij elke stop om meer te ontdekken.";

export default function TourScreen() {
    const [stops, setStops] = useState<TourStop[] | null>(null);
    const [error, setError] = useState<string | null>(null);
    const user = useAuthStore((state) => state.user);

    // Loads the steps and this user's progress from the server. Old data stays on screen
    // while reloading.
    const load = useCallback(() => {
        let cancelled = false;

        getSteps()
            .then((steps) => {
                if (!cancelled) {
                    setStops(steps);
                    setError(null);
                }
            })
            .catch((err: unknown) => {
                console.error(err);
                if (!cancelled) setError("De rondleiding kon niet geladen worden. Probeer het later opnieuw.");
            });

        return () => {
            cancelled = true;
        };
    }, []);

    // Sync: reload every time the screen gets focus, for example after scanning a room.
    useFocusEffect(load);

    // Sync: reload when the app comes back to the foreground, so progress from another device shows up.
    useEffect(() => {
        const subscription = AppState.addEventListener("change", (state) => {
            if (state === "active") load();
        });
        return () => subscription.remove();
    }, [load]);

    return (
        <PageContainer footer={<Footer activeTab="tour" />}>
            {user !== null && <AccountBar name={user.name || user.email} onPress={() => router.push("/account")} />}
            {stops !== null ? (
                <TourOverview title={TITLE} intro={INTRO} stops={stops} />
            ) : (
                <View style={styles.status}>
                    <PageHeader title={TITLE} intro={INTRO} />
                    {error !== null ? (
                        <Text style={styles.error} accessibilityRole="alert">{error}</Text>
                    ) : (
                        <ActivityIndicator size="large" color={COLORS.onPrimary} accessibilityLabel="Rondleiding laden" />
                    )}
                </View>
            )}
        </PageContainer>
    );
}

const styles = StyleSheet.create({
    status: {
        gap: 24,
        paddingTop: 40,
    },
    error: {
        color: COLORS.onPrimary,
        fontSize: 15,
        fontFamily: "WorkSans_600SemiBold",
        lineHeight: 22,
    },
});
