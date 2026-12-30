import {KeyboardAvoidingView, Platform, ScrollView, StyleSheet} from "react-native";
import {Footer} from "@/components/Footer";
import {PageContainer} from "@/components/PageContainer";
import {PageHeader} from "@/components/PageHeader";
import {RoundIconButton} from "@/components/RoundIconButton";
import {COLORS} from "@/constants/colors";

type SettingsPageProps = {
    title: string;
    intro: string;
    onBack: () => void;
    children: React.ReactNode;
}

// Red page with a back button, a header and a scrolling list of settings cards.
// The settings open from the tour, so the footer marks that tab, as on the page of a stop.
export function SettingsPage({title, intro, onBack, children}: SettingsPageProps) {
    return (
        <PageContainer footer={<Footer activeTab="tour" />}>
            <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
                <ScrollView
                    contentContainerStyle={styles.content}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <RoundIconButton
                        icon="arrow-back"
                        label="Terug"
                        onPress={onBack}
                        backgroundColor={COLORS.card}
                        iconColor={COLORS.onCard}
                    />
                    <PageHeader title={title} intro={intro} />
                    {children}
                </ScrollView>
            </KeyboardAvoidingView>
        </PageContainer>
    );
}

const styles = StyleSheet.create({
    flex: {
        flex: 1,
    },
    content: {
        gap: 16,
        paddingTop: 12,
        paddingBottom: 24,
    },
});
