# Silk Road Kitchen — mobile app

**GitHub:** https://github.com/CSSurgeon/silk-road-kitchen


Silk Road Kitchen is a busy family restaurant in Tashkent. On Friday and Saturday
evenings every table is taken, and guests wait 40 minutes for plov that takes an
hour to cook. The restaurant wants a mobile app.

## Input from stakeholders

- **Dilshod (owner)** wants fewer empty tables from people who book and never come,
  and wants guests to order their main dishes in advance so the kitchen can start on time.
- **Malika (head chef)** needs pre-orders at least 2 hours before the booking, and
  wants to see each dish and its quantity, not just a total price.
- **Aziza (manager)** wants a simple app that her parents could use: big buttons,
  few steps, clear prices in UZS. It must work on both Android and iPhone.
- **Guests** told us: "I want to see the menu with photos and prices, pick a time,
  and know for sure that my table is booked."

## Run the app

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iPhone), or press `w` to open it in a browser.

## What is built

| Screen | What the guest does |
|---|---|
| Home | "Book a table" or "View menu" |
| Menu | Dishes by category with price in UZS; "+" adds to the pre-order |
| Dish details | Description, cooking time, quantity, "Add" |
| Book a table | Date, time, guests; checks for a free table, suggests another time if none |
| Pre-order | Dishes and quantities, total in UZS, when the kitchen starts |
| Booking confirmed | Confirmation number, details and total |
| My Bookings | Upcoming and past bookings, cancel a booking |

Specs are in `specs/`, design in `docs/`, screenshots in `docs/screenshots/`.

![All screens](docs/screenshots/all-screens.png)
