import {StyleSheet, Text, View} from "react-native";
import {Button} from "@/components/Button";
import {LoadingIndicator} from "@/components/LoadingIndicator";
import {PageHeader} from "@/components/PageHeader";
import {COLORS} from "@/constants/colors";

type TourStatusProps = {
    title: string;
    intro: string;
    error: string | null;
    onRetry: () => void;
}

// Shown on the tour page while there are no stops yet: a spinner, or an error with a retry button.
export function TourStatus({title, intro, error, onRetry}: TourStatusProps) {
    return (
        <View style={styles.status}>
            <PageHeader title={title} intro={intro} />
            {error !== null ? (
                <>
                    <Text style={styles.error} accessibilityRole="alert">{error}</Text>
                    <Button label="Opnieuw proberen" onPress={onRetry} testID="tour-progress-retry" />
                </>
            ) : (
                <LoadingIndicator label="Rondleiding laden" />
            )}
        </View>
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
