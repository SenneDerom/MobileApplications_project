import {useEffect, useRef, useState} from "react";
import {Linking, Platform, Vibration} from "react-native";
import {router} from "expo-router";
import {useCameraPermissions} from "expo-camera";
import {Button} from "@/components/Button";
import {CameraPermissionPrompt} from "@/components/CameraPermissionPrompt";
import {LoadingIndicator} from "@/components/LoadingIndicator";
import {LoadingScreen} from "@/components/LoadingScreen";
import {ManualCodeInput} from "@/components/ManualCodeInput";
import {ScanFrame} from "@/components/ScanFrame";
import {ScanHint} from "@/components/ScanHint";
import {ScanSheet} from "@/components/ScanSheet";
import {ScanSuccess} from "@/components/ScanSuccess";
import {ScannerCamera} from "@/components/ScannerCamera";
import {ScannerLayout} from "@/components/ScannerLayout";
import {ScannerTopBar} from "@/components/ScannerTopBar";
import {getStepByCode, getSteps} from "@/services/stepService";
import {getVibrationEnabled} from "@/lib/vibrationPreference";
import type {StepInfo} from "@/types/Step";

const UNKNOWN_CODE = "Deze QR-code hoort niet bij de rondleiding. Zoek een rood bord met een QR-code.";
const LOAD_ERROR = "De stop kon niet geladen worden. Controleer je internetverbinding en probeer opnieuw.";
const RETRY_DELAY_MS = 2000;
// Long enough to read the confirmation, short enough not to slow down the tour.
const SUCCESS_DELAY_MS = 1200;

// The torch is not available in the browser.
const TORCH_SUPPORTED = Platform.OS !== "web";

function vibrateBriefly() {
    if (Platform.OS === "web") {
        if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
            navigator.vibrate(100);
        }
        return;
    }

    Vibration.vibrate(100);
}

export default function ScanScreen() {
    const [permission, requestPermission] = useCameraPermissions();
    const [progress, setProgress] = useState<"loading" | "ready" | "complete">("loading");
    const [torchOn, setTorchOn] = useState(false);
    const [checking, setChecking] = useState(false);
    const [error, setError] = useState<string>();
    const [scannedStep, setScannedStep] = useState<StepInfo>();
    const [manualOpen, setManualOpen] = useState(false);
    const [manualCode, setManualCode] = useState("");

    // The camera reports the same code many times per second. This ref blocks new scans
    // while a code is being checked, before the state update has rendered.
    const busy = useRef(false);

    useEffect(() => {
        let cancelled = false;

        getSteps()
            .then((steps) => {
                if (cancelled) return;
                const complete = steps.length > 0 && steps.every((step) => step.visited);
                setProgress(complete ? "complete" : "ready");
            })
            .catch((err: unknown) => {
                console.error(err);
                if (!cancelled) router.replace("/tour?progressError=1");
            });

        return () => {
            cancelled = true;
        };
    }, []);

    // Show the confirmation for a moment, then open the stop.
    // The cleanup stops this when the visitor closes the scanner in the meantime.
    useEffect(() => {
        if (scannedStep === undefined) return;

        const timer = setTimeout(() => openRoom(scannedStep), SUCCESS_DELAY_MS);
        return () => clearTimeout(timer);
    }, [scannedStep]);

    function openRoom(step: StepInfo) {
        router.replace({pathname: "/room/[code]", params: {code: step.qr_code}});
    }

    async function openStep(code: string, fromCamera: boolean) {
        if (busy.current || code.trim() === "") return;
        busy.current = true;
        setChecking(true);
        setError(undefined);

        try {
            const step = await getStepByCode(code);
            if (step !== undefined) {
                if (fromCamera) {
                    try {
                        if (await getVibrationEnabled()) vibrateBriefly();
                    } catch (err: unknown) {
                        console.error("Could not provide scan vibration.", err);
                    }
                    setScannedStep(step);
                } else {
                    openRoom(step);
                }
                return;
            }
            setError(UNKNOWN_CODE);
        } catch (err: unknown) {
            console.error(err);
            setError(LOAD_ERROR);
        }

        setChecking(false);
        if (fromCamera) {
            // Wait a moment, otherwise the same wrong code is read again immediately.
            setTimeout(() => {
                busy.current = false;
            }, RETRY_DELAY_MS);
        } else {
            busy.current = false;
        }
    }

    function close() {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace("/tour");
        }
    }

    function askPermission() {
        if (permission?.canAskAgain) {
            void requestPermission();
        } else {
            void Linking.openSettings();
        }
    }

    const granted = permission?.granted === true;

    if (progress === "loading") return <LoadingScreen />;

    if (progress === "complete") {
        return (
            <ScannerLayout
                topBar={
                    <ScannerTopBar
                        title="Rondleiding"
                        onClose={close}
                        showTorch={false}
                        torchOn={false}
                        onToggleTorch={() => undefined}
                    />
                }
                sheet={
                    <ScanSheet
                        title="Rondleiding is voltooid"
                        body="Je kunt de bezochte stops opnieuw bekijken via de rondleiding."
                    />
                }
            >
                <></>
            </ScannerLayout>
        );
    }

    return (
        <ScannerLayout
            camera={granted ? (
                <ScannerCamera
                    torchOn={TORCH_SUPPORTED && torchOn}
                    onScan={checking ? undefined : (code) => void openStep(code, true)}
                />
            ) : undefined}
            topBar={
                <ScannerTopBar
                    title="Scan QR-code"
                    onClose={close}
                    showTorch={TORCH_SUPPORTED && granted}
                    torchOn={torchOn}
                    onToggleTorch={() => setTorchOn((on) => !on)}
                />
            }
            sheet={
                <ScanSheet
                    title="Richt je camera op de QR-code"
                    body="Je vindt de codes op de rode borden bij elke stop van de rondleiding. Scannen gebeurt automatisch."
                    error={error}
                >
                    {manualOpen ? (
                        <ManualCodeInput
                            value={manualCode}
                            onChange={setManualCode}
                            onSubmit={() => void openStep(manualCode, false)}
                            disabled={checking}
                        />
                    ) : (
                        <Button
                            label="Code manueel invoeren"
                            variant="soft"
                            onPress={() => setManualOpen(true)}
                        />
                    )}
                </ScanSheet>
            }
        >
            {scannedStep !== undefined ? (
                <ScanSuccess stopTitle={scannedStep.title} />
            ) : permission === null ? (
                <LoadingIndicator label="Camera laden" />
            ) : granted ? (
                <>
                    <ScanFrame />
                    <ScanHint text="Zoek het rode bord met de QR-code" checking={checking} />
                </>
            ) : (
                <CameraPermissionPrompt canAskAgain={permission.canAskAgain} onPress={askPermission} />
            )}
        </ScannerLayout>
    );
}
