# Requirements — Phase 2: Menu

## Scope
- Menu screen grouped by category, with photo, name and price in UZS.
- Dish details screen.
- Adding dishes to a pre-order comes in Phase 4.

## Decisions
- Categories: Plov, Soups, Noodles & Dough, Grill, Salads, Bread & Drinks.
- No real photos yet: a coloured tile with the Uzbek name of the dish.
  `MenuItem.tint` keeps the tile colour; the real photo can replace the tile later.
- Prices are whole numbers in UZS and are shown as `65 000 UZS`.

## Context
- Guests: "I want to see the menu with photos and prices".
- `prepMinutes` is needed later to compute when the kitchen starts cooking.
