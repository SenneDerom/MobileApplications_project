import {View, StyleSheet} from "react-native";
import {COLORS} from "@/constants/colors";

const SIZE = 220;
const CORNER = 44;
const THICKNESS = 4;
const RADIUS = 18;

// Viewfinder with four rounded corners and a red scan line, as in the Figma design.
export function ScanFrame() {
    return (
        <View style={styles.frame} accessible={false} importantForAccessibility="no-hide-descendants">
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />
            <View style={styles.line} />
        </View>
    );
}

const styles = StyleSheet.create({
    frame: {
        width: SIZE,
        height: SIZE,
        justifyContent: "center",
    },
    corner: {
        position: "absolute",
        width: CORNER,
        height: CORNER,
        borderColor: COLORS.onPrimary,
    },
    topLeft: {
        top: 0,
        left: 0,
        borderTopWidth: THICKNESS,
        borderLeftWidth: THICKNESS,
        borderTopLeftRadius: RADIUS,
    },
    topRight: {
        top: 0,
        right: 0,
        borderTopWidth: THICKNESS,
        borderRightWidth: THICKNESS,
        borderTopRightRadius: RADIUS,
    },
    bottomLeft: {
        bottom: 0,
        left: 0,
        borderBottomWidth: THICKNESS,
        borderLeftWidth: THICKNESS,
        borderBottomLeftRadius: RADIUS,
    },
    bottomRight: {
        bottom: 0,
        right: 0,
        borderBottomWidth: THICKNESS,
        borderRightWidth: THICKNESS,
        borderBottomRightRadius: RADIUS,
    },
    line: {
        height: 2,
        marginHorizontal: 16,
        backgroundColor: COLORS.primary,
    },
});
