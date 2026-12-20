import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, SectionList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DishImage } from '@/components/dish-image';
import { useBooking } from '@/booking-context';
import { CATEGORIES, MENU } from '@/data/menu';
import { total } from '@/models';
import { colors, formatUzs, sizes, titleFont } from '@/theme';

const sections = CATEGORIES.map((category) => ({
  title: category,
  data: MENU.filter((item) => item.category === category),
}));

export default function MenuScreen() {
  const { cart, addToCart, cartItems } = useBooking();
  const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        stickySectionHeadersEnabled={false}
        ListHeaderComponent={
          <View style={{ marginBottom: 4 }}>
            <Text style={styles.title}>Menu</Text>
            <Text style={styles.subtitle}>Uzbek home cooking — from the kazan and the tandir</Text>
          </View>
        }
        renderSectionHeader={({ section }) => <Text style={styles.section}>{section.title}</Text>}
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push({ pathname: '/dish/[id]', params: { id: item.id } })}
            style={({ pressed }) => [styles.row, pressed && { opacity: 0.85 }]}>
            <DishImage item={item} size={84} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.uz}>{item.uzName}</Text>
              <View style={styles.meta}>
                <Ionicons name="time-outline" size={15} color={colors.muted} />
                <Text style={styles.metaText}>{item.prepMinutes} min</Text>
              </View>
              <Text style={styles.price}>{formatUzs(item.priceUzs)}</Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={'Add ' + item.name + ' to pre-order'}
              onPress={() => addToCart(item.id)}
              style={styles.add}>
              {cart[item.id] ? (
                <Text style={styles.addCount}>{cart[item.id]}</Text>
              ) : (
                <Ionicons name="add" size={26} color="#FFFFFF" />
              )}
            </Pressable>
          </Pressable>
        )}
      />

      {count > 0 && (
        <Pressable accessibilityRole="button" onPress={() => router.push('/preorder')} style={styles.bar}>
          <View style={styles.barCount}>
            <Text style={styles.barCountText}>{count}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.barLabel}>Your pre-order</Text>
            <Text style={styles.barTotal}>{formatUzs(total({ items: cartItems }))}</Text>
          </View>
          <View style={styles.barButton}>
            <Text style={styles.barButtonText}>View</Text>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
          </View>
        </Pressable>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  list: { padding: 20, gap: 10, paddingBottom: 120 },
  title: { fontSize: 32, fontWeight: '700', color: colors.text, fontFamily: titleFont },
  subtitle: { fontSize: sizes.small, color: colors.muted, marginTop: 4 },
  section: { fontSize: 20, fontWeight: '800', color: colors.text, marginTop: 18, marginBottom: 2 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 10,
    backgroundColor: colors.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F1E6D6',
  },
  name: { fontSize: 17, fontWeight: '700', color: colors.text },
  uz: { fontSize: 13, color: colors.muted, fontStyle: 'italic' },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  metaText: { fontSize: 13, color: colors.muted },
  add: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addCount: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' },
  bar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    height: 68,
    borderRadius: 20,
    backgroundColor: colors.dark,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingLeft: 16,
    paddingRight: 10,
  },
  barCount: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  barCountText: { fontSize: 16, fontWeight: '800', color: colors.text },
  barLabel: { fontSize: 13, color: '#D6E0EC' },
  barTotal: { fontSize: 17, fontWeight: '800', color: '#FFFFFF' },
  barButton: {
    height: 48,
    paddingHorizontal: 16,
    borderRadius: 14,
    backgroundColor: colors.accent,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  barButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  price: { fontSize: 17, fontWeight: '800', color: colors.accent, marginTop: 4 },
});
