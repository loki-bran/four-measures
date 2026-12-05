# Four Measures

A playable card game prototype. The board is three percentage meters — People, Food,
Faith — and a coin purse. Any meter at 0% or 100% ends the reign with its own ending
line. Eight draws, four seasons, two draws each.

## Play

Open `index.html` in a browser, or visit the published page.

Swipe the card left or right. The choice name and its consequence are printed under
each side before you commit.

## Files

- `index.html` — UI, swipe, and browser glue
- `engine.js` — game state, opening boons/curses, season ladder, endings
- `deck.js` — 34-card pool (30 normal + 4 season cards) for the browser
- `deck.json` — the same pool for tests
- `test_engine.js` — Node check of the core rules
- `MECHANICS.md` — the current rules draft

## Run checks

```bash
node test_engine.js
```

## Rules in one line

The god sets your opening state; meters move in 20% steps, coin is a spendable purse,
and eight draws must end with every meter strictly between 0% and 100%.
