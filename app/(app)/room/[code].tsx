import {useEffect, useState} from "react";
import {ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View} from "react-native";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import {router, useLocalSearchParams} from "expo-router";
import {Footer} from "@/components/Footer";
import {RoundIconButton} from "@/components/RoundIconButton";
import {Icon} from "@/components/primitives/Icon";
import {COLORS} from "@/constants/colors";
import {getStepByCode, markStepVisited} from "@/services/stepService";
import type {StepInfo} from "@/types/Step";

type LoadState =
    | {status: "loading"}
    | {status: "loaded"; step: StepInfo}
    | {status: "notFound"}
    | {status: "error"};

export default function RoomScreen() {
    const {code} = useLocalSearchParams<{code: string}>();
    const insets = useSafeAreaInsets();
    const [state, setState] = useState<LoadState>({status: "loading"});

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

    // Save the scan for the logged-in user, so the tour overview shows it as visited.
    const stepId = state.status === "loaded" ? state.step.id : null;
    useEffect(() => {
        if (stepId === null) return;
        markStepVisited(stepId).catch((err: unknown) => console.error(err));
    }, [stepId]);

    function goBack() {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace("/tour");
        }
    }

    const step = state.status === "loaded" ? state.step : null;

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scroll}>
                <View style={[styles.hero, {paddingTop: insets.top + 12}]}>
                    <RoundIconButton
                        icon="arrow-back"
                        label="Terug"
                        onPress={goBack}
                        backgroundColor={COLORS.card}
                        iconColor={COLORS.onCard}
                    />
                    <View style={styles.heroIcon}>
                        <Icon name="business-outline" size={40} color={COLORS.onPrimaryMuted} />
                    </View>
                    {step !== null && (
                        <View style={styles.scannedBadge}>
                            <Icon name="checkmark-circle" size={16} color={COLORS.onPrimary} />
                            <Text style={styles.scannedLabel}>Gescand</Text>
                        </View>
                    )}
                </View>

                <View style={styles.content}>
                    {state.status === "loading" && (
                        <ActivityIndicator size="large" color={COLORS.primary} accessibilityLabel="Stop laden" />
                    )}

                    {state.status === "notFound" && (
                        <Text style={styles.message} accessibilityRole="alert">
                            Deze stop bestaat niet. Scan de QR-code opnieuw.
                        </Text>
                    )}

                    {state.status === "error" && (
                        <Text style={styles.message} accessibilityRole="alert">
                            De stop kon niet geladen worden. Controleer je internetverbinding en probeer opnieuw.
                        </Text>
                    )}

                    {step !== null && (
                        <>
                            {/* Restaurant and coffee lounge have no location in the database. */}
                            {step.location ? <Text style={styles.eyebrow}>Lokaal {step.location}</Text> : null}
                            <Text style={styles.title} accessibilityRole="header">{step.title}</Text>
                            {step.information ? <Text style={styles.information}>{step.information}</Text> : null}
                        </>
                    )}
                </View>
            </ScrollView>

            <View style={styles.actions}>
                <Pressable
                    onPress={() => router.replace("/scan")}
                    style={styles.nextButton}
                    accessibilityRole="button"
                >
                    <Text style={styles.nextLabel}>Scan volgende QR-code</Text>
                </Pressable>
            </View>

            <Footer activeTab="tour" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.pageBackground,
    },
    scroll: {
        flexGrow: 1,
    },
    hero: {
        minHeight: 240,
        paddingHorizontal: 20,
        paddingBottom: 16,
        backgroundColor: COLORS.primary,
    },
    heroIcon: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 16,
    },
    scannedBadge: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 999,
        backgroundColor: COLORS.success,
    },
    scannedLabel: {
        color: COLORS.onPrimary,
        fontSize: 13,
        fontFamily: "WorkSans_600SemiBold",
    },
    content: {
        paddingHorizontal: 28,
        paddingTop: 24,
        paddingBottom: 24,
        gap: 8,
    },
    eyebrow: {
        color: COLORS.primary,
        fontSize: 12,
        fontFamily: "WorkSans_700Bold",
        letterSpacing: 1,
        textTransform: "uppercase",
    },
    title: {
        color: COLORS.onCard,
        fontSize: 28,
        fontFamily: "WorkSans_700Bold",
        lineHeight: 34,
    },
    information: {
        marginTop: 4,
        color: COLORS.onCardMuted,
        fontSize: 16,
        fontFamily: "WorkSans_400Regular",
        lineHeight: 24,
    },
    message: {
        color: COLORS.onCard,
        fontSize: 15,
        fontFamily: "WorkSans_600SemiBold",
        lineHeight: 22,
    },
    actions: {
        paddingHorizontal: 28,
        paddingVertical: 12,
    },
    nextButton: {
        minHeight: 52,
        borderRadius: 14,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: COLORS.primary,
    },
    nextLabel: {
        color: COLORS.onPrimary,
        fontSize: 16,
        fontFamily: "WorkSans_600SemiBold",
    },
});
