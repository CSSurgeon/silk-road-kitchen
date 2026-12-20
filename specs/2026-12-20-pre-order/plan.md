# Plan — Phase 4: Pre-order

1. Model rules in `src/models.ts`
   1.1 `subtotal()`, `total()`, `cookingStartTime()`
   1.2 `canPreOrder()`: at least 2 hours before the booking
2. App state
   2.1 Pre-order cart (menu item → quantity) in `booking-context.tsx`
   2.2 `confirmBooking()`: creates the Booking and its PreOrder, sets status to confirmed, saves with AsyncStorage
3. Adding dishes
   3.1 "+" button on every Menu row, and a bar "Your pre-order · total · View"
   3.2 Quantity stepper and "Add" button on Dish details
4. Pre-order screen `src/app/preorder.tsx`
   4.1 Booking summary (date, time, guests, table)
   4.2 Dishes with + / − and subtotal; "Add dishes from the menu"
   4.3 Kitchen start time and total in UZS
   4.4 Less than 2 hours before → message, booking without pre-order
   4.5 "Confirm booking" → Booking confirmed screen
5. Booking confirmed screen `src/app/confirmed.tsx` with the confirmation number
6. "Book without pre-order" on Book a table
