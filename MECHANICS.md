# Priest of the Four — v2 rules (trial build)

These are the rules I am building the 30-card deck against. Xenia's rulings 2026-12-05.

## The board
- **People, Food, Faith** are percentage bars. Each starts at **50%**. Each is clamped to **0–100%** for display, and a run ends the moment any of the three reaches **0% or 100%**.
- **Coin** is a purse, not a bar. Start at **500 coins**. It is shown as a number. A cost is paid only if the purse can cover it; an option you cannot afford is disabled. Hitting 0 coins does **not** end the run by itself, because the whole point of a paid rescue is that you can choose to go broke and live.
- **Card points:** one printed point = **20 percentage points**. A card that says `people +1` prints `people +20%`. A boon or curse is fixed at **10 percentage points** (half a card point).
- **Run length for the trial:** **8 draws**. The deck is a shuffle bag; when it empties, reshuffle. With 30 cards an 8-draw trial will not normally cycle.
- **Win:** finish the 8 draws with People, Food and Faith all strictly between 0% and 100%.
- **Over 100%:** no living state sits above 100%. The bar can flash past the top on the killing move (a boon can push it to 110 for that frame), but reaching 100 ends the run in the same frame. 100 is a wall, not a soft cap.
- **Endings:** every run that ends prints a line for the meter and the side it hit. The six lines in `engine.js` (`ENDINGS`) are stubs that name the state plainly; Xenia writes the real ones over them without changing any rule.
- **God-neutral normal cards:** every priest sees the same dilemmas. The god changes only the reveal, the boon, the curse, and which divine encounters can land.
- **Trial gods:** Zeus, Poseidon, Hades. One boon line and one curse line under each god's photo.
- **Divine encounters** are shuffled into the deck as a random subset; the priest does not meet all of them in one run.

## Card shape
Each normal card has two swipe options. Both options print their full effect:

```
People +20%   Food -40%   Faith 0   Coins -200
```

A paid rescue is just an option with a negative coin delta: `pay 200 coins, people do not fall`. The player sees the price on the button, so the trap is not hidden information. The trap is that the bars look healthy until a divine encounter moves one of them by more than the normal deck trained the player to expect.

## What this buys
- The normal deck can be solved by attention: every delta is visible, and a careful player can usually keep the three bars near 50%.
- The threat has to come from the divine encounters, not from hidden normal-card math.
- Coin is the escape hatch, not a fourth survival bar. Spending it down to 0 is a valid losing position that the player chose.
