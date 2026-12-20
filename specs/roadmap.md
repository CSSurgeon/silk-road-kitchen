# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own.

## Phase 1 — Home screen
- [x] Remove the example code of the Expo template (`npm run reset-project`)
- [x] Tab bar with Home, Menu and My Bookings
- [x] Home screen as in `docs/wireframes/`: restaurant name, photo, opening
      hours, "Book a table" and "View menu" buttons

## Phase 2 — Menu
- [x] Mock data for menu items, following the `MenuItem` class
- [x] Menu screen grouped by category, with photo, name and price in UZS
- [x] Dish details screen

## Phase 3 — Book a table
- [ ] Mock data for tables, following the `Table` class (number, seats)
- [ ] Book a table screen: date (next 7 days), time slots 11:00–22:00 every
      30 minutes, number of guests 1–12
- [ ] `findFreeTable(date, time, guests)` as in the sequence diagram: checks
      each table with enough seats using `isFree(date, time)`
- [ ] Table found: show the time as available and a "Continue to pre-order"
      button
- [ ] No free table: show a message and suggest the nearest free time
- [ ] Guest name and phone fields (asked once, then remembered)

## Phase 4 — Pre-order
- [ ] Pre-order screen with the chosen date, time, guests and table
- [ ] Add dishes from the Menu and Dish details screens, with quantities
      (+ / − buttons)
- [ ] Total in UZS (`PreOrder.total()`) and kitchen start time
      (`cookingStartTime()`)
- [ ] Block pre-orders less than 2 hours before the booking
- [ ] "Confirm booking": create the `Booking` and `PreOrder`, set status to
      confirmed, save with AsyncStorage
- [ ] Booking confirmed screen with the confirmation number
- [ ] "Book without pre-order" option

## Phase 5 — My Bookings
- [ ] My Bookings tab: upcoming bookings from AsyncStorage, newest first
- [ ] Each booking shows status, date, time, guests, table and pre-order
- [ ] Cancel a booking (status becomes cancelled, after a confirmation dialog)
- [ ] Past and cancelled bookings in a separate section

Later (not planned yet): online payment, reviews, loyalty points.
