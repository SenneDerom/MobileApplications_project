import {useEffect, useState} from "react";
import {router} from "expo-router";
import {LoadingScreen} from "@/components/LoadingScreen";
import {TourCompletedPage} from "@/components/TourCompletedPage";
import {getSteps} from "@/services/stepService";

type CompletionState =
    | {status: "loading"}
    | {status: "complete"; visited: number; total: number};

export default function TourCompletedScreen() {
    const [state, setState] = useState<CompletionState>({status: "loading"});

    useEffect(() => {
        let cancelled = false;

        getSteps()
            .then((steps) => {
                if (cancelled) return;
                const visited = steps.filter((step) => step.visited).length;

                if (steps.length > 0 && visited === steps.length) {
                    setState({status: "complete", visited, total: steps.length});
                } else {
                    router.replace("/tour");
                }
            })
            .catch((error: unknown) => {
                console.error(error);
                if (!cancelled) router.replace("/tour?progressError=1" as never);
            });

        return () => {
            cancelled = true;
        };
    }, []);

    if (state.status === "loading") return <LoadingScreen />;

    return <TourCompletedPage visited={state.visited} total={state.total} />;
}
