import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { DishImage } from '@/components/dish-image';
import { Stepper } from '@/components/stepper';
import { phoneBookings, TABLES } from '@/data/tables';
import { useBooking } from '@/booking-context';
import { canPreOrder, cookingStartTime, findFreeTable, formatDate, PreOrder, subtotal, total } from '@/models';
import { colors, formatUzs, sizes } from '@/theme';

export default function PreOrderScreen() {
  const { draft, cartItems, setQuantity, confirmBooking, clearCart, setDraft, bookings } = useBooking();

  // The guest added dishes from the menu but has not chosen a table yet
  if (!draft) {
    return (
      <View style={styles.empty}>
        <Ionicons name="calendar-outline" size={48} color={colors.accent} />
        <Text style={styles.emptyTitle}>Choose a table first</Text>
        <Text style={styles.emptyText}>
          {cartItems.length > 0
            ? 'Your dishes are saved. Pick a date and time, then come back to confirm.'
            : 'Book a table, then add the dishes you want ready when you arrive.'}
        </Text>
        <View style={{ alignSelf: 'stretch' }}>
          <BigButton title="Book a table" onPress={() => router.replace('/book')} />
        </View>
      </View>
    );
  }

  const tooLate = !canPreOrder(draft.date, draft.time);
  const preOrder: PreOrder = { items: cartItems };
  const hasDishes = cartItems.length > 0 && !tooLate;

  function onConfirm() {
    if (!draft) return;
    // Check again that the table is still free
    const taken = [...phoneBookings(draft.date), ...bookings];
    const table = findFreeTable(TABLES, draft.date, draft.time, draft.guests, taken);
    if (!table) {
      router.replace('/book');
      return;
    }
    const booking = confirmBooking({ ...draft, table }, hasDishes ? cartItems : []);
    clearCart();
    setDraft(null);
    router.dismissAll();
    router.push({ pathname: '/confirmed', params: { id: booking.id } });
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.step}>Step 2 of 2 · ready when you arrive</Text>

        <View style={styles.summary}>
          <Ionicons name="calendar-outline" size={20} color={colors.accent} />
          <Text style={styles.summaryText}>
            {formatDate(draft.date)} · {draft.time} · {draft.guests} {draft.guests === 1 ? 'guest' : 'guests'} · Table{' '}
            {draft.table.number}
          </Text>
        </View>

        {tooLate && (
          <View style={[styles.note, { backgroundColor: colors.warningLight }]}>
            <Ionicons name="alert-circle-outline" size={24} color={colors.warning} />
            <Text style={[styles.noteText, { color: colors.warning }]}>
              Pre-orders close 2 hours before the booking. You can still book the table and order at the restaurant.
            </Text>
          </View>
        )}

        {!tooLate &&
          cartItems.map((item) => (
            <View key={item.menuItem.id} style={styles.row}>
              <DishImage item={item.menuItem} size={64} radius={14} />
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.menuItem.name}</Text>
                <Text style={styles.meta}>{formatUzs(subtotal(item))}</Text>
              </View>
              <Stepper
                value={item.quantity}
                onChange={(q) => setQuantity(item.menuItem.id, q)}
                min={0}
                max={20}
                label={item.menuItem.name}
                size={42}
              />
            </View>
          ))}

        {!tooLate && (
          <Pressable accessibilityRole="button" onPress={() => router.push('/menu')} style={styles.addMore}>
            <Ionicons name="add" size={22} color={colors.accent} />
            <Text style={styles.addMoreText}>
              {cartItems.length === 0 ? 'Add dishes from the menu' : 'Add more dishes'}
            </Text>
          </Pressable>
        )}

        {hasDishes && (
          <>
            <View style={[styles.note, { backgroundColor: '#E6EDF5' }]}>
              <Ionicons name="flame-outline" size={24} color={colors.dark} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.noteTitle, { color: colors.dark }]}>
                  Kitchen starts at {cookingStartTime(preOrder, draft.time)}
                </Text>
                <Text style={[styles.noteText, { color: '#34506F' }]}>
                  Your food will be hot at {draft.time}. You pay at the restaurant.
                </Text>
              </View>
            </View>

            <View style={styles.totalBox}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{formatUzs(total(preOrder))}</Text>
            </View>
          </>
        )}
      </ScrollView>

      <View style={styles.bottom}>
        <BigButton
          title={hasDishes ? 'Confirm booking · ' + formatUzs(total(preOrder)) : 'Confirm booking without pre-order'}
          onPress={onConfirm}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, gap: 12, paddingBottom: 40 },
  step: { fontSize: sizes.small, color: colors.muted },
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    borderRadius: 16,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  summaryText: { flex: 1, fontSize: 15, fontWeight: '600', color: colors.text },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 10,
    borderRadius: 18,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: '#F1E6D6',
  },
  name: { fontSize: 16, fontWeight: '700', color: colors.text },
  meta: { fontSize: sizes.small, color: colors.muted, marginTop: 2 },
  addMore: {
    height: 56,
    borderRadius: 16,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#D9C7AF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  addMoreText: { fontSize: 16, fontWeight: '700', color: colors.accent },
  note: { flexDirection: 'row', gap: 12, padding: 16, borderRadius: sizes.radius, alignItems: 'center' },
  noteTitle: { fontSize: 16, fontWeight: '800' },
  noteText: { flex: 1, fontSize: sizes.small, lineHeight: 20 },
  totalBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: sizes.radius,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: '#F1E6D6',
  },
  totalLabel: { fontSize: 18, fontWeight: '800', color: colors.text },
  totalValue: { fontSize: 22, fontWeight: '800', color: colors.accent },
  bottom: { padding: 20, paddingTop: 12, paddingBottom: 28, backgroundColor: colors.background },
  empty: { flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center', gap: 12 },
  emptyTitle: { fontSize: 22, fontWeight: '800', color: colors.text },
  emptyText: { fontSize: sizes.body, color: colors.muted, textAlign: 'center', lineHeight: 24, marginBottom: 8 },
});
