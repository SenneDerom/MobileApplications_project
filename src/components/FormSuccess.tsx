import {StyleSheet, Text, View} from "react-native";
import {Icon} from "@/components/primitives/Icon";
import {COLORS} from "@/constants/colors";

type FormSuccessProps = {
    message: string;
}

// Confirmation box in a form, styled like FormError but green.
export function FormSuccess({message}: FormSuccessProps) {
    return (
        <View style={styles.box} accessibilityRole="alert" accessibilityLiveRegion="polite">
            <Icon name="checkmark-circle" size={20} color={COLORS.success} />
            <Text style={styles.message}>{message}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    box: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 10,
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderRadius: 12,
        borderLeftWidth: 4,
        borderLeftColor: COLORS.success,
        backgroundColor: COLORS.successBackground,
    },
    message: {
        flex: 1,
        color: COLORS.success,
        fontSize: 15,
        fontFamily: "WorkSans_600SemiBold",
        lineHeight: 20,
    },
});
