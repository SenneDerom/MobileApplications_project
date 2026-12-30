import {StyleSheet, View} from "react-native";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import {RoundIconButton} from "@/components/RoundIconButton";
import {Text} from "@/components/primitives/Text";
import {COLORS} from "@/constants/colors";

type ScannerTopBarProps = {
    title: string;
    onClose: () => void;
    showTorch: boolean;
    torchOn: boolean;
    onToggleTorch: () => void;
}

export function ScannerTopBar({title, onClose, showTorch, torchOn, onToggleTorch}: ScannerTopBarProps) {
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.bar, {paddingTop: insets.top + 12}]}>
            <RoundIconButton
                icon="close"
                label="Sluiten"
                onPress={onClose}
                backgroundColor={COLORS.scannerButton}
                iconColor={COLORS.onPrimary}
            />
            <Text weight="medium" style={styles.title} accessibilityRole="header">{title}</Text>
            {showTorch ? (
                <RoundIconButton
                    icon={torchOn ? "flash" : "flash-outline"}
                    label="Zaklamp"
                    onPress={onToggleTorch}
                    backgroundColor={COLORS.scannerButton}
                    iconColor={COLORS.onPrimary}
                    checked={torchOn}
                />
            ) : (
                <View style={styles.spacer} />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    bar: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
    },
    title: {
        flexShrink: 1,
        textAlign: "center",
        color: COLORS.onPrimary,
        fontSize: 16,
    },
    // Keeps the title centred when the torch button is hidden.
    spacer: {
        width: 48,
    },
});
