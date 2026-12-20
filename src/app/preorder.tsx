import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/theme';

// Placeholder: this screen is built in a later phase of specs/roadmap.md
export default function Placeholder() {
  return (
    <View style={styles.box}>
      <Text style={styles.text}>Coming soon</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  text: { fontSize: 18, color: colors.muted },
});
