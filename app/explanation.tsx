import {router} from "expo-router";
import {Button} from "@/components/Button";
import {ButtonGroup} from "@/components/ButtonGroup";
import {Footer} from "@/components/Footer";
import {PageContainer} from "@/components/PageContainer";
import {StepList} from "@/components/StepList";

const STEPS = [
    {
        title: "Zoek de QR-codes",
        description: "Op verschillende plaatsen in de campus hangen witte bladen met een QR-code.",
    },
    {
        title: "Scan met de app",
        description: "Tik hier of op de rode knop onderaan. Scan een QR-code en leer alles over je toekomstige opleiding.",
        onPress: () => router.push("/scan"),
    },
    {
        title: "Geen vaste volgorde",
        description: "Je kan de QR-codes in eender welke volgorde scannen.",
    },
    {
        title: "Neem je tijd",
        description: "Onderbreek de rondleiding wanneer je wil en zet ze later op de dag verder.",
    },
];

export default function ExplanationScreen() {
    return (
        <PageContainer footer={<Footer activeTab="explanation" />}>
            <StepList
                title="Hoe werkt het?"
                intro="Ontdek de campus op je eigen tempo in vier eenvoudige stappen."
                steps={STEPS}
                footer="Veel plezier!"
            >
                <ButtonGroup>
                    <Button label="Start de rondleiding" onPress={() => router.push("/tour")} />
                </ButtonGroup>
            </StepList>
        </PageContainer>
    );
}
