import {useEffect, useState} from "react";
import {ActivityIndicator} from "react-native";
import {router, useLocalSearchParams} from "expo-router";
import {DetailPageContainer} from "@/components/DetailPageContainer";
import {Footer} from "@/components/Footer";
import {RoomDetails} from "@/components/RoomDetails";
import {RoomHero} from "@/components/RoomHero";
import {RoomVisitActions, type RoomVisitState} from "@/components/RoomVisitActions";
import {StatusMessage} from "@/components/StatusMessage";
import {COLORS} from "@/constants/colors";
import {getStepByCode, getSteps, markStepVisited} from "@/services/stepService";
import type {StepInfo} from "@/types/Step";

type LoadState =
    | {status: "loading"}
    | {status: "loaded"; step: StepInfo}
    | {status: "notFound"}
    | {status: "error"};

export default function RoomScreen() {
    const {code} = useLocalSearchParams<{code: string}>();
    const [state, setState] = useState<LoadState>({status: "loading"});
    const [visitState, setVisitState] = useState<RoomVisitState>({status: "saving"});
    const [visitRetry, setVisitRetry] = useState(0);

    useEffect(() => {
        let cancelled = false;
        setState({status: "loading"});

        getStepByCode(code ?? "")
            .then((step) => {
                if (!cancelled) setState(step !== null ? {status: "loaded", step} : {status: "notFound"});
            })
            .catch((err: unknown) => {
                console.error(err);
                if (!cancelled) setState({status: "error"});
            });

        return () => {
            cancelled = true;
        };
    }, [code]);

    // Save the scan and confirm the result from the database before allowing completion.
    const stepId = state.status === "loaded" ? state.step.id : null;
    useEffect(() => {
        if (stepId === null) return;
        const visitStepId = stepId;
        let cancelled = false;
        setVisitState({status: "saving"});

        async function saveVisit() {
            try {
                await markStepVisited(visitStepId);
                const steps = await getSteps();
                if (cancelled) return;
                setVisitState(steps.length > 0 && steps.every((stop) => stop.visited)
                    ? {status: "complete"}
                    : {status: "incomplete"});
            } catch (err: unknown) {
                console.error(err);
                if (!cancelled) setVisitState({status: "error"});
            }
        }

        void saveVisit();
        return () => {
            cancelled = true;
        };
    }, [stepId, visitRetry]);

    function retryVisit() {
        setVisitRetry((retry) => retry + 1);
    }

    function goBack() {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace("/tour");
        }
    }

    const step = state.status === "loaded" ? state.step : null;

    // Without a loaded stop there is no visit to save, so scanning stays possible.
    const actionState: RoomVisitState = step !== null ? visitState : {status: "incomplete"};

    function handleNext() {
        if (actionState.status === "complete") {
            router.replace("/tour-completed" as never);
        } else if (actionState.status !== "saving") {
            router.replace("/scan");
        }
    }

    return (
        <DetailPageContainer
            header={<RoomHero onBack={goBack} scanned={step !== null} />}
            action={<RoomVisitActions state={actionState} onNext={handleNext} onRetry={retryVisit} />}
            footer={<Footer activeTab="tour" />}
        >
            {state.status === "loading" && (
                <ActivityIndicator size="large" color={COLORS.primary} accessibilityLabel="Stop laden" />
            )}
            {state.status === "notFound" && (
                <StatusMessage message="Deze stop bestaat niet. Scan de QR-code opnieuw." />
            )}
            {state.status === "error" && (
                <StatusMessage message="De stop kon niet geladen worden. Controleer je internetverbinding en probeer opnieuw." />
            )}
            {step !== null && (
                <RoomDetails
                    title={step.title}
                    location={step.location}
                    information={step.information}
                />
            )}
        </DetailPageContainer>
    );
}
