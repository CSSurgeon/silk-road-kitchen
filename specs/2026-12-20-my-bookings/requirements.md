# Requirements — Phase 5: My Bookings

## Scope
- See upcoming bookings, soonest first, and past or cancelled ones.
- Cancel an upcoming booking.

## Decisions
- Cancelled bookings are kept (status `cancelled`), not deleted, so the restaurant can count them.
- On the web the confirmation uses `window.confirm`, on the phone `Alert.alert`.
- Changing a booking is not in this version: cancel and book again.

## Context
- Guests want "to know for sure that my table is booked" → the status is shown in colour and words.
- Dilshod wants fewer no-shows → cancelling is easy, so the table can be given to someone else.
