# Plan — Phase 5: My Bookings

1. My Bookings tab `src/app/(tabs)/bookings.tsx`
   1.1 Read bookings saved with AsyncStorage (from `booking-context.tsx`)
   1.2 Two tabs: "Upcoming" and "Past & cancelled"
   1.3 Card: status, confirmation number, date and time, guests, table, pre-order and kitchen start
2. Cancel a booking
   2.1 "Cancel booking" button with a confirmation dialog
   2.2 `Booking.status` becomes `cancelled`; the card moves to "Past & cancelled"
3. Empty state with a "Book a table" button, and a "+" button for a new booking
