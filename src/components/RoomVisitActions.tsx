import {ActivityIndicator, Pressable, StyleSheet, Text, View} from "react-native";
import {COLORS} from "@/constants/colors";
import {useIosAnnouncement} from "@/lib/useIosAnnouncement";

const SAVE_ERROR = "Je voortgang kon niet worden opgeslagen. Controleer je internetverbinding en probeer opnieuw.";

export type RoomVisitState =
    | {status: "saving"}
    | {status: "incomplete"}
    | {status: "complete"}
    | {status: "error"};

type RoomVisitActionsProps = {
    state: RoomVisitState;
    onNext: () => void;
    onRetry: () => void;
}

export function RoomVisitActions({state, onNext, onRetry}: RoomVisitActionsProps) {
    useIosAnnouncement(state.status === "error" ? SAVE_ERROR : null);

    if (state.status === "error") {
        return (
            <View style={styles.error}>
                <Text style={styles.errorText} accessibilityRole="alert" accessibilityLiveRegion="assertive">
                    {SAVE_ERROR}
                </Text>
                <Pressable
                    onPress={onRetry}
                    style={styles.retryButton}
                    accessibilityRole="button"
                    accessibilityLabel="Voortgang opnieuw proberen"
                    testID="retry-visit-button"
                >
                    <Text style={styles.retryLabel}>Opnieuw proberen</Text>
                </Pressable>
            </View>
        );
    }

    const complete = state.status === "complete";

    return (
        <Pressable
            onPress={onNext}
            style={[styles.nextButton, state.status === "saving" && styles.nextButtonSaving]}
            disabled={state.status === "saving"}
            accessibilityRole="button"
            accessibilityState={{disabled: state.status === "saving", busy: state.status === "saving"}}
            accessibilityLabel={complete ? "Rondleiding afronden" : "Scan volgende QR-code"}
            testID={complete ? "finish-tour-button" : "scan-next-button"}
        >
            {state.status === "saving" ? (
                <ActivityIndicator size="small" color={COLORS.onPrimary} accessibilityLabel="Voortgang opslaan" />
            ) : (
                <Text style={styles.nextLabel}>
                    {complete ? "Rondleiding afronden" : "Scan volgende QR-code"}
                </Text>
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    error: {
        gap: 8,
    },
    errorText: {
        color: COLORS.error,
        fontSize: 14,
        fontFamily: "WorkSans_600SemiBold",
        lineHeight: 20,
    },
    retryButton: {
        minHeight: 48,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: COLORS.primary,
        justifyContent: "center",
        alignItems: "center",
    },
    retryLabel: {
        textAlign: "center",
        color: COLORS.primary,
        fontSize: 15,
        fontFamily: "WorkSans_600SemiBold",
    },
    nextButton: {
        minHeight: 52,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 14,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: COLORS.primary,
    },
    nextButtonSaving: {
        opacity: 0.6,
    },
    nextLabel: {
        textAlign: "center",
        color: COLORS.onPrimary,
        fontSize: 16,
        fontFamily: "WorkSans_600SemiBold",
    },
});
