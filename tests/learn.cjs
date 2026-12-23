/* A learner who can only do what the front page says, given randomly scrambled cubes. Moves are read from the screens. */
const fs = require('fs'), path = require('path');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const source = ['cube-core', 'formula-patterns', 'cfop-lessons', 'lesson-data', 'learn-data'].map(n => read(`assets/${n}.js`)).join('\n');
new Function('process', source + `
const failures = [], stage = id => LEARN.find(s => s.id === id), say = id => { const [s, k] = id.split('/'); return stage(s).screens[k].moves; };

// 1. Every screen leads somewhere, every screen can be reached, every pointed-at picture is marked.
for (const s of LEARN) {
  const seen = new Set(['start']), queue = ['start'];
  while (queue.length) { const x = s.screens[queue.pop()]; for (const to of [x.next, ...(x.options || []).map(o => o.to)].filter(Boolean)) { if (!s.screens[to]) failures.push(s.id + ': no screen ' + to); else if (!seen.has(to)) { seen.add(to); queue.push(to); } } }
  for (const [key, x] of Object.entries(s.screens)) {
    const where = s.id + '/' + key;
    if (!seen.has(key)) failures.push(where + ': cannot be reached');
    if (x.kind !== 'end' && !x.next && !x.options) failures.push(where + ': dead end');
    for (const p of x.pics || []) if (p.tag && !['point', 'ring', 'same', 'face', 'tiles'].some(m => p[m])) failures.push(where + ': the picture "' + p.cap + '" does not show which piece it means');
    if (x.title.split(' ').length > 11) failures.push(where + ': title too long');
    if ((x.text || '').split(' ').length > 32) failures.push(where + ': too many words');
  }
}

// 2. Solve random cubes by following the screens.
const F = [0, 0, 1], R = [1, 0, 0], L = [-1, 0, 0], B = [0, 0, -1], U = [0, 1, 0], D = [0, -1, 0];
const y = s => s.map(k => ({ ...k, p: [k.p[2], k.p[1], -k.p[0]], n: [k.n[2], k.n[1], -k.n[0]] })); // turn the whole cube
const holds = s => [s, y(s), y(y(s)), y(y(y(s)))];
const c = (s, p, n) => sticker(s, p, n), mid = (s, n) => c(s, n, n);
const top = { f: [0, 1, 1], r: [1, 1, 0], b: [0, 1, -1], l: [-1, 1, 0] }, petal = (s, p) => c(s, p, U) === 'W';
const clear = (s, p) => { for (let i = 0; i < 4 && petal(s, p); i++) s = apply(s, 'U'); return s; };
const spin = (s, ok) => { for (let i = 0; i < 4; i++) { if (ok(s)) return s; s = apply(s, 'U'); } return null; };
const pick = (s, ok) => holds(s).find(ok);
const FR = [1, 1, 1], FL = [-1, 1, 1], BL = [-1, 1, -1], BR = [1, 1, -1], home = [1, -1, 1], side = [1, 0, 1];
const has = (s, p, colour) => cubie(s, p).some(k => k.c === colour);

function solve(s, count) {
  const limit = (name, n, max) => { count[name] = Math.max(count[name] || 0, n); if (n > max) throw Error(name + ' never ends'); };
  let n = 0;
  while (Object.values(top).some(p => !petal(s, p))) { // flower
    limit('flower', ++n, 12); let h;
    if (h = pick(s, h => c(h, side, F) === 'W')) s = apply(clear(h, top.r), say('dau-cong-trang/midFront'));
    else if (h = pick(s, h => c(h, side, R) === 'W')) s = apply(clear(h, top.f), say('dau-cong-trang/midRight'));
    else if (h = pick(s, h => c(h, [0, -1, 1], D) === 'W')) s = apply(clear(h, top.f), say('dau-cong-trang/down'));
    else if (h = pick(s, h => c(h, top.f, F) === 'W')) { const [a, b] = say('dau-cong-trang/topOut').split(' '); s = apply(clear(apply(h, a), top.r), b); }
    else if (h = pick(s, h => c(h, [0, -1, 1], F) === 'W')) { const [a, b] = say('dau-cong-trang/lowOut').split(' '); s = apply(clear(apply(clear(h, top.f), a), top.r), b); }
    else throw Error('flower: no picture fits');
  }
  n = 0;
  while (Object.values(top).some(p => petal(s, p))) { // petals down
    limit('cross', ++n, 4); let done;
    for (const h of holds(s)) { done = spin(h, t => petal(t, top.f) && c(t, top.f, F) === mid(t, F)); if (done) break; }
    s = apply(done, say('dau-cong-trang/drop'));
  }
  const cornerIn = s => c(s, home, D) === 'W' && c(s, home, F) === mid(s, F) && c(s, home, R) === mid(s, R);
  n = 0;
  while (!holds(s).every(cornerIn)) { // white corners
    limit('corners', ++n, 12);
    if ([FR, FL, BL, BR].some(p => has(s, p, 'W'))) {
      let ready;
      for (const h of holds(s)) { ready = spin(h, t => has(t, FR, 'W') && has(t, FR, mid(t, F)) && has(t, FR, mid(t, R))); if (ready) break; }
      let again = 0; s = ready; do { s = apply(s, say('tang-1/go')); limit('sexy moves for one corner', ++again, 5); } while (!cornerIn(s));
    } else s = apply(pick(s, h => !cornerIn(h)), say('tang-1/stuck'));
  }
  const edgeIn = s => c(s, side, F) === mid(s, F) && c(s, side, R) === mid(s, R);
  n = 0;
  while (!holds(s).every(edgeIn)) { // second layer
    limit('second layer', ++n, 12);
    if (Object.values(top).some(p => !has(s, p, 'Y'))) {
      let ready;
      for (const h of holds(s)) { ready = spin(h, t => !has(t, top.f, 'Y') && c(t, top.f, F) === mid(t, F)); if (ready) break; }
      const up = c(ready, top.f, U); s = apply(ready, say(up === mid(ready, R) ? 'tang-2/right' : 'tang-2/left'));
      if (up !== mid(ready, R) && up !== mid(ready, L)) throw Error('second layer: neither side fits');
    } else s = apply(pick(s, h => !edgeIn(h)), say('tang-2/stuck'));
  }
  const yellow = (s, ps) => ps.filter(p => c(s, p, U) === 'Y').length;
  n = 0;
  while (yellow(s, Object.values(top)) < 4) { // yellow cross
    limit('yellow cross', ++n, 3); const seen = yellow(s, Object.values(top));
    if (!seen) { s = apply(s, say('dau-cong-vang/dot')); continue; }
    const line = petalLine(s); s = spin(s, t => line ? c(t, top.l, U) === 'Y' && c(t, top.r, U) === 'Y' : c(t, top.l, U) === 'Y' && c(t, top.b, U) === 'Y');
    s = apply(s, say(line ? 'dau-cong-vang/playLine' : 'dau-cong-vang/playL'));
  }
  n = 0;
  while (yellow(s, [FR, FL, BL, BR]) < 4) { // Sune
    limit('Sune', ++n, 3); const seen = yellow(s, [FR, FL, BL, BR]);
    if (seen === 3) throw Error('three yellow corners');
    s = spin(s, t => c(t, FL, seen === 1 ? U : seen === 0 ? L : F) === 'Y');
    s = apply(s, say('mat-vang/' + (seen === 1 ? 'playOne' : seen === 0 ? 'playNone' : 'playTwo')));
  }
  const pair = s => c(s, FL, L) === c(s, BL, L);
  n = 0;
  while (!holds(s).every(pair)) { // T-perm
    limit('T-perm', ++n, 2); const h = pick(s, pair), pairs = holds(s).filter(pair).length;
    if (pairs > 1) throw Error('unexpected number of pairs');
    s = apply(h || s, say(h ? 'xep-goc/play' : 'xep-goc/any'));
  }
  s = spin(s, t => holds(t).every(h => c(h, FL, F) === mid(h, F) && c(h, FR, F) === mid(h, F)));
  if (!s) throw Error('corners do not line up');
  n = 0;
  const full = s => c(s, top.b, B) === mid(s, B);
  while (!holds(s).every(full)) { // U-perm
    limit('U-perm', ++n, 3); const h = pick(s, full); s = apply(h || s, say(h ? 'xep-canh/play' : 'xep-canh/any'));
  }
  return holds(s).every(h => h.every(k => k.c === mid(h, k.n)));
}
function petalLine(s) { return (c(s, top.l, U) === 'Y') === (c(s, top.r, U) === 'Y'); }

let seed = 20261224; const random = n => (seed = (seed * 48271) % 2147483647) % n;
const count = {}; let solvedCubes = 0; const TRIES = 400;
for (let i = 0; i < TRIES; i++) {
  const scramble = Array.from({ length: 25 }, () => 'UDLRFB'[random(6)] + ['', "'", '2'][random(3)]).join(' ');
  try { if (solve(apply(solved(), scramble), count)) solvedCubes++; else failures.push('not solved: ' + scramble); }
  catch (e) { failures.push(e.message + ' | ' + scramble); }
}
console.log({ scrambled: TRIES, solved: solvedCubes, mostTimes: count, failures: failures.slice(0, 12) });
if (failures.length) process.exit(1);
`)(process);
