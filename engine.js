(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Engine = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const BARS = ['people', 'food', 'faith'];
  const START = 50;
  const COIN0 = 500;
  const RUN = 8;

  // The deck is written in points: one point is a stored 20.
  // v3 paid 20% per point, so a stored 40 moved 40% and two good draws filled a
  // bar from 50. Xenia, 2026-12-06: one point is 5% (2 points = 10%), so the
  // stored 40 moves 10 and the biggest card (50) moves 12.5. Her number, not a
  // judgement call: it is the one constant to change for a different scale.
  const CARD_SCALE = 0.25;   // percentage points per stored unit (20 stored = 1 point = 5%)
  const BIG_HIT = 50 * CARD_SCALE; // the deck's largest single meter swing at this scale
  const SEASONS = ['spring', 'summer', 'autumn', 'winter'];
  const SEASON_DRAWS = 2; // each season lasts two draws; 8 draws = one full year

  // Xenia, 2026-12-05: the boon and the curse are applied at the start of the
  // reign, not on a later trigger. Poseidon starts you at 60% food and 400 coins.
  const GODS = {
    zeus: {
      id: 'zeus', name: 'Zeus', domain: 'Sky, oath, the city',
      boon: { name: 'King\'s favor', text: 'Start: People +10%', add: { people: 10 } },
      curse: { name: 'Divine jealousy', text: 'Start: Faith -10%', add: { faith: -10 } }
    },
    poseidon: {
      id: 'poseidon', name: 'Poseidon', domain: 'Sea, horses, the deep',
      boon: { name: 'Tide\'s bounty', text: 'Start: Food +10%', add: { food: 10 } },
      curse: { name: 'Salt tithe', text: 'Start: Coins -100', add: { coin: -100 } }
    },
    hades: {
      id: 'hades', name: 'Hades', domain: 'Underworld, wealth, the dead',
      boon: { name: 'Quiet kingdom', text: 'Start: Faith +10%', add: { faith: 10 } },
      curse: { name: 'Grey harvest', text: 'Start: People -10%', add: { people: -10 } }
    }
  };

  function fresh(godId) {
    const god = GODS[godId] || GODS.zeus;
    const state = {
      god: god.id,
      bars: { people: START, food: START, faith: START },
      coin: COIN0,
      draws: 0,
      over: false,
      alive: true,
      notes: [],
      history: []
    };
    applyAdd(state, god.boon.add, god.name + ' boon (start)');
    applyAdd(state, god.curse.add, god.name + ' curse (start)');
    return state;
  }

  function clone(s) {
    return {
      god: s.god,
      bars: { people: s.bars.people, food: s.bars.food, faith: s.bars.faith },
      coin: s.coin,
      draws: s.draws,
      over: s.over,
      alive: s.alive,
      notes: s.notes.slice(),
      history: s.history.slice()
    };
  }

  function optionOf(card, side) {
    if (side !== 'left' && side !== 'right') throw new Error('side must be left or right');
    return card[side];
  }

  function affordable(state, opt) {
    const cost = opt.coins || 0;
    return cost >= 0 || state.coin + cost >= 0;
  }

  function rawDeltas(opt) {
    const k = CARD_SCALE;
    return {
      people: opt.fx && opt.fx.people ? opt.fx.people * k : 0,
      food: opt.fx && opt.fx.food ? opt.fx.food * k : 0,
      faith: opt.fx && opt.fx.faith ? opt.fx.faith * k : 0,
      coin: opt.coins || 0,
      mul: opt.mul || {}
    };
  }

  // A "-50%" on a meter means the meter is halved, not that fifty points come
  // off it. Those are different cards: fifty points kills a 50% bar, halving
  // leaves 25. Xenia's ruling, 12-05.
  function applyMul(bars, mul) {
    if (!mul) return;
    BARS.forEach(function (b) {
      if (mul[b]) bars[b] = Math.floor(bars[b] * mul[b]);
    });
  }

  function applyAdd(state, add, label) {
    if (add.coin) {
      state.coin += add.coin;
      state.notes.push(label + ': coins ' + (add.coin > 0 ? '+' : '') + add.coin);
    }
    BARS.forEach(function (b) {
      if (add[b]) {
        state.bars[b] += add[b];
        state.notes.push(label + ': ' + b + ' ' + (add[b] > 0 ? '+' : '') + add[b] + '%');
      }
    });
  }

  function dead(state) {
    return BARS.some(function (b) { return state.bars[b] <= 0 || state.bars[b] >= 100; });
  }

  function play(state, card, side) {
    const opt = optionOf(card, side);
    if (!affordable(state, opt)) return { error: 'not enough coins' };

    const next = clone(state);
    const d = rawDeltas(opt);

    BARS.forEach(function (b) {
      if (d[b]) next.bars[b] += d[b];
    });
    applyMul(next.bars, opt.mul);
    if (d.coin) next.coin += d.coin;

    next.draws += 1;
    next.over = dead(next);
    next.alive = !next.over;
    next.history.push({ card: card.id, side: side, text: card.text, choice: opt.t, deltas: d, notes: next.notes.slice() });
    return { state: next, option: opt, deltas: d };
  }

  // Stub endings. Xenia is writing the real ones; each line names what the
  // state actually is, so a placeholder can be swapped without changing rules.
  const ENDINGS = {
    people: {
      0: 'The city empties. What is left of it walks out through the gate, and the altar fire goes with them.',
      100: 'Overcrowded. The walls hold more people than the fields can feed, and the grain runs out before the patience does.'
    },
    food: {
      0: 'The granaries are bare. Hunger takes the weakest first and the rule of the city last.',
      100: 'The granaries burst. The surplus rots where it stands, rats and damp take it, and the city is left celebrating a harvest it can no longer eat.'
    },
    faith: {
      0: 'The fire on the altar is out. No one swears an oath now, and a city without an oath is only a crowd inside a wall.',
      100: 'The city becomes a temple. Every hour goes to the altar, the fields go untended, and the walls stand over a congregation with nothing under it.'
    }
  };

  // The deck for one reign: one card of each season in its own two-draw window,
  // the rest normal cards in shuffled order. Every card in the pool is a partner
  // of the same season the priest is living in.
  function buildDeck(deck, random) {
    const rnd = random || Math.random;
    const normals = deck.filter(function (c) { return !c.season; });
    for (let i = normals.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      const t = normals[i]; normals[i] = normals[j]; normals[j] = t;
    }
    const out = [];
    for (let i = 0; i < RUN; i++) out.push(null);
    SEASONS.forEach(function (name, si) {
      const sc = deck.filter(function (c) { return c.season === name; });
      if (!sc.length) return;
      out[si * SEASON_DRAWS + Math.floor(rnd() * SEASON_DRAWS)] = sc[0];
    });
    let n = 0;
    for (let i = 0; i < out.length; i++) if (!out[i]) out[i] = normals[n++];
    return out;
  }

  function seasonOf(state) {
    return SEASONS[Math.min(SEASONS.length - 1, Math.floor(state.draws / SEASON_DRAWS))];
  }

  function ending(state) {
    if (!state.over) {
      if (state.draws >= RUN) return { title: 'The four measures hold.', body: 'You finish the reign with the city still standing.' };
      return null;
    }
    const broken = BARS.filter(function (b) { return state.bars[b] <= 0 || state.bars[b] >= 100; });
    const names = { people: 'People', food: 'Food', faith: 'Faith' };
    const b = broken[0];
    const at = state.bars[b] <= 0 ? '0%' : '100%';
    const line = ENDINGS[b][state.bars[b] <= 0 ? 0 : 100];
    return { title: names[b] + ' at ' + at + '.', body: line + ' The reign ends here; the other measures do not save it.' };
  }

  return {
    BARS: BARS, START: START, COIN0: COIN0, RUN: RUN, GODS: GODS,
    CARD_SCALE: CARD_SCALE, BIG_HIT: BIG_HIT,
    fresh: fresh, clone: clone, affordable: affordable, rawDeltas: rawDeltas, applyMul: applyMul,
    dead: dead, play: play, ending: ending, ENDINGS: ENDINGS,
    SEASONS: SEASONS, SEASON_DRAWS: SEASON_DRAWS, seasonOf: seasonOf, buildDeck: buildDeck
  };
}));
