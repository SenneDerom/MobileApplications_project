import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet } from 'react-native';

type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];

interface IconProps {
  name: IoniconsName;
  size?: number;
  color?: string;
}

export function Icon({ name, size = 24, color }: IconProps) {
  // Icons are decorative: the text next to them or the parent's accessibilityLabel says what they mean.
  // Hide them, otherwise screen readers read the icon font glyph.
  return (
    <Ionicons
      name={name}
      size={size}
      color={color}
      style={styles.base}
      accessible={false}
      aria-hidden
    />
  );
}

const styles = StyleSheet.create({
  base: {},
});
