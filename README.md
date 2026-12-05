# Four Measures

A playable card game prototype. The board is three percentage meters — People, Food,
Faith — and a coin purse. Any meter at 0% or 100% ends the reign with its own ending
line. Eight draws, four seasons, two draws each.

## Play

Three pages, in order:

1. `index.html` — **Temple of**, with **Choose your God** below it.
2. `gods.html` — the carousel of gods. A god is drawn at random; **Start the reign**
   opens the game.
3. `game.html?god=<id>` — the board itself.

The only photographic asset is the god row on page 2. The draw itself uses three gods
for now — Zeus, Poseidon, Hades — so the flow can be felt before Aphrodite and Apollo
join. The board is still the plain percentage-meter build, so the challenges and endings
can be illustrated later.

Swipe the card left or right. The choice name and its consequence are printed under
each side before you commit.

## Files

- `index.html` — title screen and door to the carousel
- `gods.html` — the god carousel and the draw
- `game.html` — the board, card dealing, and the end of the reign
- `engine.js` — game state, opening boons/curses, season ladder, endings
- `deck.js` — 34-card pool (30 normal + 4 season cards) for the browser
- `deck.json` — the same pool for tests
- `test_engine.js` — Node check of the core rules
- `img/gods-poster.jpg` — the Hermes-generated god row, resized to fit page 2
- `MECHANICS.md` — the current rules draft

## Run checks

```bash
node test_engine.js
```

## Rules in one line

The god sets your opening state; meters move in 20% steps, coin is a spendable purse,
and eight draws must end with every meter strictly between 0% and 100%.