import {ScrollView, StyleSheet, View} from "react-native";
import {PageHeader} from "@/components/PageHeader";
import {TourProgressCard} from "@/components/TourProgressCard";
import {TourStopCard} from "@/components/TourStopCard";
import type {Step} from "@/types/Step";

type TourOverviewProps = {
    title: string;
    intro: string;
    stops: Step[];
    remainingMinutes?: number;
    onOpenStop?: (qrCode: string) => void;
}

export function TourOverview({title, intro, stops, remainingMinutes, onOpenStop}: TourOverviewProps) {
    const visited = stops.filter((stop) => stop.visited).length;

    return (
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
            <PageHeader title={title} intro={intro} />
            <TourProgressCard visited={visited} total={stops.length} remainingMinutes={remainingMinutes} />
            <View style={styles.list} role="list">
                {stops.map((stop, index) => (
                    <TourStopCard
                        key={stop.id}
                        number={index + 1}
                        stop={stop}
                        onPress={stop.visited && onOpenStop !== undefined ? () => onOpenStop(stop.qr_code) : undefined}
                    />
                ))}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scroll: {
        flex: 1,
    },
    list: {
        gap: 12,
    },
    content: {
        gap: 12,
        paddingTop: 40,
        paddingBottom: 24,
    },
});
