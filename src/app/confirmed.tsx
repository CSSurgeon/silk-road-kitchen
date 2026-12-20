import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BigButton } from '@/components/big-button';
import { useBooking } from '@/booking-context';
import { cookingStartTime, formatDate, subtotal, total } from '@/models';
import { colors, formatUzs, sizes, titleFont } from '@/theme';

export default function ConfirmedScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { bookings } = useBooking();
  const booking = bookings.find((b) => b.id === id);

  if (!booking) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.subtitle}>Booking not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.check}>
          <Ionicons name="checkmark" size={46} color="#FFFFFF" />
        </View>
        <Text style={styles.title}>Your table is booked!</Text>
        <Text style={styles.subtitle}>Show this number at the door. Xush kelibsiz!</Text>

        <View style={styles.card}>
          <Text style={styles.small}>CONFIRMATION NUMBER</Text>
          <Text style={styles.number}>{booking.id}</Text>
          <View style={styles.dashed} />

          <View style={styles.grid}>
            <Info label="Date" value={formatDate(booking.date)} />
            <Info label="Time" value={booking.time} />
            <Info label="Guests" value={String(booking.guests)} />
            <Info label="Table" value={booking.table.number + ' · ' + booking.table.area} />
          </View>

          {booking.preOrder && (
            <View style={styles.order}>
              {booking.preOrder.items.map((item) => (
                <View key={item.menuItem.id} style={styles.orderRow}>
                  <Text style={styles.orderText}>
                    {item.menuItem.name} × {item.quantity}
                  </Text>
                  <Text style={styles.orderText}>{formatUzs(subtotal(item))}</Text>
                </View>
              ))}
              <View style={[styles.orderRow, styles.orderTotal]}>
                <Text style={styles.totalText}>Total</Text>
                <Text style={[styles.totalText, { color: colors.accent }]}>{formatUzs(total(booking.preOrder))}</Text>
              </View>
            </View>
          )}
        </View>

        {booking.preOrder && (
          <View style={styles.kitchen}>
            <Ionicons name="flame-outline" size={22} color="#F6D58E" />
            <Text style={styles.kitchenText}>
              The kitchen starts at {cookingStartTime(booking.preOrder, booking.time)} — your food will be hot at{' '}
              {booking.time}.
            </Text>
          </View>
        )}

        <View style={styles.buttons}>
          <BigButton title="View my bookings" onPress={() => router.replace('/bookings')} />
          <Pressable accessibilityRole="button" onPress={() => router.replace('/')} style={styles.homeButton}>
            <Text style={styles.homeText}>Back to home</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ width: '50%', marginBottom: 12 }}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.dark },
  content: { padding: 20, paddingTop: 36, alignItems: 'stretch', gap: 8 },
  check: {
    alignSelf: 'center',
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.accent,
    borderWidth: 4,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '700',
    fontFamily: titleFont,
    marginTop: 12,
  },
  subtitle: { textAlign: 'center', color: '#D6E0EC', fontSize: sizes.small },
  card: { backgroundColor: colors.card, borderRadius: 24, padding: 20, marginTop: 16 },
  small: { textAlign: 'center', fontSize: 12, fontWeight: '700', letterSpacing: 1, color: colors.muted },
  number: { textAlign: 'center', fontSize: 32, fontWeight: '800', letterSpacing: 2, color: colors.dark },
  dashed: { borderTopWidth: 2, borderStyle: 'dashed', borderColor: colors.border, marginVertical: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  infoLabel: { fontSize: 13, color: colors.muted },
  infoValue: { fontSize: 17, fontWeight: '800', color: colors.text, marginTop: 2 },
  order: { backgroundColor: colors.background, borderRadius: 14, padding: 12, gap: 6 },
  orderRow: { flexDirection: 'row', justifyContent: 'space-between' },
  orderText: { fontSize: 15, color: colors.text },
  orderTotal: { borderTopWidth: 1, borderColor: colors.border, paddingTop: 8, marginTop: 2 },
  totalText: { fontSize: 16, fontWeight: '800', color: colors.text },
  kitchen: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 12 },
  kitchenText: { flex: 1, color: '#F6D58E', fontSize: sizes.small, lineHeight: 20 },
  buttons: { gap: 10, marginTop: 20 },
  homeButton: {
    height: 56,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: '#6F8BAE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  homeText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700' },
});
