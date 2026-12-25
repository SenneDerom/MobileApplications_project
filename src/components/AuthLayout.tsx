import {KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View} from "react-native";
import {PageContainer} from "@/components/PageContainer";
import {PageHeader} from "@/components/PageHeader";
import {COLORS} from "@/constants/colors";

type AuthLayoutProps = {
    title: string;
    intro: string;
    children: React.ReactNode;
    footer?: React.ReactNode;
}

// Red page with a title and a white card holding the form; scrolls when the keyboard is open.
export function AuthLayout({title, intro, children, footer}: AuthLayoutProps) {
    return (
        <PageContainer>
            <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
                <ScrollView
                    contentContainerStyle={styles.content}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <PageHeader title={title} intro={intro} />
                    <View style={styles.card}>{children}</View>
                    {footer}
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
        flexGrow: 1,
        justifyContent: "center",
        gap: 16,
        paddingVertical: 32,
    },
    card: {
        gap: 16,
        padding: 20,
        borderRadius: 20,
        backgroundColor: COLORS.card,
    },
});
