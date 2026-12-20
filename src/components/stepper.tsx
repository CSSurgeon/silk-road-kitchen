import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/theme';

type Props = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label: string; // for screen readers, for example "guests"
  size?: number;
};

// − value + buttons
export function Stepper({ value, onChange, min = 0, max = 20, label, size = 48 }: Props) {
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={'Fewer ' + label}
        disabled={value <= min}
        onPress={() => onChange(value - 1)}
        style={[styles.button, styles.minus, { width: size, height: size }, value <= min && { opacity: 0.4 }]}>
        <Ionicons name="remove" size={22} color={colors.text} />
      </Pressable>
      <Text style={styles.value}>{value}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={'More ' + label}
        disabled={value >= max}
        onPress={() => onChange(value + 1)}
        style={[styles.button, styles.plus, { width: size, height: size }, value >= max && { opacity: 0.4 }]}>
        <Ionicons name="add" size={22} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  button: { borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  minus: { backgroundColor: colors.background, borderWidth: 1, borderColor: colors.border },
  plus: { backgroundColor: colors.accent },
  value: { minWidth: 32, textAlign: 'center', fontSize: 20, fontWeight: '800', color: colors.text },
});
