import {ScrollView, StyleSheet} from "react-native";
import {Footer} from "@/components/Footer";
import {PageContainer} from "@/components/PageContainer";
import {PageHeader} from "@/components/PageHeader";

type SettingsPageProps = {
    title: string;
    intro: string;
    children: React.ReactNode;
}

// Red page with a header and a scrolling list of settings cards.
export function SettingsPage({title, intro, children}: SettingsPageProps) {
    return (
        <PageContainer footer={<Footer />}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <PageHeader title={title} intro={intro} />
                {children}
            </ScrollView>
        </PageContainer>
    );
}

const styles = StyleSheet.create({
    content: {
        gap: 16,
        paddingTop: 40,
        paddingBottom: 24,
    },
});
