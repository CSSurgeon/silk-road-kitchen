import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

import { findMenuItem } from '@/data/menu';
import { Booking, Customer, makeConfirmationNumber, OrderItem, Table } from '@/models';

// What the guest has chosen on "Book a table" but not confirmed yet
export type Draft = { date: string; time: string; guests: number; table: Table };

type BookingState = {
  draft: Draft | null;
  setDraft: (draft: Draft | null) => void;
  customer: Customer;
  setCustomer: (customer: Customer) => void;
  bookings: Booking[];
  confirmBooking: (draft: Draft, items: OrderItem[], who?: Customer) => Booking;
  cancelBooking: (id: string) => void;
  // pre-order being built: menu item id -> quantity
  cart: Record<string, number>;
  setQuantity: (menuItemId: string, quantity: number) => void;
  addToCart: (menuItemId: string, quantity?: number) => void;
  clearCart: () => void;
  cartItems: OrderItem[];
};

const BookingContext = createContext<BookingState | null>(null);

const BOOKINGS_KEY = 'srk.bookings';
const CUSTOMER_KEY = 'srk.customer';

export function BookingProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<Draft | null>(null);
  const [customer, setCustomerState] = useState<Customer>({ name: '', phone: '' });
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [cart, setCart] = useState<Record<string, number>>({});

  // Load saved bookings and the guest's name and phone when the app starts
  useEffect(() => {
    AsyncStorage.getItem(BOOKINGS_KEY).then((value) => {
      if (value) setBookings(JSON.parse(value));
    });
    AsyncStorage.getItem(CUSTOMER_KEY).then((value) => {
      if (value) setCustomerState(JSON.parse(value));
    });
  }, []);

  function saveBookings(next: Booking[]) {
    setBookings(next);
    AsyncStorage.setItem(BOOKINGS_KEY, JSON.stringify(next));
  }

  function setCustomer(next: Customer) {
    setCustomerState(next);
    AsyncStorage.setItem(CUSTOMER_KEY, JSON.stringify(next));
  }

  // Sequence diagram: BookingService creates the Booking and its PreOrder,
  // confirms it, and returns the confirmation number
  function confirmBooking(d: Draft, items: OrderItem[], who: Customer = customer): Booking {
    const booking: Booking = {
      id: makeConfirmationNumber(),
      customer: who,
      table: d.table,
      date: d.date,
      time: d.time,
      guests: d.guests,
      status: 'requested',
      preOrder: items.length > 0 ? { items } : undefined,
    };
    booking.status = 'confirmed';
    saveBookings([booking, ...bookings]);
    return booking;
  }

  function cancelBooking(id: string) {
    saveBookings(bookings.map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b)));
  }

  function setQuantity(menuItemId: string, quantity: number) {
    const next = { ...cart };
    if (quantity <= 0) {
      delete next[menuItemId];
    } else {
      next[menuItemId] = Math.min(quantity, 20);
    }
    setCart(next);
  }

  function addToCart(menuItemId: string, quantity = 1) {
    setQuantity(menuItemId, (cart[menuItemId] ?? 0) + quantity);
  }

  function clearCart() {
    setCart({});
  }

  const cartItems: OrderItem[] = [];
  for (const id of Object.keys(cart)) {
    const menuItem = findMenuItem(id);
    if (menuItem) cartItems.push({ menuItem, quantity: cart[id] });
  }

  return (
    <BookingContext.Provider
      value={{
        draft,
        setDraft,
        customer,
        setCustomer,
        bookings,
        confirmBooking,
        cancelBooking,
        cart,
        setQuantity,
        addToCart,
        clearCart,
        cartItems,
      }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking(): BookingState {
  const state = useContext(BookingContext);
  if (!state) throw new Error('useBooking must be used inside BookingProvider');
  return state;
}
