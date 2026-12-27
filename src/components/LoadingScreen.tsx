import {StyleSheet, View} from "react-native";
import {LoadingIndicator} from "@/components/LoadingIndicator";
import {PageContainer} from "@/components/PageContainer";

export function LoadingScreen() {
    return (
        <PageContainer>
            <View style={styles.center}>
                <LoadingIndicator label="Laden" />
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
