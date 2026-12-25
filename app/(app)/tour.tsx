import {useCallback, useState} from "react";
import {ActivityIndicator, StyleSheet, Text, View} from "react-native";
import {router, useFocusEffect, useLocalSearchParams} from "expo-router";
import {AccountBar} from "@/components/AccountBar";
import {Button} from "@/components/Button";
import {Footer} from "@/components/Footer";
import {PageContainer} from "@/components/PageContainer";
import {PageHeader} from "@/components/PageHeader";
import {TourOverview} from "@/components/TourOverview";
import {COLORS} from "@/constants/colors";
import {getSteps} from "@/services/stepService";
import {useAuthStore} from "@/state/useAuthStore";
import type {Step} from "@/types/Step";

const TITLE = "Rondleiding";
const INTRO = "Volg de rode QR-borden over de campus. Scan bij elke stop om meer te ontdekken.";
const PROGRESS_ERROR = "De voortgang kon niet gecontroleerd worden. Probeer het opnieuw.";

export default function TourScreen() {
    const {progressError} = useLocalSearchParams<{progressError?: string}>();
    const [stops, setStops] = useState<Step[] | null>(null);
    const [error, setError] = useState<string | null>(progressError === "1" ? PROGRESS_ERROR : null);
    const [pendingProgressError, setPendingProgressError] = useState(progressError === "1");
    const [retryCount, setRetryCount] = useState(0);
    const user = useAuthStore((state) => state.user);
    const logout = useAuthStore((state) => state.logout);

    async function handleLogout() {
        await logout();
        router.replace("/");
    }

    // This screen stays open behind the scanner and the stop pages. Load the progress each time
    // the visitor comes back, otherwise the overview misses the stop that was just scanned.
    useFocusEffect(useCallback(() => {
        if (pendingProgressError) return;

        let cancelled = false;
        setError(null);

        getSteps()
            .then((steps) => {
                if (!cancelled) setStops(steps);
            })
            .catch((err: unknown) => {
                console.error(err);
                if (!cancelled) setError("De rondleiding kon niet geladen worden. Probeer het later opnieuw.");
            });

        return () => {
            cancelled = true;
        };
    }, [pendingProgressError, retryCount]));

    function retryProgress() {
        setStops(null);
        setError(null);
        setPendingProgressError(false);
        setRetryCount((count) => count + 1);
    }

    const isComplete = stops !== null && stops.length > 0 && stops.every((stop) => stop.visited);
    const intro = isComplete
        ? "Rondleiding is voltooid. Je kunt de bezochte stops opnieuw bekijken."
        : INTRO;

    return (
        <PageContainer footer={<Footer activeTab="tour" />}>
            {user !== null && <AccountBar name={user.name || user.email} onLogout={() => void handleLogout()} />}
            {stops !== null ? (
                <TourOverview
                    title={TITLE}
                    intro={intro}
                    stops={stops}
                    onOpenStop={isComplete
                        ? (qrCode) => router.push({pathname: "/room/[code]", params: {code: qrCode}})
                        : undefined}
                />
            ) : (
                <View style={styles.status}>
                    <PageHeader title={TITLE} intro={INTRO} />
                    {error !== null ? (
                        <>
                            <Text style={styles.error} accessibilityRole="alert">{error}</Text>
                            <Button label="Opnieuw proberen" onPress={retryProgress} testID="tour-progress-retry" />
                        </>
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
