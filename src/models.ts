// Types and rules follow the class diagram in docs/uml/class-diagram.png
// and the sequence diagram in docs/uml/sequence-diagram.png.

export type MenuItem = {
  id: string;
  name: string;
  uzName: string; // name in Uzbek
  category: string;
  priceUzs: number;
  prepMinutes: number;
  description: string;
  tint: string; // colour of the photo placeholder
};

export type Customer = { name: string; phone: string };

export type Table = { number: number; seats: number; area: string };

export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

export type OrderItem = { menuItem: MenuItem; quantity: number };

// A pre-order has one or more order items and lives only inside its booking
export type PreOrder = { items: OrderItem[] };

export type Booking = {
  id: string; // confirmation number, for example "SRK-2418"
  customer: Customer;
  table: Table;
  date: string; // "2026-12-25"
  time: string; // "19:00"
  guests: number;
  status: BookingStatus;
  preOrder?: PreOrder;
};

// ---------- OrderItem and PreOrder ----------

export function subtotal(item: OrderItem): number {
  return item.menuItem.priceUzs * item.quantity;
}

export function total(preOrder: PreOrder): number {
  return preOrder.items.reduce((sum, item) => sum + subtotal(item), 0);
}

// The kitchen starts so that the slowest dish is ready at the booking time
export function cookingStartTime(preOrder: PreOrder, bookingTime: string): string {
  const longest = Math.max(...preOrder.items.map((item) => item.menuItem.prepMinutes));
  return minutesToTime(timeToMinutes(bookingTime) - longest);
}

// Malika needs pre-orders at least 2 hours before the booking
export const PREORDER_HOURS_BEFORE = 2;

export function canPreOrder(date: string, time: string, now: Date = new Date()): boolean {
  const start = toDate(date, time);
  return start.getTime() - now.getTime() >= PREORDER_HOURS_BEFORE * 60 * 60 * 1000;
}

// ---------- Table and Booking ----------

// A table is free if no other confirmed booking holds it at the same date and time
export function isFree(table: Table, date: string, time: string, bookings: Booking[]): boolean {
  return !bookings.some(
    (b) => b.status !== 'cancelled' && b.table.number === table.number && b.date === date && b.time === time
  );
}

// The smallest free table with enough seats, or null if there is none
export function findFreeTable(
  tables: Table[],
  date: string,
  time: string,
  guests: number,
  bookings: Booking[]
): Table | null {
  const bigEnough = tables.filter((t) => t.seats >= guests).sort((a, b) => a.seats - b.seats);
  for (const table of bigEnough) {
    if (isFree(table, date, time, bookings)) {
      return table;
    }
  }
  return null;
}

export function makeConfirmationNumber(): string {
  return 'SRK-' + Math.floor(1000 + Math.random() * 9000);
}

// ---------- Dates and times ----------

export function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

export function minutesToTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
}

export function toDate(date: string, time: string): Date {
  const [y, mo, d] = date.split('-').map(Number);
  const [h, mi] = time.split(':').map(Number);
  return new Date(y, mo - 1, d, h, mi);
}

export function toIsoDate(d: Date): string {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// "2026-12-25" -> "Fri, 25 Dec"
export function formatDate(date: string): string {
  const d = toDate(date, '00:00');
  return WEEKDAYS[d.getDay()] + ', ' + d.getDate() + ' ' + MONTHS[d.getMonth()];
}

export function weekdayShort(date: string): string {
  return WEEKDAYS[toDate(date, '00:00').getDay()];
}
