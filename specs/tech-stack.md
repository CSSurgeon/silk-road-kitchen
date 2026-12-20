# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early, and the agent writes better code with them |
| Framework | React Native with **Expo** | One codebase for Android and iPhone (Aziza's requirement) |
| Navigation | Expo Router (file-based, tabs) | Comes with the default Expo template |
| Data | Mock data in TypeScript files (`data/menu.ts`, `data/tables.ts`), no server yet | Enough to build and test every screen; a server can replace it later |
| Saving bookings | AsyncStorage on the phone (`@react-native-async-storage/async-storage`) | Bookings stay after the app is closed; simple key-value storage, no server |
| Icons | `@expo/vector-icons` (Ionicons) | Clear icons in the tab bar and on buttons; ships with Expo |
| State | React state + one React Context for the current pre-order | No extra state library needed for an app this size |
| Styling | React Native `StyleSheet` | Brand colours below; body text at least 16 pt, buttons at least 56 px high with 18 pt text, for Aziza's parents |

## Brand
- Background: cream `#FBF5EC`, cards white `#FFFFFF`
- Accent (buttons, prices): saffron `#B84A14`
- Dark banners: lazurite blue `#1E3A5F`, gold details `#E9B44C`
- Text: `#2B1D14`, secondary text `#6E5A4B`
- Prices are shown as `65 000 UZS` (space between thousands)

## Data model
The data model follows the class diagram in `docs/uml/class-diagram.jpg`.

```ts
type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

type Customer  = { name: string; phone: string };
type Table     = { number: number; seats: number };
type MenuItem  = { id: string; name: string; category: string;
                   priceUzs: number; prepMinutes: number; photo: string };
type OrderItem = { menuItem: MenuItem; quantity: number };
type PreOrder  = { items: OrderItem[] };            // at least one item
type Booking   = { id: string; customer: Customer; table: Table;
                   date: string; time: string; guests: number;
                   status: BookingStatus; preOrder?: PreOrder };
```

Rules:
- `OrderItem.subtotal = menuItem.priceUzs * quantity`
- `PreOrder.total = sum of subtotals`
- `PreOrder.cookingStartTime = booking time - the longest prepMinutes`
- A pre-order can be made or changed only until 2 hours before the booking.
- A table is free if it has enough seats and no other confirmed booking at the
  same date and time.

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app,
  or press `w` to open the app in a web browser.

## What we are not using
- No backend server or database in the first version
- No login or user accounts
- No payment SDK
- No UI component library: plain React Native components only
- No extra state library (Redux, Zustand)
