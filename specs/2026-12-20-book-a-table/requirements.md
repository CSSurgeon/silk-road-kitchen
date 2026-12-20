# Requirements — Phase 3: Book a table

## Scope
- Choose date, time and number of guests, and check for a free table.
- If no table is free, suggest the nearest free time on the same day (user flow decision).
- Name and phone are asked once and remembered on the phone.

## Decisions
- `findFreeTable` picks the smallest free table with enough seats, so big tables stay free for big groups.
- Times less than 30 minutes from now are disabled.
- Full times are shown crossed out, but the guest can still tap them and see the suggestion.
- The phone number must have at least 9 digits; the name at least 2 letters.

## Context
- Sequence diagram: App → BookingService.findFreeTable → Table.isFree.
- Scenario from the task: 4 guests, Friday 19:00.
