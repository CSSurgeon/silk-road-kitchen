import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BigButton } from '@/components/big-button';
import { useBooking } from '@/booking-context';
import { Booking, BookingStatus, cookingStartTime, formatDate, toDate, total } from '@/models';
import { colors, formatUzs, sizes, titleFont } from '@/theme';

const STATUS_STYLE: Record<BookingStatus, { label: string; bg: string; fg: string; icon: 'checkmark' | 'time-outline' | 'close' }> = {
  confirmed: { label: 'Confirmed', bg: colors.successLight, fg: colors.success, icon: 'checkmark' },
  requested: { label: 'Requested', bg: colors.warningLight, fg: colors.warning, icon: 'time-outline' },
  cancelled: { label: 'Cancelled', bg: '#EFE8E0', fg: colors.muted, icon: 'close' },
};

export default function BookingsScreen() {
  const { bookings, cancelBooking } = useBooking();
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');

  const now = Date.now();
  const isUpcoming = (b: Booking) => b.status !== 'cancelled' && toDate(b.date, b.time).getTime() >= now;
  const byTime = (a: Booking, b: Booking) => toDate(a.date, a.time).getTime() - toDate(b.date, b.time).getTime();

  const upcoming = bookings.filter(isUpcoming).sort(byTime);
  const past = bookings.filter((b) => !isUpcoming(b)).sort((a, b) => byTime(b, a));
  const list = tab === 'upcoming' ? upcoming : past;

  function askCancel(booking: Booking) {
    const question = 'Cancel your booking for ' + formatDate(booking.date) + ' at ' + booking.time + '?';
    if (Platform.OS === 'web') {
      if (window.confirm(question)) cancelBooking(booking.id);
      return;
    }
    Alert.alert('Cancel booking', question, [
      { text: 'Keep it', style: 'cancel' },
      { text: 'Cancel booking', style: 'destructive', onPress: () => cancelBooking(booking.id) },
    ]);
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>My bookings</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="New booking"
            onPress={() => router.push('/book')}
            style={styles.newButton}>
            <Ionicons name="add" size={26} color="#FFFFFF" />
          </Pressable>
        </View>

        <View style={styles.segment}>
          {(['upcoming', 'past'] as const).map((t) => (
            <Pressable
              key={t}
              accessibilityRole="button"
              accessibilityState={{ selected: tab === t }}
              onPress={() => setTab(t)}
              style={[styles.segmentButton, tab === t && styles.segmentActive]}>
              <Text style={[styles.segmentText, tab === t && { color: colors.text, fontWeight: '800' }]}>
                {t === 'upcoming' ? 'Upcoming · ' + upcoming.length : 'Past & cancelled'}
              </Text>
            </Pressable>
          ))}
        </View>

        {list.length === 0 && (
          <View style={styles.empty}>
            <Ionicons name="calendar-outline" size={44} color={colors.accent} />
            <Text style={styles.emptyText}>
              {tab === 'upcoming' ? 'You have no upcoming bookings.' : 'Nothing here yet.'}
            </Text>
            {tab === 'upcoming' && (
              <View style={{ alignSelf: 'stretch' }}>
                <BigButton title="Book a table" onPress={() => router.push('/book')} />
              </View>
            )}
          </View>
        )}

        {list.map((b) => {
          const status = STATUS_STYLE[b.status];
          return (
            <View key={b.id} style={[styles.card, b.status === 'cancelled' && { opacity: 0.7 }]}>
              <View style={styles.cardTop}>
                <View style={[styles.pill, { backgroundColor: status.bg }]}>
                  <Ionicons name={status.icon} size={14} color={status.fg} />
                  <Text style={[styles.pillText, { color: status.fg }]}>{status.label}</Text>
                </View>
                <Text style={styles.number}>{b.id}</Text>
              </View>
              <Text style={styles.when}>
                {formatDate(b.date)} · {b.time}
              </Text>
              <Text style={styles.meta}>
                {b.guests} {b.guests === 1 ? 'guest' : 'guests'} · Table {b.table.number} · {b.table.area}
              </Text>

              {b.preOrder ? (
                <View style={styles.order}>
                  <Text style={styles.orderTitle}>Pre-order · {formatUzs(total(b.preOrder))}</Text>
                  <Text style={styles.orderText}>
                    {b.preOrder.items.map((i) => i.menuItem.name + ' × ' + i.quantity).join(', ')}
                  </Text>
                  {b.status !== 'cancelled' && (
                    <Text style={styles.kitchen}>Kitchen starts at {cookingStartTime(b.preOrder, b.time)}</Text>
                  )}
                </View>
              ) : (
                <Text style={styles.meta}>No pre-order</Text>
              )}

              {tab === 'upcoming' && (
                <Pressable accessibilityRole="button" onPress={() => askCancel(b)} style={styles.cancel}>
                  <Text style={styles.cancelText}>Cancel booking</Text>
                </Pressable>
              )}
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, gap: 14, paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 32, fontWeight: '700', color: colors.text, fontFamily: titleFont },
  newButton: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segment: { flexDirection: 'row', backgroundColor: '#EFE4D4', borderRadius: 16, padding: 4, gap: 4 },
  segmentButton: { flex: 1, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  segmentActive: { backgroundColor: colors.card },
  segmentText: { fontSize: 15, fontWeight: '600', color: colors.muted },
  empty: { alignItems: 'center', gap: 12, paddingVertical: 32 },
  emptyText: { fontSize: sizes.body, color: colors.muted },
  card: { backgroundColor: colors.card, borderRadius: 22, borderWidth: 1, borderColor: '#F1E6D6', padding: 16, gap: 6 },
  cardTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 30, paddingHorizontal: 12, borderRadius: 999 },
  pillText: { fontSize: 13, fontWeight: '800' },
  number: { fontSize: 13, fontWeight: '700', color: colors.muted, letterSpacing: 1 },
  when: { fontSize: 22, fontWeight: '700', color: colors.text, fontFamily: titleFont, marginTop: 6 },
  meta: { fontSize: sizes.small, color: colors.muted },
  order: { backgroundColor: colors.background, borderRadius: 14, padding: 12, gap: 2, marginTop: 6 },
  orderTitle: { fontSize: 15, fontWeight: '800', color: colors.text },
  orderText: { fontSize: sizes.small, color: '#5A4637', lineHeight: 20 },
  kitchen: { fontSize: sizes.small, fontWeight: '700', color: colors.dark },
  cancel: {
    height: 52,
    borderRadius: 14,
    backgroundColor: colors.dangerLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  cancelText: { fontSize: 16, fontWeight: '700', color: colors.danger },
});
