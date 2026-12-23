import {router} from "expo-router";
import {AccountBar} from "@/components/AccountBar";
import {Button} from "@/components/Button";
import {ButtonGroup} from "@/components/ButtonGroup";
import {Footer} from "@/components/Footer";
import {PageContainer} from "@/components/PageContainer";
import {StepList} from "@/components/StepList";
import {useAuthStore} from "@/state/useAuthStore";

const STEPS = [
    {
        title: "Zoek de QR-codes",
        description: "Op verschillende plaatsen in de campus hangen borden met QR-codes.",
    },
    {
        title: "Scan met de app",
        description: "Scan een QR-code met deze app en leer alles over je toekomstige opleiding.",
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
    const user = useAuthStore((state) => state.user);

    return (
        <PageContainer footer={<Footer activeTab="explanation" />}>
            {user !== null && <AccountBar name={user.name || user.email} onPress={() => router.push("/account")} />}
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
