const E = require('./engine.js');
const DECK = require('./deck.json');

function card(id){ return DECK.find(c => c.id === id); }
function assert(cond, msg){ if(!cond) throw new Error(msg); }

// fresh state
let s = E.fresh('zeus');
assert(s.bars.people === 50 && s.bars.food === 50 && s.bars.faith === 50, 'bars start 50');
assert(s.coin === 500, 'coin starts 500');

// n01 right: people 50-40=10, food 50+20=70, faith 50-20=30; Zeus curse is faith loss, -10 => 20
let r = E.play(s, card('n01'), 'right');
assert(r.state.bars.people === 10 && r.state.bars.food === 70 && r.state.bars.faith === 20, 'n01 right deltas + curse: ' + JSON.stringify(r.state.bars));
assert(!r.state.over, 'n01 right is alive');

// n03 left: people 50+20=70, then Zeus boon +10 => 80; faith 50+40=90; food 50-20=30
let r2 = E.play(s, card('n03'), 'left');
assert(r2.state.bars.people === 80 && r2.state.bars.faith === 90 && r2.state.bars.food === 30, 'n03 left deltas + boon: ' + JSON.stringify(r2.state.bars));

// coin gate: n09 left costs 200
let poor = E.fresh('zeus'); poor.coin = 100;
assert(E.affordable(poor, card('n09').left) === false, '100 coins cannot pay 200');
let rich = E.fresh('zeus'); rich.coin = 500;
assert(E.affordable(rich, card('n09').left) === true, '500 coins can pay 200');
let pay = E.play(rich, card('n09'), 'left');
assert(pay.state.coin === 300, 'coin after paying 200: ' + pay.state.coin);

// edge: 90 + 20 = 110 is over, and dead
let edge = E.fresh('zeus'); edge.bars.people = 90;
let over = E.play(edge, card('n01'), 'left');
assert(over.state.bars.people >= 100, 'over 100 prints the value');
assert(over.state.over, 'over 100 is dead');

// both walls end the run, and each prints its own ending text
let hi = E.fresh('zeus'); hi.bars.people = 60;
let hiR = E.play(hi, card('n01'), 'left');          // people 60+40 = 100
assert(hiR.state.over && hiR.state.bars.people >= 100, "people at 100 ends the run: " + hiR.state.bars.people);
const hiEnd = E.ending(hiR.state);
assert(/Overcrowded/.test(hiEnd.body), '100 ending prints its own line: ' + hiEnd.body);

let lo = E.fresh('zeus'); lo.bars.people = 40;
let loR = E.play(lo, card('n01'), 'right');         // people 40-40 = 0
assert(loR.state.over && loR.state.bars.people === 0, 'people at 0 ends the run');
const loEnd = E.ending(loR.state);
assert(loEnd.body !== hiEnd.body, 'a full meter and an empty meter print different endings');

E.BARS.forEach(function (b) {
  [0, 100].forEach(function (at) {
    assert(E.ENDINGS[b][at] && E.ENDINGS[b][at].length > 40, 'ending text for ' + b + ' at ' + at);
  });
});

// run length
let s2 = E.fresh('zeus');
for (let i=0;i<8;i++){ s2 = E.play(s2, DECK[i], 'right').state; if(s2.over) break; }
assert(s2.draws > 0 && s2.draws <= 8, 'draw count');
console.log('ENGINE CHECKS PASS');
