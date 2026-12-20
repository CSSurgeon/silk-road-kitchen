import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, sizes } from '@/theme';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
};

// The main button of the app: at least 56 px high, 18 pt text
export function BigButton({ title, onPress, variant = 'primary', disabled = false }: Props) {
  const primary = variant === 'primary';
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        primary ? styles.primary : styles.secondary,
        disabled && styles.disabled,
        pressed && { opacity: 0.85 },
      ]}>
      <Text style={[styles.text, { color: primary ? '#FFFFFF' : colors.accent }, disabled && { color: colors.muted }]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: sizes.buttonHeight,
    borderRadius: sizes.radius,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  primary: { backgroundColor: colors.accent },
  secondary: { backgroundColor: colors.card, borderWidth: 2, borderColor: colors.accent },
  disabled: { backgroundColor: '#E4D8C8', borderColor: '#E4D8C8' },
  text: { fontSize: sizes.button, fontWeight: '700' },
});
