# Priest of the Four — v3 rules (trial build)

Xenia's rulings 2026-12-05. v3 changes two things from v2: the god's boon and curse
are applied at the start of the reign instead of waiting for a trigger, and the
season turns every two draws with one season card per turn of the year.

## The board
- **People, Food, Faith** are percentage bars, each starting at **50%** before the god.
- Any bar reaching **0% or 100%** ends the run, and each wall has its own ending line.
- **Coin** is a purse, not a bar. Start at **500 coins**. An option you cannot afford is
  disabled, and hitting 0 coins does not end the run by itself.
- **Card points:** one printed point = **1 percentage point**. Boons and curses are
  **10 percentage points** or 100 coins.
- **Relative changes:** a printed "-50%" on a meter means the meter is halved, not
  that fifty points come off it. Halving rounds down, so a 1% granary halved is empty.
- **Run length:** **8 draws**. Seasons run two draws each, so a reign is one year:
  spring (draws 1-2), summer (3-4), autumn (5-6), winter (7-8).

## The god
The boon and the curse land on the opening state, before the first card:

| God | Boon (start) | Curse (start) |
|---|---|---|
| Zeus | People +10% | Faith -10% |
| Poseidon | Food +10% | Coins -100 |
| Hades | Faith +10% | People -10% |

So Poseidon opens at 60% food and 400 coins. The table prints the same two lines on
the god card, and the bars show the modified start before the first draw.

## Cards
- **Normal cards are god-neutral.** The god only changes the opening state.
- Each normal card has two swipe options, left = refuse, right = accept. Both options
  print their full effect under the choice, before you swipe.
- **Season cards** carry a season tag and are dealt only inside that season's two
  draws: one season card per season per reign.
- A paid rescue is an option with a negative coin delta. The player sees the price on
  the button, so the trap is not hidden information.

## Endings
Every run that ends prints a line for the meter and the wall it hit. The six lines live
in `engine.js` (`ENDINGS`) and are stubs that name the state plainly; Xenia writes the
real ones over them without changing any rule.

## What this buys
- The opening state is public and fixed, so the player can plan the first draw.
- The normal deck can still be solved by attention: every delta is visible.
- The threat has to come from a meter already sitting near a wall when a season card
  lands on it, not from hidden normal-card math.