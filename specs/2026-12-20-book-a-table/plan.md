# Plan — Phase 3: Book a table

1. Data model (class diagram)
   1.1 `Customer`, `Table`, `Booking`, `BookingStatus`, `OrderItem`, `PreOrder` in `src/models.ts`
   1.2 `isFree(table, date, time, bookings)` and `findFreeTable(...)` as in the sequence diagram
2. Mock data `src/data/tables.ts`
   2.1 7 tables (2, 4, 6 and 10 seats)
   2.2 Time slots 11:00–22:00 every 30 minutes, the next 7 days
   2.3 Busy evenings booked by phone: Friday 20:00–20:30, Saturday 19:00–20:30
3. App state `src/booking-context.tsx`
   3.1 Draft booking (date, time, guests, table)
   3.2 Guest name and phone, saved with AsyncStorage
4. Book a table screen `src/app/book.tsx`
   4.1 Date chips, time grid, guests stepper (1–10)
   4.2 Free table → green "available" box
   4.3 No free table → message + "Take <nearest time>" button
   4.4 Name and phone, then "Continue to pre-order"
