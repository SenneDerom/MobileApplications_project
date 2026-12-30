import {StyleSheet, View} from "react-native";
import {Icon} from "@/components/primitives/Icon";
import {Text} from "@/components/primitives/Text";
import {COLORS} from "@/constants/colors";
import {useIosAnnouncement} from "@/lib/useIosAnnouncement";

type FormErrorProps = {
    message: string;
}

// Error box in a form: tinted background, red side bar and a warning icon.
export function FormError({message}: FormErrorProps) {
    useIosAnnouncement(message);

    return (
        <View style={styles.box} accessibilityRole="alert" accessibilityLiveRegion="assertive">
            <Icon name="alert-circle" size={20} color={COLORS.error} />
            <Text weight="medium" style={styles.message}>{message}</Text>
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
        borderLeftColor: COLORS.error,
        backgroundColor: COLORS.errorBackground,
    },
    message: {
        flex: 1,
        color: COLORS.error,
        fontSize: 15,
        lineHeight: 20,
    },
});
