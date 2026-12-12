import {ActivityIndicator, StyleSheet, View} from "react-native";
import {PageContainer} from "@/components/PageContainer";
import {COLORS} from "@/constants/colors";

export function LoadingScreen() {
    return (
        <PageContainer>
            <View style={styles.center}>
                <ActivityIndicator size="large" color={COLORS.onPrimary} accessibilityLabel="Laden" />
            </View>
        </PageContainer>
    );
}

const styles = StyleSheet.create({
    center: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
});
