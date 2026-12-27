import {ActivityIndicator} from "react-native";
import {COLORS} from "@/constants/colors";

type LoadingIndicatorProps = {
    label: string;
    onLightBackground?: boolean;
}

// Large spinner. White by default, red on a light background.
export function LoadingIndicator({label, onLightBackground = false}: LoadingIndicatorProps) {
    return (
        <ActivityIndicator
            size="large"
            color={onLightBackground ? COLORS.primary : COLORS.onPrimary}
            accessibilityLabel={label}
        />
    );
}
