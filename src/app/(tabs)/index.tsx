import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BigButton } from '@/components/big-button';
import { colors, sizes, titleFont } from '@/theme';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View style={styles.logo}>
            <Text style={styles.logoStar}>✦</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.hello}>Assalomu alaykum!</Text>
            <Text style={styles.name}>Silk Road Kitchen</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={18} color={colors.accent} />
          <Text style={styles.info}>Tashkent · Open daily 11:00–23:00</Text>
        </View>

        <View style={styles.hero}>
          <Text style={styles.badge}>FRI & SAT EVENINGS</Text>
          <Text style={styles.heroTitle}>Plov ready{'\n'}when you arrive</Text>
          <Text style={styles.heroText}>
            Book a table and pre-order your dishes — the kazan starts on time.
          </Text>
          <View style={styles.heroCircle}>
            <Text style={styles.heroLabel}>Osh</Text>
          </View>
        </View>

        <View style={styles.buttons}>
          <BigButton title="Book a table" onPress={() => router.push('/book')} />
          <BigButton title="View menu" variant="secondary" onPress={() => router.push('/menu')} />
        </View>

        <View style={styles.tip}>
          <Ionicons name="time-outline" size={22} color={colors.dark} />
          <Text style={styles.tipText}>
            Plov takes an hour to cook. Pre-order at least 2 hours before your visit.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, gap: 16 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  logo: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoStar: { color: '#F6D58E', fontSize: 28 },
  hello: { fontSize: sizes.small, color: colors.muted },
  name: { fontSize: 26, fontWeight: '700', color: colors.text, fontFamily: titleFont },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  info: { fontSize: sizes.small, color: colors.muted },
  hero: {
    backgroundColor: colors.dark,
    borderRadius: 24,
    padding: 20,
    minHeight: 210,
    overflow: 'hidden',
    gap: 8,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.gold,
    color: colors.text,
    fontSize: 12,
    fontWeight: '800',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: 'hidden',
  },
  heroTitle: { color: '#FFFFFF', fontSize: 26, fontWeight: '700', fontFamily: titleFont, width: '62%' },
  heroText: { color: '#D6E0EC', fontSize: sizes.small, lineHeight: 20, width: '58%' },
  heroCircle: {
    position: 'absolute',
    right: -20,
    bottom: -20,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#2E5281',
    borderWidth: 5,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroLabel: { color: colors.gold, fontSize: 26, fontWeight: '800', fontFamily: titleFont },
  buttons: { gap: 12 },
  tip: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    backgroundColor: '#E6EDF5',
    borderRadius: sizes.radius,
    padding: 16,
  },
  tipText: { flex: 1, fontSize: sizes.small, color: colors.dark, lineHeight: 20 },
});
