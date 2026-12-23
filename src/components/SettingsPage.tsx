import {KeyboardAvoidingView, Platform, ScrollView, StyleSheet} from "react-native";
import {Footer} from "@/components/Footer";
import {PageContainer} from "@/components/PageContainer";
import {PageHeader} from "@/components/PageHeader";

type SettingsPageProps = {
    title: string;
    intro: string;
    children: React.ReactNode;
}

// Red page with a header and a scrolling list of settings cards; stays usable with the keyboard open.
export function SettingsPage({title, intro, children}: SettingsPageProps) {
    return (
        <PageContainer footer={<Footer />}>
            <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
                <ScrollView
                    contentContainerStyle={styles.content}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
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
        paddingTop: 40,
        paddingBottom: 24,
    },
});
