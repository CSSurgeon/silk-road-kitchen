# Plan — Phase 2: Menu

1. Data
   1.1 `MenuItem` type in `src/models.ts` (name, category, priceUzs, prepMinutes)
   1.2 Mock menu in `src/data/menu.ts`: 13 Uzbek dishes in 6 categories
2. Shared parts
   2.1 `src/components/dish-image.tsx`: photo placeholder with the Uzbek name
3. Menu screen
   3.1 `SectionList` grouped by category
   3.2 Each row: photo, name, Uzbek name, cooking time, price in UZS
   3.3 Tap a row → Dish details
4. Dish details screen `src/app/dish/[id].tsx`
   4.1 Big photo, name, price, cooking time, category, description
   4.2 "Book a table" button
