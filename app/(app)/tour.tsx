import {useCallback, useState} from "react";
import {router, useFocusEffect, useLocalSearchParams} from "expo-router";
import {AccountBar} from "@/components/AccountBar";
import {Footer} from "@/components/Footer";
import {PageContainer} from "@/components/PageContainer";
import {TourOverview} from "@/components/TourOverview";
import {TourStatus} from "@/components/TourStatus";
import {getSteps} from "@/services/stepService";
import {useAuthStore} from "@/state/useAuthStore";
import type {Step} from "@/types/Step";

const TITLE = "Rondleiding";
const INTRO = "Bij elke stop hangt een wit blad met een QR-code. Scan de code om meer te ontdekken.";
const PROGRESS_ERROR = "De voortgang kon niet gecontroleerd worden. Probeer het opnieuw.";

export default function TourScreen() {
    const {progressError} = useLocalSearchParams<{progressError?: string}>();
    const [stops, setStops] = useState<Step[]>();
    const [error, setError] = useState<string | undefined>(progressError === "1" ? PROGRESS_ERROR : undefined);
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
        setError(undefined);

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
        setStops(undefined);
        setError(undefined);
        setPendingProgressError(false);
        setRetryCount((count) => count + 1);
    }

    const isComplete = stops !== undefined && stops.length > 0 && stops.every((stop) => stop.visited);
    const intro = isComplete
        ? "Rondleiding is voltooid. Je kunt de bezochte stops opnieuw bekijken."
        : INTRO;

    return (
        <PageContainer footer={<Footer activeTab="tour" />}>
            {user !== undefined && (
                <AccountBar
                    name={user.name || user.email}
                    onOpenAccount={() => router.push("/account")}
                    onLogout={() => void handleLogout()}
                />
            )}
            {stops !== undefined ? (
                <TourOverview
                    title={TITLE}
                    intro={intro}
                    stops={stops}
                    onOpenStop={(qrCode) => router.push({pathname: "/room/[code]", params: {code: qrCode}})}
                />
            ) : (
                <TourStatus title={TITLE} intro={INTRO} error={error} onRetry={retryProgress} />
            )}
        </PageContainer>
    );
}
