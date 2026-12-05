# Four Measures

A playable card game prototype. The board is three percentage meters — People, Food, Faith — and a coin purse. The terminal state is any meter at 0% or 100%.

## Play

Open `index.html` in a browser, or visit the published page.

## Files

- `index.html` — UI and browser glue
- `engine.js` — game state, legal moves, meter checks
- `deck.js` — 30-card deck
- `test_engine.js` — Node check of the core rules
- `MECHANICS.md` — the current rules draft

## Run checks

```bash
node test_engine.js
```

## Rules in one line

Every card gives two choices. Meters move in 20% steps; coin is a spendable purse, not a fourth meter. Survive eight draws without a meter reaching 0% or 100%.
