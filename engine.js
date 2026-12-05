(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Engine = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const BARS = ['people', 'food', 'faith'];
  const START = 50;
  const COIN0 = 500;
  const RUN = 8;

  const GODS = {
    zeus: {
      id: 'zeus', name: 'Zeus', domain: 'Sky, oath, the city',
      boon: { text: 'First People gain: +10%', trigger: 'people-gain', add: { people: 10 } },
      curse: { text: 'First Faith loss: -10%', trigger: 'faith-loss', add: { faith: -10 } }
    },
    poseidon: {
      id: 'poseidon', name: 'Poseidon', domain: 'Sea, horses, the deep',
      boon: { text: 'First Food gain: +10%', trigger: 'food-gain', add: { food: 10 } },
      curse: { text: 'First coin gain: -100 coins', trigger: 'coin-gain', add: { coin: -100 } }
    },
    hades: {
      id: 'hades', name: 'Hades', domain: 'Underworld, wealth, the dead',
      boon: { text: 'First Faith gain: +10%', trigger: 'faith-gain', add: { faith: 10 } },
      curse: { text: 'First People loss: -10%', trigger: 'people-loss', add: { people: -10 } }
    }
  };

  function fresh(godId) {
    const god = GODS[godId] || GODS.zeus;
    return {
      god: god.id,
      bars: { people: START, food: START, faith: START },
      coin: COIN0,
      draws: 0,
      over: false,
      alive: true,
      boonUsed: false,
      curseUsed: false,
      notes: [],
      history: []
    };
  }

  function clone(s) {
    return {
      god: s.god,
      bars: { people: s.bars.people, food: s.bars.food, faith: s.bars.faith },
      coin: s.coin,
      draws: s.draws,
      over: s.over,
      alive: s.alive,
      boonUsed: s.boonUsed,
      curseUsed: s.curseUsed,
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
    return {
      people: opt.fx && opt.fx.people ? opt.fx.people : 0,
      food: opt.fx && opt.fx.food ? opt.fx.food : 0,
      faith: opt.fx && opt.fx.faith ? opt.fx.faith : 0,
      coin: opt.coins || 0
    };
  }

  function trigger(trigger, d) {
    if (trigger === 'people-gain') return d.people > 0;
    if (trigger === 'people-loss') return d.people < 0;
    if (trigger === 'food-gain') return d.food > 0;
    if (trigger === 'faith-gain') return d.faith > 0;
    if (trigger === 'faith-loss') return d.faith < 0;
    if (trigger === 'coin-gain') return d.coin > 0;
    return false;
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
    if (d.coin) next.coin += d.coin;

    const god = GODS[next.god];
    if (!next.boonUsed && trigger(god.boon.trigger, d)) {
      next.boonUsed = true;
      applyAdd(next, god.boon.add, god.name + ' boon');
    }
    if (!next.curseUsed && trigger(god.curse.trigger, d)) {
      next.curseUsed = true;
      applyAdd(next, god.curse.add, god.name + ' curse');
    }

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
    fresh: fresh, clone: clone, affordable: affordable, rawDeltas: rawDeltas,
    dead: dead, play: play, ending: ending, ENDINGS: ENDINGS
  };
}));
