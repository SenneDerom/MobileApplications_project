import {KeyboardAvoidingView, Platform, ScrollView, StyleSheet} from "react-native";
import {COLORS} from "@/constants/colors";

type ScannerLayoutProps = {
    camera?: React.ReactNode;
    topBar: React.ReactNode;
    children: React.ReactNode;
    sheet: React.ReactNode;
}

// Dark full-screen page: the camera fills the background, the top bar and sheet sit on top of it.
export function ScannerLayout({camera, topBar, children, sheet}: ScannerLayoutProps) {
    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            {camera}
            {topBar}
            <ScrollView style={styles.middle} contentContainerStyle={styles.middleContent}>
                {children}
            </ScrollView>
            {sheet}
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.scanner,
    },
    middle: {
        flex: 1,
    },
    middleContent: {
        flexGrow: 1,
        alignItems: "center",
        justifyContent: "center",
        gap: 24,
        paddingHorizontal: 28,
    },
});
