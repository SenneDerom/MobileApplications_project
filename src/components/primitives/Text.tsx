import { Text as RNText, StyleSheet, type TextProps as RNTextProps } from 'react-native';

// Accepts every prop of the React Native Text, such as accessibilityRole and numberOfLines.
interface TextProps extends RNTextProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  weight?: 'normal' | 'medium' | 'bold';
  color?: string;
  align?: 'left' | 'center' | 'right';
}

export function Text({
  children,
  style,
  // A component with its own style also sets its own text size there.
  size = style === undefined ? 'md' : undefined,
  weight = 'normal',
  color,
  align,
  ...textProps
}: TextProps) {
  return (
    <RNText
      {...textProps}
      style={[
        styles.base,
        size !== undefined && styles[size],
        styles[weight],
        align !== undefined && { textAlign: align },
        color !== undefined && { color },
        style,
      ]}
    >
      {children}
    </RNText>
  );
}

const styles = StyleSheet.create({
  base: {
    color: '#111827',
  },
  sm: { fontSize: 12, lineHeight: 16 },
  md: { fontSize: 14, lineHeight: 20 },
  lg: { fontSize: 16, lineHeight: 24 },
  xl: { fontSize: 20, lineHeight: 28 },
  // Work Sans has one font file per weight, loaded in app/_layout.tsx. Do not add a fontWeight:
  // iOS can then pick another file than the one named here.
  normal: { fontFamily: 'WorkSans_400Regular' },
  medium: { fontFamily: 'WorkSans_600SemiBold' },
  bold: { fontFamily: 'WorkSans_700Bold' },
});
