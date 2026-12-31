import {View, StyleSheet} from "react-native";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import {router} from "expo-router";
import {FooterTab} from "@/components/FooterTab";
import {ScanButton} from "@/components/ScanButton";
import {COLORS} from "@/constants/colors";

export type FooterTabName = "explanation" | "tour";

type FooterProps = {
    // Only for the page of the tab itself. Leave it out on other pages, such as a stop or the settings.
    activeTab?: FooterTabName;
}

export function Footer({activeTab}: FooterProps) {
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.footer, {paddingBottom: insets.bottom + 8}]} accessibilityRole="tablist">
            <FooterTab label="Uitleg" icon="help-circle-outline" isActive={activeTab === "explanation"} onPress={() => router.navigate("/explanation")} />
            <ScanButton onPress={() => router.navigate("/scan")} />
            <FooterTab label="Rondleiding" icon="footsteps-outline" isActive={activeTab === "tour"} onPress={() => router.navigate("/tour")} />
        </View>
    );
}

const styles = StyleSheet.create({
    footer: {
        flexDirection: "row",
        // Keeps the three labels on one line; the scan button is higher than the tabs.
        alignItems: "flex-end",
        backgroundColor: COLORS.footer,
        paddingTop: 8,
        paddingHorizontal: 8,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
});
