import {useEffect} from "react";
import {AccessibilityInfo, Platform} from "react-native";

// VoiceOver on iOS does not read a new error by itself: it ignores the "alert" role and live regions.
// Android and web do, so this hook only speaks on iOS. Pass undefined when there is nothing to announce.
export function useIosAnnouncement(message: string | undefined) {
    useEffect(() => {
        if (Platform.OS === "ios" && message !== undefined) {
            AccessibilityInfo.announceForAccessibility(message);
        }
    }, [message]);
}
