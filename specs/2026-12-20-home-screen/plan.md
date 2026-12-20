# Plan — Phase 1: Home screen

1. Clean the template
   1.1 Run `npm run reset-project` and delete the example code
   1.2 Set the app name, light theme and cream splash colour in `app.json`
2. Theme and shared parts
   2.1 `src/theme.ts`: brand colours, font sizes, `formatUzs()`
   2.2 `src/components/big-button.tsx`: 56 px high, 18 pt text
3. Navigation
   3.1 Root stack in `src/app/_layout.tsx`
   3.2 Tab bar with Home, Menu and My Bookings in `src/app/(tabs)/_layout.tsx`
   3.3 Placeholder screens for Menu, My Bookings and Book a table
4. Home screen
   4.1 Restaurant name, logo, address and opening hours
   4.2 Banner "Plov ready when you arrive"
   4.3 "Book a table" and "View menu" buttons
