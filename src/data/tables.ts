import { Booking, Table, minutesToTime, toDate, toIsoDate } from '@/models';

// Mock data: the tables of Silk Road Kitchen
export const TABLES: Table[] = [
  { number: 1, seats: 2, area: 'Window' },
  { number: 2, seats: 2, area: 'Window' },
  { number: 3, seats: 4, area: 'Hall' },
  { number: 4, seats: 4, area: 'Hall' },
  { number: 5, seats: 6, area: 'Hall' },
  { number: 6, seats: 6, area: 'Terrace' },
  { number: 7, seats: 10, area: 'Tapchan' },
];

// Opening hours 11:00–23:00, the last booking at 22:00, every 30 minutes
export const TIME_SLOTS: string[] = [];
for (let m = 11 * 60; m <= 22 * 60; m += 30) {
  TIME_SLOTS.push(minutesToTime(m));
}

// The next 7 days, starting today
export function nextDays(count = 7): string[] {
  const days: string[] = [];
  const today = new Date();
  for (let i = 0; i < count; i++) {
    days.push(toIsoDate(new Date(today.getFullYear(), today.getMonth(), today.getDate() + i)));
  }
  return days;
}

// Busy evenings: other guests (booked by phone) already hold these tables.
// Friday 20:00–20:30 and Saturday 19:00–20:30 are fully booked.
export function phoneBookings(date: string): Booking[] {
  const weekday = toDate(date, '00:00').getDay();
  let fullTimes: string[] = [];
  if (weekday === 5) fullTimes = ['20:00', '20:30'];
  if (weekday === 6) fullTimes = ['19:00', '19:30', '20:00', '20:30'];

  const result: Booking[] = [];
  for (const time of fullTimes) {
    for (const table of TABLES) {
      result.push({
        id: 'PHONE',
        customer: { name: 'Phone booking', phone: '' },
        table,
        date,
        time,
        guests: table.seats,
        status: 'confirmed',
      });
    }
  }
  return result;
}
