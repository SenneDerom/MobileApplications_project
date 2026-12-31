import {ScrollView, StyleSheet, View} from "react-native";
import {ExplanationStep} from "@/components/ExplanationStep";
import {Text} from "@/components/primitives/Text";
import {COLORS} from "@/constants/colors";
import {MAX_HEADING_SCALE} from "@/constants/typography";

type Step = {
    title: string;
    description: string;
    // Set this for a step that opens a page.
    onPress?: () => void;
}

type StepListProps = {
    title: string;
    intro?: string;
    steps: Step[];
    footer?: string;
    children?: React.ReactNode;
}

export function StepList({title, intro, steps, footer, children}: StepListProps) {
    return (
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
            <Text weight="bold" style={styles.title} accessibilityRole="header" maxFontSizeMultiplier={MAX_HEADING_SCALE}>{title}</Text>
            {intro !== undefined && <Text style={styles.intro}>{intro}</Text>}

            <View style={styles.list} role="list">
                {steps.map((step, index) => (
                    <ExplanationStep
                        key={step.title}
                        number={index + 1}
                        title={step.title}
                        description={step.description}
                        onPress={step.onPress}
                    />
                ))}
            </View>

            {footer !== undefined && <Text weight="medium" style={styles.footer}>{footer}</Text>}

            {children}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scroll: {
        flex: 1,
    },
    content: {
        flexGrow: 1,
        justifyContent: "center",
        gap: 12,
        paddingTop: 40,
        paddingBottom: 24,
    },
    list: {
        gap: 12,
    },
    title: {
        color: COLORS.onPrimary,
        fontSize: 36,
        lineHeight: 42,
        textAlign: "center",
    },
    intro: {
        color: COLORS.onPrimary,
        fontSize: 15,
        lineHeight: 22,
        textAlign: "center",
        marginBottom: 16,
    },
    footer: {
        color: COLORS.onPrimary,
        fontSize: 18,
        lineHeight: 24,
        textAlign: "center",
        marginTop: 8,
    },
});
