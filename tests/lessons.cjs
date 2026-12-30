// Follows the lessons on random cubes. The formulas are read from the rendered cards, so a wrong card fails here.
const fs = require('node:fs'), path = require('node:path');
const read = f => fs.readFileSync(path.join(__dirname, '..', 'assets', f), 'utf8');
const source = ['cube-core.js', 'cfop-lessons.js', 'lesson-data.js', 'formula-patterns.js', 'lesson-kit.js', 'lessons-basic.js', 'lessons-cfop.js'].map(read).join('\n');
const result = new Function('process', source + `
const failures = [], need = (ok, what) => { if (!ok) failures.push(what); };
const LESSONS = [...BASIC_LESSONS, ...CFOP_LESSONS], { P } = Kit, SEXY = "R U R' U'";
const plain = html => html.replace(/<svg[\\s\\S]*?<\\/svg>/g, '');

/* ---- pages: pictures drawn, ids unique, every link leads somewhere ---- */
const cardsOf = {}, ids = {};
for (const l of LESSONS) {
  Kit.TURNERS.length = 0;
  const html = Kit.still(l);
  need(!/undefined|NaN|\\[object/.test(html), l.id + ': broken picture or text');
  ids[l.id] = [...plain(html).matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
  need(new Set(ids[l.id]).size === ids[l.id].length, l.id + ': repeated id');
  need(LESSON_GOALS[l.id], l.id + ': no picture for the list');
  if (l.board) for (const c of l.board.groups.flatMap(g => g.items)) need(c.text && c.start.length === 54 && split(c.moves).length, l.id + ': case ' + c.id);
  if (l.id !== 'lam-quen') need(/id="tim"/.test(html) && (l.id === 'cfop-cong-vang' || /Xong chưa\\?/.test(html)), l.id + ': find or done part missing');
  // Nothing stands between the reader and the case except what is needed to pick it: the reasons come after the last instruction.
  if (l.id !== 'lam-quen') { const heads = [...html.matchAll(/<h2>(.*?)<\\/h2>/g)].map(m => m[1]), last = heads.findIndex(h => /^Vì sao/.test(h)); need(last < 0 || heads.slice(last).every(h => /^Vì sao/.test(h)), l.id + ': an explanation stands before the instructions, ' + heads.join(' | ')); }
  need(/Vì sao/.test(html) || l.id === 'dau-cong-trang', l.id + ': no reason given');
  cardsOf[l.id] = Object.fromEntries([...plain(html).matchAll(/<article class="card" id="([^"]+)"[^>]*>([\\s\\S]*?)<\\/article>/g)].map(m => [m[1], (m[2].match(/<p class="fm">([\\s\\S]*?)<\\/p>/) || ['', ''])[1].replace(/<[^>]+>/g, '').replaceAll('′', "'")]));
}
for (const l of LESSONS) for (const [, id, spot] of plain(Kit.still(l)).matchAll(/href="#([\\w-]*)(?:\\/([\\w-]+))?"/g)) need(ids[id] && (!spot || ids[id].includes(spot)), l.id + ': link #' + id + '/' + spot);
for (const x of LESSONS[0].parts()) need(ids['lam-quen'].includes(x.id) && x.picture, 'home: Làm quen row ' + x.id);
// The board and the sheet hold the same 41 cases, and no two pictures are described with the same words.
{ const f = CFOP_LESSONS[0].board.groups.flatMap(g => g.items); need(f.length === 41 && f.every(c => F2L_CASES.some(x => x.moves === c.moves)) && new Set(f.map(c => c.moves)).size === 41 && new Set(f.map(c => c.text)).size === 41 && new Set(f.map(c => c.id)).size === 41, 'F2L board: 41 cases with their own words, got ' + new Set(f.map(c => c.text)).size); }
// The keys on the board and the formula on the plain page are the same moves.
for (const l of LESSONS) if (l.board && !l.sheet) for (const c of l.board.groups.flatMap(g => g.items)) { const keys = split(c.moves).join(' '), all = split(Kit.times(c.moves, c.times)).join(' '), text = split(cardsOf[l.id][c.id]).join(' '); need(text === keys || text === all || /^(cham-giua|cong-cham)$/.test(c.id) && keys.startsWith(text), 'board: ' + l.id + '/' + c.id); }
// Clusters put together are the formula again, and a name always has the same colour.
{ const tone = {}, all = [...LESSONS.filter(l => l.board).flatMap(l => l.board.groups.flatMap(g => g.items).map(c => [c.moves, !!c.end])), ...F2L_CASES.map(c => [c.moves, true])];
  for (const [m, pairs] of all) { const cs = formulaChunks(m, pairs); need(cs.flatMap(c => c.moves).join(' ') === split(m).join(' '), 'clusters do not add up: ' + m); for (const c of cs) if (c.label) { need(!tone[c.label] || tone[c.label] === c.tone, 'two colours for ' + c.label); tone[c.label] = c.tone; } }
  for (const n of ['Sexy Move', 'Sune', 'Anti-Sune', 'Sledgehammer', 'U-perm']) need(tone[n], 'cluster not shown in any lesson: ' + n);
  need(new Set(KNOWN_MOVEMENTS.map(c => c.tone)).size === KNOWN_MOVEMENTS.length, 'two known clusters share a colour'); }
// What the reasons say about Sune and U-perm: which pieces trade places.
{ const goes = (m, from, to) => { const s0 = solved(), e = apply(s0, m), i = s0.findIndex(k => k.p.join() === from.join()); return e[i].p.join() === to.join(); }, SU = "R U R' U R U2 R'", UP = "R U' R U R U R U' R' U' R2";
  need(goes(SU + ' U', [0, 1, 1], [-1, 1, 0]) && goes(SU + ' U', [-1, 1, 0], [0, 1, 1]) && goes(SU + ' U', [0, 1, -1], [0, 1, -1]) && goes(SU + ' U', [1, 1, 0], [1, 1, 0]), 'Sune + U swaps front and left');
  need(goes(UP, [-1, 1, 0], [0, 1, 1]) && goes(UP, [0, 1, 1], [1, 1, 0]) && goes(UP, [1, 1, 0], [-1, 1, 0]) && goes(UP, [0, 1, -1], [0, 1, -1]), 'U-perm: left, front, right'); }
// Đèn pha means any two equal tiles, so it belongs to PLL 1 only.
need(!/đèn pha/i.test(Kit.still(LESSONS.find(l => l.id === 'oll'))), 'OLL must say 2 ô vàng, not đèn pha');
// What each cluster is said to change and to keep.
{ const s0 = solved(), name = p => (p[1] > 0 ? 'U' : p[1] < 0 ? 'D' : '') + (p[2] > 0 ? 'F' : p[2] < 0 ? 'B' : '') + (p[0] > 0 ? 'R' : p[0] < 0 ? 'L' : '');
  const eff = m => { const e = apply(s0, m), g = {}; s0.forEach((k, i) => { if (k.p.join() !== e[i].p.join() || k.n.join() !== e[i].n.join()) g[name(k.p)] = name(e[i].p); }); return Object.entries(g).map(x => x.join('>')).sort().join(' '); };
  need(eff("R U R' U'").split(' ').length === 7 && eff("R U R' U'").split(' ').filter(x => x[0] === 'D').join() === 'DFR>UFR', 'Sexy Move: 7 pieces, one of them in layer 1');
  need(eff("R U R' U' R' F R2 U' R' U' R U R' F'") === 'UBR>UFR UFR>UBR UL>UR UR>UL', 'T-perm'); need(eff("F R U' R' U' R U R' F' R U R' U' R' F R F'") === 'UB>UL UBL>UFR UFR>UBL UL>UB', 'Y-perm');
  need(eff("R U' R U R U R U' R' U' R2") === 'UF>UR UL>UF UR>UL', 'U-perm'); need(eff("U R U' L' U R' U' L") === 'UBL>UFL UBR>UBL UFL>UBR', 'corner cycle');
  need(eff("R' D' R D").split(' ').filter(x => x[0] === 'U').join() === 'UFR>DFR', 'twist: one piece of the top layer');
  need(eff("U R U' R' U' F' U F").split(' ').filter(x => x[0] !== 'U').join() === 'FR>UB', 'layer 2: only the front right edge leaves the lower layers');
  for (const m of ["F R U R' U' F'", "R U R' U R U2 R'", "R U2 R' U' R U' R'"]) need(eff(m).split(' ').every(x => x[0] === 'U'), 'only the top layer: ' + m); }
// Sune and Anti-Sune: the one corner with yellow on top keeps it, and the other three get it.
for (const [m, from, to] of [["R U R' U R U2 R'", '-1,1,1', '1,1,-1'], ["R U2 R' U' R U' R'", '1,1,-1', '-1,1,1']]) {
  const s0 = solved(), b = apply(s0, inverse(m)), up = s => s.map((k, i) => [k, i]).filter(([k]) => k.c === 'Y' && k.p[0] && k.p[2] && k.p[1] === 1 && k.n[1] === 1);
  // Held with that corner at the front left, the corner on its right tells Sune (yellow in front) from Anti-Sune (yellow on the right).
  const held = m.startsWith('R U R') ? b : apply(b, 'U2'), next = held.find(k => k.c === 'Y' && k.p.join() === '1,1,1');
  need(up(held)[0][0].p.join() === '-1,1,1' && next.n.join() === (m.startsWith('R U R') ? '0,0,1' : '1,0,0'), 'Sune or Anti-Sune: ' + m);
  const kept = up(b); need(kept.length === 1 && kept[0][0].p.join() === from && apply(b, m)[kept[0][1]].p.join() === to && up(apply(b, m)).length === 4, 'one corner stays up: ' + m);
}
// T-perm with a complete bar on the left: the corners come out right on all four sides, and the middle tile of the left side does leave.
{ const TP = "R U R' U' R' F R2 U' R' U' R U R' F'", UP = "R U' R U R U R U' R' U' R2", row = (s, n) => [-1, 0, 1].map(v => s.find(k => k.p.join() === (n[0] ? [n[0], 1, v] : [v, 1, n[2]]).join() && k.n.join() === n.join()).c), four = [[-1, 0, 0], [0, 0, 1], [1, 0, 0], [0, 0, -1]], lit = s => four.filter(n => row(s, n)[0] === row(s, n)[2]);
  let seen = 0; for (const a of ['', 'U', 'U2', "U'"]) for (const b of ['', UP, UP + ' ' + UP]) for (const c of ['', 'U', 'U2', "U'"]) for (const d of ['', UP, UP + ' ' + UP]) { let s = solved(); for (const m of [TP, a, b, c, d]) if (m) s = apply(s, m);
    if (lit(s).length === 1 && lit(s)[0][0] === -1 && new Set(row(s, four[0])).size === 1) { seen++; const e = apply(s, TP); need(lit(e).length === 4 && new Set(row(e, four[0])).size === 2, 'T-perm with a full bar on the left'); } }
  need(seen > 0, 'a full bar was tried'); need(lit(apply(solved(), TP)).length === 1, 'T-perm on finished corners spoils them'); }
// The reason is said once: a lesson with a reason section has no reason line under its formulas.
for (const l of [...BASIC_LESSONS, ...CFOP_LESSONS]) if (l.board && /id="ly-do"/.test(l.body())) for (const c of l.board.groups.flatMap(g => g.items)) need(!c.why || c.say, l.id + '/' + c.id + ': the reason is said twice');
// Both worked examples of the last step end in a solved cube, and every other case carries the turn that brings the next corner.
{ const items = BASIC_LESSONS.find(l => l.id === 'xoay-goc').board.groups.flatMap(g => g.items), whole = e => e.every(k => k.c === e.find(c => c.n.join() === k.n.join() && c.p.join() === k.n.join()).c);
  need(items.filter(c => c.example).length === 2, 'two worked examples');
  for (const c of items) if (c.example) need(whole(apply(c.start, c.moves)) && !whole(c.start), 'the worked example solves the cube: ' + c.id); else need(/ [UD]$/.test(c.moves) && /<strong>xoay [UD]</.test(c.text), 'the turn to the next corner is a key: ' + c.id); }
// After the last key the picture itself shows the yellow cross.
for (const g of YELLOW_CROSS.groups) for (const c of g.items) { const end = apply(c.start, Kit.times(c.moves, c.times)); need(end.filter(k => k.n[1] === 1 && k.p[1] === 1 && k.c === 'Y').length === 5, 'yellow cross: the picture does not end with a cross, ' + c.id); }
// Cases that stand side by side need a few words each, and no two alike.
for (const l of LESSONS) if (l.board && !l.board.pick) for (const g of l.board.groups) if (g.items.length > 1) need(g.items.length < 4 && g.items.every(c => c.short && c.short.length < 28) && new Set(g.items.map(c => c.short)).size === g.items.length, 'side by side: ' + l.id + ' ' + g.name);
// Every lesson except Làm quen is a board, so all of them open with the same layout.
need(LESSONS.every(l => l.id === 'lam-quen' || l.board && l.board.goal && l.board.picture), 'a lesson without a board');
const F = (lesson, id) => { const m = cardsOf[lesson][id]; if (!m) throw new Error('no formula on card ' + lesson + '/' + id); return m; };

/* ---- helpers that only do what the text says ---- */
const rnd = n => Math.floor(Math.random() * n), scramble = () => { let s = solved(); for (let i = 0; i < 30; i++) s = turn(s, 'URFDLB'[rnd(6)] + ['', "'", '2'][rnd(3)]); return s; };
const places = [...new Map(solved().map(k => [k.p.join(), k.p])).values()], edgesAll = places.filter(p => p.filter(Boolean).length === 2), lowCorners = places.filter(p => p.every(Boolean) && p[1] === -1), mids = edgesAll.filter(p => p[1] === 0);
const key = (s, p) => cubie(s, p).map(k => k.c).sort().join(''), centre = (s, n) => sticker(s, n, n), ok = (s, p) => cubie(s, p).every(k => k.c === centre(s, k.n));
const spin = (s, test) => { for (let i = 0; i < 4; i++) { if (test(s)) return s; s = Kit.whole(s, 1); } throw new Error('cannot hold it that way'); };
const topTurn = (s, test) => { for (let i = 0; i < 4; i++) { if (test(s)) return s; s = turn(s, 'U'); } return null; };
const inPlace = (s, p) => key(s, p) === [0, 1, 2].map(a => centre(s, V(a, p[a]))).sort().join('');
const petal = (s, p) => sticker(s, p, P.up) === 'W', seen = {}, hit = k => seen[k] = (seen[k] || 0) + 1;
const topOf = { R: P.topRight, F: P.topFront };

function whiteCross(s) {
  for (let g = 0; topEdges.some(p => !petal(s, p)); g++) {
    if (g > 20) throw new Error('daisy does not end');
    const p = edgesAll.find(p => cubie(s, p).some(k => k.c === 'W') && !petal(s, p)), name = key(s, p), w = cubie(s, p).find(k => k.c === 'W').n;
    const hold = spot => { s = spin(s, t => key(t, spot) === name); };
    let card;
    if (p[1] === 0) { hold(P.slot); card = sticker(s, P.slot, P.front) === 'W' ? 'giua-truoc' : 'giua-phai'; }
    else if (p[1] === -1) { hold(P.bottomFront); card = w[1] === -1 ? 'day' : 'duoi-truoc'; }
    else { hold(P.topFront); card = 'tren-truoc'; }
    hit(card);
    for (const m of split(F('dau-cong-trang', card))) { s = topTurn(s, t => !petal(t, topOf[m[0]])); if (!s) throw new Error('no room for the petal'); s = turn(s, m); }
  }
  for (let i = 0; i < 4; i++) {
    const match = t => topEdges.find(p => petal(t, p) && sticker(t, p, [p[0], 0, p[2]]) === centre(t, [p[0], 0, p[2]]));
    s = topTurn(s, match); const p = match(s);
    s = turn(s, Object.keys(FACE).find(f => V(FACE[f].axis, FACE[f].sign).join() === [p[0], 0, p[2]].join()) + '2');
  }
  if (!bottomEdges.every(p => ok(s, p))) throw new Error('white cross');
  return s;
}
function layerOne(s) {
  for (let g = 0; !lowCorners.every(p => ok(s, p)); g++) {
    if (g > 12) throw new Error('corners do not end');
    const c = topCorners.find(p => cubie(s, p).some(k => k.c === 'W'));
    if (!c) { hit('goc-ket'); s = apply(spin(s, t => !ok(t, P.home) && cubie(t, P.home).some(k => k.c === 'W')), F('tang-1', 'goc-ket')); continue; }
    const name = key(s, c);
    s = spin(s, t => ['W', centre(t, P.front), centre(t, P.right)].sort().join('') === name);
    s = topTurn(s, t => key(t, P.corner) === name);
    const [card, times] = sticker(s, P.corner, P.right) === 'W' ? ['trang-ben-phai', 1] : sticker(s, P.corner, P.up) === 'W' ? ['trang-tren-dinh', 3] : ['trang-phia-truoc', 5];
    hit(card);
    for (let i = 0; i < times; i++) { if (ok(s, P.home)) throw new Error(card + ' needs fewer than ' + times); s = apply(s, F('tang-1', card)); }
    if (!ok(s, P.home)) throw new Error(card);
  }
  return s;
}
function layerTwo(s) {
  for (let g = 0; !mids.every(p => ok(s, p)); g++) {
    if (g > 12) throw new Error('middle layer does not end');
    const e = topEdges.find(p => !cubie(s, p).some(k => k.c === 'Y'));
    if (!e) { hit('canh-ket'); s = apply(spin(s, t => !ok(t, P.slot)), F('tang-2', 'canh-ket')); continue; }
    const name = key(s, e), at = () => topEdges.find(p => key(s, p) === name);
    s = topTurn(s, t => { const p = topEdges.find(p => key(t, p) === name), n = [p[0], 0, p[2]]; return sticker(t, p, n) === centre(t, n); });
    s = spin(s, t => key(t, P.topFront) === name);
    const card = sticker(s, P.topFront, P.up) === centre(s, P.right) ? 'giong-phai' : 'giong-trai';
    hit(card); s = apply(s, F('tang-2', card));
    if (!lowCorners.every(p => ok(s, p))) throw new Error('tầng 2 breaks tầng 1');
  }
  return s;
}
const yellows = s => topEdges.map(p => petalYellow(s, p)).join(''), petalYellow = (s, p) => sticker(s, p, P.up) === 'Y' ? 1 : 0;
const yellowCross = (lesson, [line, el, dot]) => s => {
  const f = F(lesson, line), to = want => { s = topTurn(s, t => yellows(t) === want); if (!s) throw new Error('yellow cross: no ' + want); };
  need(f === F(lesson, el) && f === F(lesson, dot) && f === YELLOW_CROSS.moves, 'yellow cross: one formula');
  const seenNow = yellows(s);
  if (seenNow === '1111') return hit('cong-san'), s;
  if (seenNow === '0000') { hit(dot); s = apply(s, f); to('0011'); s = apply(apply(s, f), f); }
  else if (['0101', '1010'].includes(seenNow)) { hit(line); to('0101'); s = apply(s, f); }
  else { hit(el); to('0011'); s = apply(apply(s, f), f); }
  if (yellows(s) !== '1111') throw new Error('yellow cross from ' + seenNow);
  return s;
};
const matches = s => topEdges.map(p => sticker(s, p, [p[0], 0, p[2]]) === centre(s, [p[0], 0, p[2]]) ? 1 : 0).join(''), count = x => x.split('1').length - 1;
function yellowEdges(s) {
  for (let g = 0; ; g++) {
    if (g > 2) throw new Error('yellow edges take more than 2 rounds');
    s = topTurn(s, t => count(matches(t)) >= 2); if (!s) throw new Error('fewer than 2 matching sides');
    if (matches(s) === '1111') return s;
    const near = !['0101', '1010'].includes(matches(s)), card = near ? 'canh-nhau' : 'doi-dien';
    hit(card); s = apply(spin(s, t => matches(t) === (near ? '0110' : '1010')), F('khop-canh', card));
    if (near && matches(s) !== '1111') throw new Error('canh-nhau is not done in 1');
  }
}
function yellowCorners(s) {
  const good = () => topCorners.filter(p => inPlace(s, p)).length;
  if (good() === 0) { hit('khong-goc'); s = apply(s, F('dua-goc', 'khong-goc')); if (good() !== 1) throw new Error('khong-goc'); }
  if (good() === 1) { hit('mot-goc'); s = spin(s, t => inPlace(t, P.corner)); s = apply(s, F('dua-goc', 'mot-goc')); if (good() !== 4) s = apply(s, F('dua-goc', 'mot-goc')); }
  if (good() !== 4) throw new Error('corners in place: ' + good());
  return s;
}
// Way 1 keeps yellow on top, way 2 turns the cube over and uses Sexy Move. Both follow the cards to the letter, the turn to the next corner included.
const tipped = s => s.map(k => ({ ...k, p: [-k.p[0], -k.p[1], k.p[2]], n: [-k.n[0], -k.n[1], k.n[2]] }));
const lastCorners = way => s => {
  const y = way === 1 ? 1 : -1, face = [0, y, 0], spinner = way === 1 ? 'U' : 'D', here = [1, y, 1], after = way === 1 ? [-1, 1, 1] : [1, -1, -1], corners = [[1, y, 1], [1, y, -1], [-1, y, 1], [-1, y, -1]];
  if (way === 2) s = tipped(s);
  const bad = p => sticker(s, p, face) !== 'Y', left = () => corners.filter(bad).length;
  if (left() === 1) throw new Error('a single twisted corner from a legal scramble');
  let total = 0;
  for (let guard = 0; left() && guard < 20; guard++) {
    if (!bad(here)) { s = turn(s, spinner); continue; }
    const [card, n] = sticker(s, here, P.right) === 'Y' ? [way === 1 ? 'vang-phai' : 'day-phai', 2] : [way === 1 ? 'vang-truoc' : 'day-truoc', 4];
    hit(card); total += n; s = apply(s, F('xoay-goc', card));
    if (bad(after)) throw new Error(card);
  }
  if (![0, 6, 12].includes(total)) throw new Error('step 7 took ' + total);
  for (let i = 0; i < 4 && !s.every(k => k.c === centre(s, k.n)); i++) s = turn(s, spinner);
  return way === 2 ? tipped(s) : s;
};
const finished = s => s.every(k => k.c === centre(s, k.n));

/* ---- F2L: the sheet, then used as a lookup table ---- */
const spot = (s, names) => places.filter(p => names.includes(key(s, p))).flatMap(p => cubie(s, p)).map(k => k.p.join() + k.n.join() + k.c).sort().join('|');
const sheet = new Map(F2L_CASES.map(c => [spot(apply(solved(), inverse(c.moves)), ['GRW', 'GR']), c]));
need(F2L_CASES.length === 41 && sheet.size === 41, 'F2L: 41 different cases, got ' + F2L_CASES.length + '/' + sheet.size);
for (const c of F2L_CASES) {
  const s = apply(solved(), inverse(c.moves));
  need(bottomEdges.every(p => pieceSolved(s, p)) && [[1, -1, -1], [-1, -1, -1], [-1, -1, 1]].every(p => pieceSolved(s, p)) && mids.filter(p => p.join() !== '1,0,1').every(p => pieceSolved(s, p)), 'F2L ' + c.moves + ': touches another place');
  need(["R U R'", "F' U' F", "R U' R'", "F' U F"].includes(split(c.moves).slice(-3).join(' ')), 'F2L ' + c.moves + ': other ending');
  const corner = places.find(p => key(s, p) === 'GRW'), edge = places.find(p => key(s, p) === 'GR'), white = cubie(s, corner).find(k => k.c === 'W').n;
  const group = corner[1] < 0 ? edge[1] === 0 ? 'hai-vien-duoi' : 'goc-duoi' : edge[1] === 0 ? 'canh-duoi' : white[1] === 1 ? 'trang-tren' : split(c.moves).length < 5 ? 'de' : 'trang-mat-ben';
  need(group === c.group, 'F2L ' + c.moves + ': listed under ' + c.group);
}
function f2l(s) {
  const pairDone = t => ok(t, P.home) && ok(t, P.slot);
  for (let pair = 0; pair < 4; pair++) {
    // Take any pair that is not in yet; hold its place at the front right.
    const open = [0, 1, 2, 3].map(i => Kit.whole(s, i)).find(t => !pairDone(t)); if (!open) break;
    s = open;
    const names = [['W', centre(s, P.front), centre(s, P.right)].sort().join(''), [centre(s, P.front), centre(s, P.right)].sort().join('')];
    const mine = t => places.filter(p => names.includes(key(t, p))), front = t => spin(t, x => ['W', centre(x, P.front), centre(x, P.right)].sort().join('') === names[0]);
    const lookup = t => { const f = centre(t, P.front), r = centre(t, P.right); return sheet.get(mine(t).flatMap(p => cubie(t, p)).map(k => k.p.join() + k.n.join() + (k.c === f ? 'G' : k.c === r ? 'R' : k.c)).sort().join('|')); };
    for (let lifts = 0; ; lifts++) {
      if (lifts > 2) throw new Error('F2L: a piece is still stuck after 2 lifts');
      s = front(s);
      const stuck = mine(s).find(p => p[1] < 1 && ![P.home.join(), P.slot.join()].includes(p.join()));
      if (!stuck) break;
      hit('f2l cho-khac');
      const name = key(s, stuck), other = names.find(n => n !== name);
      s = spin(s, t => mine(t).some(p => key(t, p) === name && [P.home.join(), P.slot.join()].includes(p.join())));
      s = topTurn(s, t => { const p = mine(t).find(p => key(t, p) === other); return p[1] < 1 || p[0] === -1; });
      s = apply(s, "R U R'");
    }
    const t = topTurn(s, lookup); if (!t) throw new Error('F2L: no picture for this pair');
    hit('f2l ' + lookup(t).group); s = apply(t, lookup(t).moves);
    if (!pairDone(s)) throw new Error('F2L pair not in');
    if (!bottomEdges.every(p => ok(s, p))) throw new Error('F2L breaks the white cross');
  }
  if (![0, 1, 2, 3].every(i => pairDone(Kit.whole(s, i)))) throw new Error('F2L: a finished pair was disturbed');
  return s;
}
need(/R U R′ để nhấc nó lên/.test(plain(Kit.still(CFOP_LESSONS[0]))) && /viên đó sang bên trái/.test(plain(Kit.still(CFOP_LESSONS[0]))), 'F2L: what to do with a piece in another place');

/* ---- OLL and PLL ---- */
const D6 = { '0,1,0': 'U', '1,0,0': 'R', '-1,0,0': 'L', '0,0,1': 'F', '0,0,-1': 'B' }, code = s => topCorners.map(p => D6[cubie(s, p).find(k => k.c === 'Y').n.join()]).join('');
need(new Set(OLL_CASES.map(c => code(c.seen))).size === 7, 'OLL: 7 different pictures');
// The pictures show the top, the front and one side. Those must be enough for every case in every rotation.
for (const side of ['R', 'L']) {
  const known = {}, visible = s => code(s).split('').map((f, i) => f === 'U' || (f === 'F' && (i === 0 || i === 3)) || (f === side && (side === 'R' ? i < 2 : i > 1)) ? f : '.').join('');
  for (const c of OLL_CASES) for (const t of ['', 'U', 'U2', "U'"]) { const v = visible(apply(c.start, t)); need(!known[v] || known[v] === c.id, 'OLL: picture ' + v + ' fits ' + known[v] + ' and ' + c.id); known[v] = c.id; }
}
function oll(s) {
  if (code(s) === 'UUUU') return s;
  let card; const t = topTurn(s, t => card = OLL_CASES.find(c => code(t) === code(c.seen)));
  if (!t) throw new Error('OLL picture missing for ' + code(s));
  hit('oll ' + card.id);
  s = topTurn(t, t => code(t) === code(card.start)); s = apply(s, F('oll', card.id));
  if (code(s) !== 'UUUU' || yellows(s) !== '1111') throw new Error('OLL ' + card.id);
  return s;
}
const sides = [[P.front, P.right], [P.right, P.back], [P.back, P.left], [P.left, P.front]];
const lamp = (s, n) => { const [a, b] = topCorners.filter(p => dot(p, n) === 1).map(p => sticker(s, p, n)); return a === b; }, faces = [P.front, P.right, P.back, P.left];
function pllCorners(s) {
  const n = faces.filter(f => lamp(s, f)).length;
  if (n === 1) { hit('mot-den-pha'); s = apply(spin(s, t => lamp(t, P.left)), F('pll-goc', 'mot-den-pha')); }
  else if (n === 0) {
    hit('khong-den-pha');
    const twice = apply(s, F('pll-goc', 'mot-den-pha')); need(faces.filter(f => lamp(twice, f)).length === 1, 'PLL: T-perm on a diagonal case must leave one side with lamps');
    s = apply(s, F('pll-goc', 'khong-den-pha'));
  } else if (n !== 4) throw new Error('sides with lamps: ' + n);
  s = topTurn(s, t => topCorners.every(p => ok(t, p))); if (!s) throw new Error('PLL corners');
  return s;
}
function pllEdges(s) {
  const front = t => faces.find(f => centre(t, f) === sticker(t, P.topFront, P.front)), full = t => matches(t);
  const n = count(matches(s)); if (n === 4) return s;
  if (n === 1) {
    s = spin(s, t => matches(t) === '0010');
    const card = front(s) === P.right ? 'u-phai' : 'u-trai'; hit(card); return apply(s, F('pll-canh', card));
  }
  if (n !== 0) throw new Error('matching sides: ' + n);
  if (front(s) === P.back) { hit('doi-dien-nhau'); return apply(s, F('pll-canh', 'doi-dien-nhau')); }
  s = spin(s, t => front(t) === P.right); hit('canh-ben-nhau'); return apply(s, F('pll-canh', 'canh-ben-nhau'));
}

/* ---- the reasons given in the text ---- */
const same = (a, b) => a.every(k => sticker(b, k.p, k.n) === k.c), S = solved(), moved = m => places.filter(p => !pieceSolved(apply(S, m), p)).length;
need(same(apply(S, "R U U' R'"), S) && moved(SEXY) === 7, 'R U R′ U′ changes 7 pieces and leaves 13');
need(same(apply(S, repeat(SEXY, 6)), S), 'six times is back to the start');
{ const t = "R' D' R D", s = apply(S, t); need(same(apply(S, repeat(t, 6)), S) && places.filter(p => p[1] === 1 && !pieceSolved(s, p)).join('|') === P.corner.join(), 'R′ D′ R D touches one piece of the top layer and is back after six times'); }
const sune = "R U R' U R U2 R'", anti = "R U2 R' U' R U' R'";
need(inverse(sune).join(' ') === anti && OLL_CASES.every(c => F('oll', c.id).includes(sune) || F('oll', c.id).includes(anti)), 'OLL uses two clusters');
for (const [m, left, what] of [[sune, P.cornerLeft, 'Sune leaves the corner that starts front left'], [anti, P.cornerBack, 'Anti Sune leaves the corner that starts back right']]) {
  const s = apply(S, m), up = topCorners.filter(p => sticker(s, p, P.up) === 'Y');
  need(up.length === 1 && key(s, up[0]) === key(S, left), what);
}
{ const s = apply(S, sune + ' U'); need(key(s, P.topFront) === key(S, P.topLeft) && key(s, P.topLeft) === key(S, P.topFront) && ok(s, P.topBack) && ok(s, P.topRight), 'Sune and U swap the front and left edges'); }
{ const s = apply(S, F('dua-goc', 'mot-goc')); need(places.filter(p => !pieceSolved(s, p)).length === 3 && key(s, P.corner) === key(S, P.corner), 'corner formula moves 3 corners and keeps the front right one in place'); }
const A = "R U R' U' R' F R F'", B = "F R U' R' U' R U R' F'", T = F('pll-goc', 'mot-den-pha'), Y = F('pll-goc', 'khong-den-pha');
need(same(apply(S, A + ' ' + B), apply(S, T)) && Y === B + ' ' + A, 'T = A B, Y = B A');
for (const h of [A, B]) need(lowerSolved(apply(S, h)) && !places.filter(p => p[1] === 1).every(p => sticker(apply(S, h), p, P.up) === 'Y'), 'half a PLL disturbs the yellow side only');
{ const u = F('pll-canh', 'u-phai'), s = apply(S, u); need(same(apply(S, repeat(u, 3)), S) && same(apply(S, repeat(u, 2)), apply(S, inverse(u))), 'U-perm: 3 times is back, twice is the other way round'); need(ok(s, P.topBack) && key(s, P.topFront) === key(S, P.topLeft) && key(s, P.topRight) === key(S, P.topFront) && key(s, P.topLeft) === key(S, P.topRight), 'U-perm: left → front → right → left'); }

/* ---- random cubes, both ways ---- */
const N = Number(process.env.CUBES) || 600, run = (name, steps) => { let good = 0; for (let i = 0; i < N; i++) { try { if (finished(steps.reduce((s, f) => f(s), scramble()))) good++; } catch (e) { failures.push(name + ': ' + e.message); if (failures.length > 8) break; } } need(good === N, name + ': solved ' + good + '/' + N); return good + '/' + N; };
const basic = run('7 steps', [whiteCross, layerOne, layerTwo, yellowCross('dau-cong-vang', ['duong-thang', 'chu-l', 'cham-giua']), yellowEdges, yellowCorners, lastCorners(1)]), basic2 = run('7 steps, second way', [whiteCross, layerOne, layerTwo, yellowCross('dau-cong-vang', ['duong-thang', 'chu-l', 'cham-giua']), yellowEdges, yellowCorners, lastCorners(2)]);
const cfop = run('CFOP', [whiteCross, f2l, yellowCross('cfop-cong-vang', ['cong-thang', 'cong-l', 'cong-cham']), oll, pllCorners, pllEdges]);
for (const [l, list] of Object.entries(cardsOf)) for (const [id, moves] of Object.entries(list)) if (moves) need(seen[id] || seen['oll ' + id] || id === 'vuong-canh-hoa' || /^vi-du/.test(id), 'card never used: ' + l + '/' + id);
return { lessons: LESSONS.length, basic, basic2, cfop, f2lGroups: Object.fromEntries(Object.entries(seen).filter(([k]) => k.startsWith('f2l'))), failures: [...new Set(failures)] };
`)(process);
console.log(result);
if (result.failures.length) process.exitCode = 1;
