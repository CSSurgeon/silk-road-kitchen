# Requirements — Phase 4: Pre-order

## Scope
- Build a pre-order from the Menu and Dish details screens.
- See quantities, subtotals, total in UZS and when the kitchen starts.
- Confirm the booking and see the confirmation number.

## Decisions
- No service charge and no online payment: the guest pays at the restaurant.
- Kitchen start = booking time − the longest `prepMinutes` of the chosen dishes.
- A dish can be added before a table is chosen; the pre-order screen then asks to book a table first.
- Setting a quantity to 0 removes the dish.
- Before confirming, the app checks again that the table is still free.
- Confirmation numbers look like `SRK-2418`.

## Context
- Malika: pre-orders at least 2 hours before, each dish with its quantity.
- Scenario: 1 Tashkent Plov + 2 Achichuk Salads → 101 000 UZS, kitchen starts at 18:00 for 19:00.
