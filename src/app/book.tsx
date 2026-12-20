import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { Stepper } from '@/components/stepper';
import { nextDays, phoneBookings, TABLES, TIME_SLOTS } from '@/data/tables';
import { useBooking } from '@/booking-context';
import { findFreeTable, timeToMinutes, toDate, weekdayShort } from '@/models';
import { colors, sizes } from '@/theme';

export default function BookScreen() {
  const { bookings, customer, setCustomer, setDraft, confirmBooking } = useBooking();
  const days = nextDays(7);

  const [date, setDate] = useState(days[0]);
  const [time, setTime] = useState<string | null>(null);
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState(customer.name);
  const [phone, setPhone] = useState(customer.phone);

  // All bookings that hold a table: other guests' (by phone) and ours
  const taken = [...phoneBookings(date), ...bookings];

  function isPast(slot: string): boolean {
    return toDate(date, slot).getTime() < Date.now() + 30 * 60 * 1000;
  }

  function freeTableAt(slot: string) {
    return findFreeTable(TABLES, date, slot, guests, taken);
  }

  // Sequence diagram: App -> BookingService.findFreeTable -> Table.isFree
  const table = time ? freeTableAt(time) : null;

  // No free table: suggest the nearest time that has one
  let suggestion: string | null = null;
  if (time && !table) {
    const candidates = TIME_SLOTS.filter((slot) => !isPast(slot) && freeTableAt(slot));
    candidates.sort(
      (a, b) => Math.abs(timeToMinutes(a) - timeToMinutes(time)) - Math.abs(timeToMinutes(b) - timeToMinutes(time))
    );
    suggestion = candidates[0] ?? null;
  }

  const contactOk = name.trim().length >= 2 && phone.replace(/\D/g, '').length >= 9;

  function onContinue() {
    if (!time || !table) return;
    setCustomer({ name: name.trim(), phone: phone.trim() });
    setDraft({ date, time, guests, table });
    router.push('/preorder');
  }

  function onBookWithoutPreOrder() {
    if (!time || !table) return;
    const who = { name: name.trim(), phone: phone.trim() };
    setCustomer(who);
    const booking = confirmBooking({ date, time, guests, table }, [], who);
    setDraft(null);
    router.dismissAll();
    router.push({ pathname: '/confirmed', params: { id: booking.id } });
  }

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.step}>Step 1 of 2 · then pre-order your dishes</Text>

      <Text style={styles.label}>Date</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.days}>
        {days.map((d) => {
          const selected = d === date;
          return (
            <Pressable
              key={d}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => {
                setDate(d);
              }}
              style={[styles.day, selected && styles.daySelected]}>
              <Text style={[styles.dayWeek, selected && { color: '#FFFFFF' }]}>{weekdayShort(d)}</Text>
              <Text style={[styles.dayNum, selected && { color: '#FFFFFF' }]}>{Number(d.slice(8))}</Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <Text style={styles.label}>Time</Text>
      <View style={styles.grid}>
        {TIME_SLOTS.map((slot) => {
          const past = isPast(slot);
          const full = !past && !freeTableAt(slot);
          const selected = slot === time;
          return (
            <Pressable
              key={slot}
              accessibilityRole="button"
              accessibilityState={{ selected, disabled: past }}
              disabled={past}
              onPress={() => setTime(slot)}
              style={[
                styles.slot,
                full && styles.slotFull,
                selected && (full ? styles.slotFullSelected : styles.slotSelected),
                past && { opacity: 0.35 },
              ]}>
              <Text
                style={[
                  styles.slotText,
                  full && styles.slotTextFull,
                  selected && !full && { color: '#FFFFFF' },
                ]}>
                {slot}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <View style={styles.legend}>
        <Text style={styles.legendText}>Crossed out = no free table</Text>
      </View>

      <View style={styles.card}>
        <Ionicons name="people-outline" size={24} color={colors.accent} />
        <Text style={[styles.label, { flex: 1, marginTop: 0 }]}>Guests</Text>
        <Stepper value={guests} onChange={setGuests} min={1} max={10} label="guests" />
      </View>

      {time && table && (
        <View style={[styles.result, { backgroundColor: colors.successLight }]}>
          <Ionicons name="checkmark-circle" size={30} color={colors.success} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.resultTitle, { color: colors.success }]}>{time} is available</Text>
            <Text style={[styles.resultText, { color: colors.success }]}>
              Table {table.number} · {table.area}, {table.seats} seats
            </Text>
          </View>
        </View>
      )}

      {time && !table && (
        <View style={[styles.result, { backgroundColor: colors.warningLight }]}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.resultTitle, { color: colors.warning }]}>No free table at {time}</Text>
            <Text style={[styles.resultText, { color: colors.warning }]}>
              {suggestion ? 'The nearest free time is ' + suggestion : 'Please choose another day'}
            </Text>
          </View>
          {suggestion && (
            <Pressable accessibilityRole="button" onPress={() => setTime(suggestion)} style={styles.suggest}>
              <Text style={styles.suggestText}>Take {suggestion}</Text>
            </Pressable>
          )}
        </View>
      )}

      <Text style={styles.label}>Your name</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="For example, Dilnoza"
        placeholderTextColor="#A08C7B"
        style={styles.input}
        accessibilityLabel="Your name"
      />
      <Text style={styles.label}>Phone number</Text>
      <TextInput
        value={phone}
        onChangeText={setPhone}
        placeholder="+998 90 123 45 67"
        placeholderTextColor="#A08C7B"
        keyboardType="phone-pad"
        style={styles.input}
        accessibilityLabel="Phone number"
      />

      <View style={{ marginTop: 8 }}>
        <BigButton title="Continue to pre-order" onPress={onContinue} disabled={!time || !table || !contactOk} />
      </View>
      {time && table && contactOk && (
        <Pressable accessibilityRole="button" onPress={onBookWithoutPreOrder} style={styles.plain}>
          <Text style={styles.plainText}>Book without pre-order</Text>
        </Pressable>
      )}
      {!time && <Text style={styles.hint}>Choose a time to continue</Text>}
      {time && table && !contactOk && <Text style={styles.hint}>Enter your name and phone number</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, gap: 12, paddingBottom: 48 },
  step: { fontSize: sizes.small, color: colors.muted },
  label: { fontSize: 17, fontWeight: '800', color: colors.text, marginTop: 8 },
  days: { gap: 8 },
  day: {
    width: 64,
    height: 76,
    borderRadius: 16,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  daySelected: { backgroundColor: colors.accent, borderColor: colors.accent },
  dayWeek: { fontSize: 13, fontWeight: '600', color: colors.muted },
  dayNum: { fontSize: 22, fontWeight: '800', color: colors.text },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  slot: {
    width: '31.5%',
    height: 52,
    borderRadius: 14,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slotSelected: { backgroundColor: colors.dark, borderColor: colors.dark },
  slotFull: { backgroundColor: '#EFE8E0', borderStyle: 'dashed', borderColor: '#B9A894' },
  slotFullSelected: { borderWidth: 2, borderColor: '#B9741A', backgroundColor: colors.warningLight },
  slotText: { fontSize: 17, fontWeight: '700', color: colors.text },
  slotTextFull: { color: '#8A7867', textDecorationLine: 'line-through' },
  legend: { flexDirection: 'row' },
  legendText: { fontSize: 13, color: colors.muted },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    paddingLeft: 16,
    borderRadius: sizes.radius,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    marginTop: 8,
  },
  result: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: sizes.radius },
  resultTitle: { fontSize: 17, fontWeight: '800' },
  resultText: { fontSize: sizes.small, marginTop: 2 },
  suggest: {
    height: 48,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: colors.warning,
    alignItems: 'center',
    justifyContent: 'center',
  },
  suggestText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  input: {
    height: 56,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    paddingHorizontal: 16,
    fontSize: 17,
    color: colors.text,
  },
  plain: { height: 52, alignItems: 'center', justifyContent: 'center' },
  plainText: { fontSize: 16, fontWeight: '700', color: colors.muted, textDecorationLine: 'underline' },
  hint: { fontSize: sizes.small, color: colors.muted, textAlign: 'center' },
});
