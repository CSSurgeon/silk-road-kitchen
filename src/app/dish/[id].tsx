import { Ionicons } from '@expo/vector-icons';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { DishImage } from '@/components/dish-image';
import { Stepper } from '@/components/stepper';
import { useBooking } from '@/booking-context';
import { findMenuItem } from '@/data/menu';
import { colors, formatUzs, sizes, titleFont } from '@/theme';

export default function DishScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = findMenuItem(id);
  const { addToCart } = useBooking();
  const [quantity, setQuantity] = useState(1);

  if (!item) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Dish not found</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: item.category }} />
      <ScrollView contentContainerStyle={styles.content}>
        <DishImage item={item} size={240} radius={24} wide />

        <View style={styles.titleRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.uz}>{item.uzName}</Text>
          </View>
          <Text style={styles.price}>{formatUzs(item.priceUzs)}</Text>
        </View>

        <View style={styles.chips}>
          <View style={styles.chip}>
            <Ionicons name="time-outline" size={16} color={colors.accent} />
            <Text style={styles.chipText}>{item.prepMinutes} min to cook</Text>
          </View>
          <View style={styles.chip}>
            <Ionicons name="restaurant-outline" size={16} color={colors.accent} />
            <Text style={styles.chipText}>{item.category}</Text>
          </View>
        </View>

        <Text style={styles.text}>{item.description}</Text>

      </ScrollView>

      <View style={styles.bottom}>
        <Stepper value={quantity} onChange={setQuantity} min={1} max={20} label="portions" />
        <View style={{ flex: 1 }}>
          <BigButton
            title={'Add · ' + formatUzs(item.priceUzs * quantity)}
            onPress={() => {
              addToCart(item.id, quantity);
              if (router.canGoBack()) router.back();
              else router.replace('/menu');
            }}
          />
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: { padding: 20, gap: 16, paddingBottom: 40 },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  name: { fontSize: 28, fontWeight: '700', color: colors.text, fontFamily: titleFont },
  uz: { fontSize: sizes.small, color: colors.muted, fontStyle: 'italic', marginTop: 2 },
  price: { fontSize: 20, fontWeight: '800', color: colors.accent, marginTop: 6 },
  chips: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    height: 36,
    borderRadius: 12,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipText: { fontSize: sizes.small, fontWeight: '600', color: colors.text },
  bottom: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    paddingBottom: 28,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderColor: '#F1E6D6',
  },
  text: { fontSize: sizes.body, lineHeight: 24, color: '#5A4637' },
});
