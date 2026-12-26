/* Pictures and page parts shared by every lesson.
   Every picture is drawn from a real cube state in cube-core.js, so it can never show a cube that does not exist. */
(() => {
  const PINK = '#e6006e';
  const P = {
    up: [0, 1, 0], down: [0, -1, 0], front: [0, 0, 1], back: [0, 0, -1], right: [1, 0, 0], left: [-1, 0, 0],
    topFront: [0, 1, 1], topRight: [1, 1, 0], topBack: [0, 1, -1], topLeft: [-1, 1, 0],
    corner: [1, 1, 1], cornerBack: [1, 1, -1], cornerLeft: [-1, 1, 1],
    slot: [1, 0, 1], slotLeft: [-1, 0, 1], home: [1, -1, 1], homeBack: [1, -1, -1], homeLeft: [-1, -1, 1], bottomFront: [0, -1, 1]
  };
  const same3 = (a, b) => a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
  const count = k => k.p.filter(Boolean).length;
  const is = { centre: k => count(k) === 1, edge: k => count(k) === 2, corner: k => count(k) === 3 };
  const at = (...places) => k => places.some(p => same3(k.p, p));
  // Keep the colours the learner must look at, grey out the rest.
  const show = (state, keep) => state.map(k => keep(k) ? k : { ...k, c: 'muted' });

  // y turns the whole cube: the right side comes to the front.
  const whole = (s, q) => s.map(k => ({ ...k, p: rotate(k.p, 1, q * Math.PI / 2).map(Math.round), n: rotate(k.n, 1, q * Math.PI / 2).map(Math.round) }));
  const step = (s, m) => m === 'y' ? whole(s, -1) : m === "y'" ? whole(s, 1) : turn(s, m);
  const run = (s, moves) => split(moves).reduce(step, s);

  /* ---- 3D picture: cubeMarkup() plus pink rings that travel with the pieces ---- */
  const path = pts => 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L');
  const line = (d, w) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="${w + 4}" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${PINK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  // ring: whole pieces. same: tiles being compared, joined by a line.
  function inside({ state, view = [.65, .48], ring = [], same = [], anim = null, bold = 5, labels = false }) {
    const [yaw, pitch] = view;
    const eye = [Math.cos(pitch) * Math.sin(yaw), Math.sin(pitch), Math.cos(pitch) * Math.cos(yaw)], across = norm(crossV([0, 1, 0], eye)), up = crossV(eye, across);
    const project = p => [170 + dot(p, across) * 49, 140 - dot(p, up) * 49];
    const tile = (p, n) => {
      const spin = v => anim && p[anim.axis] === anim.sign ? rotate(v, anim.axis, anim.angle * anim.progress) : v;
      if (dot(spin(n), eye) < .02) return null;
      const axis = n.findIndex(v => v), [a, b] = [0, 1, 2].filter(i => i !== axis);
      return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]) => project(spin(add(add(add(p, mul(n, .5)), V(a, s * .47)), V(b, t * .47)))));
    };
    const middle = pts => [0, 1].map(i => pts.reduce((sum, p) => sum + p[i], 0) / pts.length);
    const box = t => line(path(t) + 'Z', bold);
    const pieces = ring.flatMap(p => p.map((v, i) => v ? V(i, v) : null).filter(Boolean).map(n => tile(p, n))).filter(Boolean);
    const pair = same.map(([p, n]) => tile(p, n)).filter(Boolean), spots = pair.map(middle), last = spots.at(-1);
    let out = '';
    spots.slice(0, -1).forEach(s => {
      const gap = Math.hypot(last[0] - s[0], last[1] - s[1]), point = t => [s[0] + (last[0] - s[0]) * t, s[1] + (last[1] - s[1]) * t];
      if (gap > 66) out += line(path([point(24 / gap), point(1 - 24 / gap)]), 4);
    });
    out += [...pieces, ...pair].map(box).join('');
    if (labels) out += Object.entries(labels).map(([f, name]) => {
      const n = V(FACE[f].axis, FACE[f].sign);
      if (dot(n, eye) < .3) return '';
      const [x, y] = project(mul(n, 1.5));
      return `<text x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}" text-anchor="middle" font-size="17" font-weight="600" fill="#111" stroke="#fff" stroke-width="4" paint-order="stroke">${name}</text>`;
    }).join('');
    return cubeMarkup(state, yaw, pitch, anim) + out;
  }
  /* ---- the last layer as it looks in the hand: what this step is about in full colour, what is finished pale, the rest grey ---- */
  const paint = (s, full, pale = () => false) => s.map(k => full(k) ? k : { ...k, c: pale(k) ? 'pale' : 'muted' });
  const onTop = k => k.p[1] === 1, LAST = {
    // The yellow tiles still on a side are drawn too: they are the ones that come up when the formula is done.
    cross: s => paint(s, k => onTop(k) && k.c === 'Y' && !is.corner(k)),
    yellowCorners: s => paint(s, k => onTop(k) && k.c === 'Y' && is.corner(k), k => onTop(k) && k.c === 'Y'),
    cornerSides: s => paint(s, k => is.centre(k) && k.p[1] < 1 || onTop(k) && is.corner(k) && k.n[1] !== 1, k => onTop(k) && k.n[1] === 1)
  };
  // Pictures of the last layer look down a little more. Seen from the left only when the left side is what counts.
  const HIGH = [.65, .55], FROM_LEFT = [-.65, .55];
  // "Hai đèn pha": the two tiles at the ends of the top row of one side.
  const LAMPS = { F: [[P.cornerLeft, P.front], [P.corner, P.front]], L: [[[-1, 1, -1], P.left], [P.cornerLeft, P.left]] };
  const svg = (inner, label) => `<svg class="cube" viewBox="54 16 232 248" role="img" aria-label="${label}">${inner}</svg>`;
  const cube = (o, label = 'Khối Rubik') => svg(inside(o), label);

  /* ---- words under a formula, so nobody has to remember the letters ---- */
  const WORDS = {
    R: 'phải lên', "R'": 'phải xuống', R2: 'phải 2 lần', L: 'trái xuống', "L'": 'trái lên', L2: 'trái 2 lần',
    U: 'trên qua trái', "U'": 'trên qua phải', U2: 'trên 2 lần', D: 'đáy qua phải', "D'": 'đáy qua trái', D2: 'đáy 2 lần',
    F: 'trước ↻', "F'": 'trước ↺', F2: 'trước 2 lần', B: 'sau ↻', "B'": 'sau ↺', B2: 'sau 2 lần'
  };
  const times = (moves, n = 1) => Array(n).fill(moves).join(' ');
  const nice = moves => split(moves).join(' ').replaceAll("'", '′');
  const words = moves => split(moves).map(m => WORDS[m]).join(', ');
  /* A formula is written in its clusters (assets/formula-patterns.js), each with its own colour and name. */
  const formula = (moves, { spoken = false, pairs = false } = {}) => `<p class="fm">${formulaChunks(moves, pairs).map(c => `<span class="ch${c.tone ? ' k-' + c.tone : ''}"${c.label ? ` data-n="${c.label}"` : ''}>${chunkParts(c).map(x => `<span class="pt">${nice(x.moves.join(' '))}</span>`).join(' ')}</span>`).join(' ')}</p>`
    + (spoken ? `<p class="wd">${words(moves)}</p>` : '');

  /* ---- cubes that turn ---- */
  const TURNERS = [];
  function turner({ start, moves, follow = [], same = [], view = [.65, .48], endView = null, bold = 5 }) {
    const list = split(moves), states = [start];
    list.forEach(m => states.push(step(states.at(-1), m)));
    const ids = follow.map(p => start.findIndex(k => same3(k.p, p)));
    TURNERS.push({ list, states, ids, same, view, endView: endView || view, now: 0, look: view, bold });
    return TURNERS.length - 1;
  }
  const frame = (t, anim = null, spun = 0) => {
    const state = t.states[t.now];
    return inside({ state, view: [t.look[0] + spun, t.look[1]], ring: t.ids.map(i => state[i].p), same: t.now || anim ? [] : t.same, anim, bold: t.bold });
  };
  // Small picture in a card: tap it and it turns in place.
  const tap = (o, label = 'Bấm để xem khối xoay') => {
    const id = turner({ bold: 7, ...o });
    return `<button type="button" class="tap" data-turn="${id}" aria-label="${label}">${svg(frame(TURNERS[id]), '')}<i aria-hidden="true"></i></button>`;
  };
  // Cube next to its explanation. rows: [moves, sentence, shorter way to write the moves]. Tap a sentence and the cube makes just that move.
  const demo = ({ rows, ...o }) => {
    const id = turner({ moves: rows.map(r => r[0]).join(' '), ...o });
    let n = 0;
    return `<div class="demo" data-demo="${id}"><div class="demo-c">${svg(frame(TURNERS[id]), 'Khối Rubik xoay theo lời bên cạnh')}<button type="button" class="play" data-turn="${id}"><i aria-hidden="true"></i><span>Play</span></button></div>
      <div class="demo-r">${rows.map(([m, say, name]) => { const from = n; n += split(m).length; const known = (FORMULA_PATTERNS[rows.map(r => r[0]).join(' ')] || KNOWN_MOVEMENTS).find(c => c.label && c.moves.join(' ') === m); return `<button type="button" data-from="${from}" data-to="${n}"><b${known ? ` class="k-${known.tone}"` : ''}><i aria-hidden="true"></i>${name || nice(m)}${known ? ` <em>${known.label}</em>` : ''}</b><span>${say}</span></button>`; }).join('')}</div></div>`;
  };

  /* ---- page parts ---- */
  const p = text => `<p>${text}</p>`;
  const note = text => `<p class="note">${text}</p>`;
  /* What a cluster is for: its purpose, when to use it, what it changes, what it leaves alone. Same questions for every cluster; the demo below the card shows how. */
  const use = ({ moves, name, pic, de, khi, doi, giu }) => `<div class="use"><h3>${name}</h3>${formula(moves)}${pic}<dl>${[['Để làm gì', de], ['Khi nào dùng', khi], ['Đổi cái gì', doi], ['Giữ cái gì', giu]].filter(x => x[1]).map(([q, a]) => `<dt>${q}</dt><dd>${a}</dd>`).join('')}</dl></div>`;
  // The top layer seen from above with an arrow for every piece that goes somewhere else. The arrows are read off the cube.
  const arrows = (moves, only = () => true) => {
    const s = solved(), end = apply(s, moves), go = new Map();
    s.forEach((k, i) => { const a = k.p, b = end[i].p; if (a[1] === 1 && b[1] === 1 && !same3(a, b) && only(a)) go.set(a.join(), b); });
    const X = v => 60 + v[0] * 32, Y = v => 60 + v[2] * 32, cells = [-1, 0, 1].flatMap(z => [-1, 0, 1].map(x => `<rect x="${45 + x * 32}" y="${45 + z * 32}" width="30" height="30" rx="4" fill="${go.has([x, 1, z].join()) ? COL.Y : '#dfe2e6'}"/>`)).join('');
    const drawn = [...go].map(([a, b]) => {
      const f = a.split(',').map(Number), dx = X(b) - X(f), dy = Y(b) - Y(f), n = Math.hypot(dx, dy), u = [dx / n, dy / n], gap = String(go.get(b.join())) === a ? 13 : 5, x1 = X(f) + u[0] * gap, y1 = Y(f) + u[1] * gap, x2 = X(b) - u[0] * 6, y2 = Y(b) - u[1] * 6;
      const line = `M${x1} ${y1}L${x2 - u[0] * 5} ${y2 - u[1] * 5}`;
      return [`<path d="${line}" stroke="#fff" stroke-width="7"/>`, `<path d="${line}" stroke="${PINK}" stroke-width="3"/>`, `<path d="M${x2} ${y2}l${-u[0] * 10 - u[1] * 6} ${-u[1] * 10 + u[0] * 6}l${u[1] * 12} ${-u[0] * 12}z" fill="${PINK}"/>`];
    });
    // Heads go on last, so a two-way arrow shows both.
    const lines = [0, 1, 2].map(n => drawn.map(d => d[n]).join('')).join('');
    return `<svg class="arrows" viewBox="8 8 104 122" role="img" aria-label="Tầng trên nhìn từ trên xuống, mũi tên chỉ chỗ viên sẽ tới"><g fill="none">${cells}${lines}</g><text x="60" y="126" text-anchor="middle" font-size="12" fill="currentColor">phía trước</text></svg>`;
  };
  // The two things that ruin the cube when missed stand out: how to hold it, and how many times to do a formula.
  const loud = c => {
    const held = c.text.replace(/(^|\. )((?:Cầm|Để) (?!sao).*?)(?=, làm |\.|$)/g, '$1<strong>$2</strong>');
    return c.times > 1 ? held.replace(/(Làm|làm) \d lần( liền)?/, '<strong>$&</strong>') : held;
  };
  // Only the pieces a cluster touches keep their colours.
  const touched = moves => { const s = solved(), end = apply(s, moves), hit = new Set(s.filter((k, i) => !same3(k.p, end[i].p) || !same3(k.n, end[i].n)).map(k => k.p.join())); return show(s, k => hit.has(k.p.join())); };
  const fig = (picture, text = '', kind = '') => `<figure${kind ? ` class="${kind}"` : ''}>${picture}${text ? `<figcaption>${text}</figcaption>` : ''}</figure>`;
  const figs = (...list) => `<div class="figs">${list.join('')}</div>`;
  // title, or [address, title] when something links straight to this part
  const part = (title, ...body) => { const [id, name] = Array.isArray(title) ? title : ['', title]; return `<section class="part"${id ? ` id="${id}"` : ''}><h2>${name}</h2>${body.join('')}</section>`; };
  const aside = (picture, ...body) => `<div class="aside">${picture}<div>${body.join('')}</div></div>`;
  // One situation: what it looks like, how to hold it, what to turn, and why that works.
  // A long formula gets the full width under the picture, so it does not break into scraps on a phone.
  const card = ({ id, title, pic = '', hold = '', moves = null, spoken = false, extra = '', why = '', more = '' }) => {
    const f = moves ? formula(moves, { spoken }) : '', long = pic && split(moves || '').length > 7;
    return `<article class="card" id="${id}"><h3>${title}</h3><div class="card-b${pic ? '' : ' plain'}">${pic}<div>${hold ? p(hold) : ''}${long ? '' : f}</div></div>${long ? f : ''}${extra}${why ? `<p class="why"><strong>Vì sao?</strong> ${why}</p>` : ''}${more ? p(more) : ''}</article>`;
  };
  // Pictures joined by what was done between them.
  const strip = list => `<div class="strip${list.length > 5 ? ' long' : ''}">${list.map((x, i) => i % 2 ? `<span>${x}<br>→</span>` : `<div>${x}</div>`).join('')}</div>`;
  // Four sides at once: a small view from above next to the words that say what to see in it.
  const sides = (flat, text) => `<div class="sides">${flat}<p>${text}</p></div>`;
  const find = (...body) => `<section class="part" id="tim">${body.join('')}</section>`;
  const done = (...body) => `<section class="part done"><h2>Xong chưa?</h2>${body.join('')}</section>`;

  const start = (stepId, id) => METHODS.flatMap(m => m.steps).find(s => s.id === stepId && s.cases.some(c => c.id === id)).cases.find(c => c.id === id).start;
  const caseMoves = id => METHODS.flatMap(m => m.steps).flatMap(s => s.cases).find(c => c.id === id).moves.join(' ');

  // A lesson as one plain page. Lessons with a board (assets/board.js) list their cases as cards here.
  const still = l => {
    if (!l.board) return l.body();
    const cases = l.sheet ? l.sheet() : l.board.groups.flatMap(g => g.items).map(c => card({ id: c.id, title: c.title, hold: loud(c), moves: c.print || c.moves, spoken: c.spoken, why: c.why, pic: cube({ state: c.start, view: c.view, same: c.same, ring: c.follow }, ''), extra: c.flat ? sides(c.flat(c.raw, true), 'Cùng khối đó, nhìn từ trên.') : '' })).join('');
    return `<section class="part"><h2>Mục tiêu</h2>${aside(l.board.picture(), p(l.board.goal))}</section>${l.board.before?.() || ''}${find('<h2>Các trường hợp</h2>', l.board.how ? p(l.board.how) : '', cases)}${l.body()}`;
  };

  globalThis.Kit = { still, times, loud, use, arrows, touched, P, PINK, same3, is, at, show, whole, step, run, inside, svg, cube, WORDS, nice, words, formula, TURNERS, turner, frame, tap, demo, p, note, fig, figs, part, aside, card, strip, sides, LAST, LAMPS, HIGH, FROM_LEFT, find, done, start, caseMoves };
})();
