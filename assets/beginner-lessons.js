/* The seven Cơ bản lessons as the learner reads them (approved December 24, 2026).
   One shape: goal in two pictures → numbered steps → situations with "trước / sau" → what to do when stuck.
   Practice mode still runs on lesson-data.js; every cube state drawn here is checked in tests/beginner-lessons.cjs. */

const BL = {
  up: [0, 1, 0], down: [0, -1, 0], front: [0, 0, 1], back: [0, 0, -1], right: [1, 0, 0], left: [-1, 0, 0],
  // Places in the top layer, then the middle and bottom places at front right.
  topFront: [0, 1, 1], topRight: [1, 1, 0], topBack: [0, 1, -1], topLeft: [-1, 1, 0],
  corner: [1, 1, 1], cornerBack: [1, 1, -1], slot: [1, 0, 1], slotLeft: [-1, 0, 1], home: [1, -1, 1], bottomFront: [0, -1, 1]
};
const blSame = (a, b) => a.join() === b.join();
const blFaces = k => k.p.filter(v => v !== 0).length;
const blCentre = k => blFaces(k) === 1, blEdge = k => blFaces(k) === 2, blCorner = k => blFaces(k) === 3;
const blTimes = (formula, n) => Array(n).fill(formula).join(' ');
const blFollow = (state, place, moves) => {
  const tagged = state.map((k, i) => ({ ...k, i })), id = tagged.find(k => blSame(k.p, place)).i;
  return apply(tagged, moves).find(k => k.i === id).p;
};
// Turn the whole cube upside down, front stays in front: the white side becomes visible.
const blFlip = state => state.map(k => ({ ...k, p: [-k.p[0], -k.p[1], k.p[2]], n: [-k.n[0], -k.n[1], k.n[2]] }));

/* ---- cube states, all made by turning real cubes ---- */
function beginnerStates(id) {
  const start = name => METHODS[0].steps.find(s => s.id === id).cases.find(c => c.id === name).start, S = solved();
  if (id === 'white-cross') {
    const middle = apply(S, 'R'), side = apply(S, 'R F'), busy = apply(S, 'R B2 U'), daisyDone = apply(S, 'F2 R2 B2 L2');
    return { middle, middleUp: apply(middle, 'R'), bottom: S, bottomUp: apply(S, 'F2'), side, sideNext: apply(side, "F'"),
      busy, free: apply(busy, 'U'), daisyDone, unmatched: apply(daisyDone, "U'"), oneDown: apply(daisyDone, 'F2'), wrong: apply(S, 'D') };
  }
  if (id === 'white-corners') {
    const one = start('corner-1'), stuck = apply(whiteCornerGoal, blTimes(sexy, 2));
    return { one, three: start('corner-3'), five: start('corner-5'), away: apply(one, "U'"), stuck, stuckUp: apply(stuck, sexy), stuckPlace: blFollow(stuck, BL.home, sexy) };
  }
  if (id === 'middle') {
    // U2 only turns the yellow edge with its yellow tile on the side towards the learner.
    const stuck = apply(start('eject'), 'U2');
    return { right: start('right'), left: start('left'), unmatched: apply(start('right'), "U'"), stuck, stuckUp: apply(stuck, right), stuckPlace: blFollow(stuck, BL.slot, right) };
  }
  if (id === 'yellow-cross') return { dot: start('dot'), L: start('L'), line: start('line'), done: apply(start('line'), cross) };
  if (id === 'yellow-edges') {
    const adjacent = start('adjacent'), opposite = start('opposite');
    return { adjacent, done: apply(adjacent, edges), opposite, oppositeNext: apply(apply(opposite, edges), "U'") };
  }
  if (id === 'yellow-corners') {
    const one = start('one'), none = start('none'), noneNext = apply(none, corners);
    return { one, done: apply(one, corners), none, noneNext, place: topCorners[cornerMatches(noneNext).indexOf('1')] };
  }
  const first = start('finish'), firstDone = apply(first, blTimes(twist, 2)), second = apply(firstDone, 'U'), secondDone = apply(second, blTimes(twist, 4));
  return { first, firstDone, second, secondDone, done: apply(secondDone, "U'") };
}

/* ---- pictures: cubeMarkup() plus pink rings, arrows and the turn arrow ---- */
const BL_PINK = '#e6006e';
function blLens(yaw, pitch) { // the same camera as cubeMarkup()
  const eye = [Math.cos(pitch) * Math.sin(yaw), Math.sin(pitch), Math.cos(pitch) * Math.cos(yaw)], across = norm(crossV([0, 1, 0], eye)), up = crossV(eye, across);
  return { eye, project: p => [170 + dot(p, across) * 49, 140 - dot(p, up) * 49] };
}
const blPath = points => 'M' + points.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L');
const blLine = (d, width) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="${width + 5}" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${BL_PINK}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
function blHead(tip, from, size, colour) {
  const a = Math.atan2(tip[1] - from[1], tip[0] - from[0]), wing = t => [tip[0] - size * Math.cos(a + t), tip[1] - size * Math.sin(a + t)];
  return `<path d="${blPath([tip, wing(.55), wing(-.55)])}Z" fill="${colour}" stroke="#fff" stroke-width="3" stroke-linejoin="round" paint-order="stroke"/>`;
}
// ring: whole pieces · tiles: single tiles · same: tiles to compare, joined by a line · point: ring plus arrow · turn: the top layer turns left.
function blPicture({ state, yaw = .65, ring = [], tiles = [], same = [], point = [], turn = false }) {
  const pitch = .48, { eye, project } = blLens(yaw, pitch);
  const tile = (p, n) => {
    if (dot(n, eye) < .02) return null;
    const axis = n.findIndex(v => v), [a, b] = [0, 1, 2].filter(i => i !== axis);
    return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]) => project(add(add(add(p, mul(n, .5)), V(a, s * .47)), V(b, t * .47))));
  };
  const piece = p => p.map((v, i) => v ? V(i, v) : null).filter(Boolean).map(n => tile(p, n)).filter(Boolean);
  const middle = points => [0, 1].map(i => points.reduce((sum, p) => sum + p[i], 0) / points.length);
  const box = t => blLine(blPath(t) + 'Z', 5);
  let out = '';
  const compared = same.map(([p, n]) => tile(p, n)).filter(Boolean), spots = compared.map(middle), last = spots.at(-1);
  spots.slice(0, -1).forEach(s => { // the line stops at the rings, so it never covers a colour
    const gap = Math.hypot(last[0] - s[0], last[1] - s[1]), at = t => [s[0] + (last[0] - s[0]) * t, s[1] + (last[1] - s[1]) * t];
    if (gap > 66) out += blLine(blPath([at(24 / gap), at(1 - 24 / gap)]), 4);
  });
  out += [...ring, ...point].flatMap(piece).map(box).join('') + tiles.map(([p, n]) => tile(p, n)).filter(Boolean).map(box).join('') + compared.map(box).join('');
  for (const p of point) {
    const [x, y] = middle(piece(p).flat()), far = Math.hypot(x - 170, y - 140), away = [(x - 170) / far * .6, -.9];
    const tip = [x + away[0] * 34, y + away[1] * 34], tail = [x + away[0] * 76, y + away[1] * 76];
    out += blLine(blPath([tail, [tip[0] + away[0] * 10, tip[1] + away[1] * 10]]), 8) + blHead(tip, tail, 24, BL_PINK);
  }
  if (turn) {
    const from = project([1.25, 1, 1.56]), tip = project([-1.25, 1, 1.56]), length = Math.hypot(tip[0] - from[0], tip[1] - from[1]);
    const d = blPath([from, [tip[0] - (tip[0] - from[0]) / length * 16, tip[1] - (tip[1] - from[1]) / length * 16]]);
    out += `<path d="${d}" fill="none" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#111" stroke-width="10" stroke-linecap="round"/>${blHead(tip, from, 30, '#111')}`;
  }
  return `<svg class="bl-cube" viewBox="44 0 252 272" aria-hidden="true">${cubeMarkup(state, yaw, pitch)}${out}</svg>`;
}

/* ---- page parts ---- */
const blShow = (state, keep) => state.map(k => keep(k) ? k : { ...k, c: 'muted' });
const blFigure = (picture, title, text = '', kind = '', tryCase = -1) => `<figure${kind ? ` class="bl-${kind}"` : ''}>${typeof picture === 'string' ? picture : blPicture(picture)}<figcaption><strong>${title}</strong>${text}${tryCase < 0 ? '' : blTry(tryCase)}</figcaption></figure>`;
const blTry = i => `<button type="button" class="bl-try" data-f2l-practice="${i}">Xoay thử trên khối 3D</button>`;
const blPair = (...figures) => `<div class="bl-pair">${figures.join('')}</div>`;
const blFormula = formula => `<p class="f2l-formula">${formulaPatternHTML(formula, esc, true)}</p>`;
const blSection = (n, title, ...parts) => `<section class="bl-step"><h2 data-n="${n}">${title}</h2>${parts.join('')}</section>`;
const blCase = (title, i, ...parts) => `<div class="bl-case"${i < 0 ? '' : ` data-lesson-case="${i}"`}><h3>${title}</h3>${parts.join('')}</div>`;
const blText = text => `<p>${text}</p>`, blNote = text => `<p class="bl-note">${text}</p>`;

const BEGINNER_TITLES = {
  'white-cross': 'Dấu cộng trắng', 'white-corners': 'Tầng trắng', middle: 'Tầng giữa', 'yellow-cross': 'Dấu cộng vàng',
  'yellow-edges': 'Khớp cạnh vàng', 'yellow-corners': 'Đưa góc vàng về đúng chỗ', finish: 'Xoay góc vàng'
};

const BEGINNER_PAGES = {
  'white-cross'(s) {
    const only = (state, ...places) => blShow(state, k => blCentre(k) || places.some(p => blSame(k.p, p)));
    const petals = state => blShow(state, k => blCentre(k) || blEdge(k) && k.p[1] === 1);
    const below = state => blFlip(blShow(state, k => blCentre(k) || blEdge(k) && k.p[1] === -1));
    return blPair(
      blFigure({ state: petals(s.daisyDone) }, 'Làm trước', 'Bông hoa: 4 cánh trắng quanh ô tâm vàng'),
      blFigure({ state: below(solved()) }, 'Làm sau', 'Dấu cộng trắng, mặt bên cũng khớp màu. Hình này lật ngược khối lại.'))
    + blSection(1, 'Tìm viên cạnh có màu trắng',
      blText('Cầm mặt vàng ở trên. Đưa từng viên lên quanh ô tâm vàng, ô trắng nằm trên đỉnh.'),
      blCase('Viên nằm ở tầng giữa', 0, blPair(
        blFigure({ state: only(s.middle, BL.slot), ring: [BL.slot] }, 'Trước', 'Ô trắng ở mặt trước, nên xoay mặt phải'),
        blFigure({ state: only(s.middleUp, BL.topRight), ring: [BL.topRight] }, 'Sau', 'Viên lên tới tầng trên')),
        blFormula('R'), blNote('Ngược lại, ô trắng ở mặt phải thì xoay mặt trước: F′.'), blTry(0)),
      blCase('Viên ở tầng dưới, ô trắng nằm ở mặt dưới (D)', -1, blPair(
        blFigure({ state: blFlip(only(s.bottom, BL.bottomFront)), ring: [BL.topFront] }, 'Trước', 'Hình này lật ngược khối lại cho dễ thấy'),
        blFigure({ state: only(s.bottomUp, BL.topFront), ring: [BL.topFront] }, 'Sau', 'Xoay mặt đó nửa vòng')), blFormula('F2')),
      blCase('Viên ở tầng trên hoặc dưới, ô trắng nằm ở mặt bên', -1, blPair(
        blFigure({ state: only(s.side, BL.bottomFront), ring: [BL.bottomFront] }, 'Trước', 'Xoay mặt có ô trắng một nước'),
        blFigure({ state: only(s.sideNext, BL.slot), ring: [BL.slot] }, 'Sau', 'Viên vào tầng giữa. Làm tiếp như ở trên.')), blFormula("F'")))
    + blSection(2, 'Chỗ sắp đưa lên phải trống',
      blText('Chỗ đó đã có cánh hoa thì xoay tầng trên (U) cho cánh hoa qua chỗ khác.'), blPair(
        blFigure({ state: only(s.busy, BL.topRight, BL.slot), point: [BL.topRight] }, 'Chưa trống', 'Đưa viên kia lên thì cánh hoa này bị đẩy đi mất', 'no'),
        blFigure({ state: only(s.free, BL.topFront, BL.slot), point: [BL.topFront] }, 'Trống rồi', 'Cánh hoa đã né qua một bên', 'ok')))
    + blSection(3, 'Khớp màu rồi đưa xuống',
      blText('Đủ 4 cánh hoa thì làm từng cánh. So màu ở mặt bên của cánh hoa với ô tâm ngay dưới nó.'),
      `<div data-lesson-case="1">${blPair(
        blFigure({ state: petals(s.unmatched), same: [[BL.topRight, BL.right], [BL.right, BL.right]], turn: true }, 'Chưa khớp', 'Xanh lá nằm trên ô tâm đỏ. Xoay tầng trên.', 'no'),
        blFigure({ state: petals(s.daisyDone), same: [[BL.topFront, BL.front], [BL.front, BL.front]] }, 'Khớp', 'Xoay nửa vòng mặt này', 'ok'))}</div>`,
      blFormula('F2'), blPair(
        blFigure({ state: blFlip(only(s.oneDown, BL.bottomFront)), ring: [BL.topFront] }, 'Xong một cánh', 'Lật ngược khối lại xem: viên nằm cạnh ô tâm trắng')), blTry(1))
    + blSection(4, 'Bị lệch thì sao?', blText('Có dấu cộng trắng mà mặt bên chưa khớp màu thì chưa xong.'), blPair(
        blFigure({ state: below(s.wrong), same: [[BL.topFront, BL.front], [BL.front, BL.front]] }, 'Lệch', 'Hai ô này khác màu. Hình này lật ngược khối lại.', 'no')),
      blNote('Xoay nửa vòng mặt đó để đưa viên lên lại. Rồi làm lại số 3.'))
    + blText('Cả 4 mặt bên đều khớp với dấu cộng là xong.');
  },

  'white-corners'(s) {
    const view = (state, ...places) => blShow(state, k => blCentre(k) || blEdge(k) && k.p[1] === -1 || places.some(p => blSame(k.p, p))), S = solved();
    return blPair(
      blFigure({ state: view(S) }, 'Đang có', 'Dấu cộng trắng ở dưới'),
      blFigure({ state: blShow(S, k => blCentre(k) || k.p[1] === -1), ring: [BL.home] }, 'Cần có', 'Thêm 4 viên góc, như viên được khoanh'))
    + blSection(1, 'Tìm viên góc có màu trắng', blText('Cầm mặt trắng ở dưới. Chỉ tìm ở tầng trên (U).'), blPair(
        blFigure({ state: view(S, BL.corner), ring: [BL.corner] }, 'Không có trắng', 'Để đó', 'no'),
        blFigure({ state: view(s.one, BL.corner), ring: [BL.corner] }, 'Có trắng', 'Lấy viên này', 'ok')))
    + blSection(2, 'Đưa nó về ngay trên chỗ của nó',
      blText('Xem hai màu còn lại của góc, trong hình là xanh lá và đỏ. Cầm cho hai mặt có hai màu đó nằm phía trước và bên phải.'), blPair(
        blFigure({ state: view(s.away, BL.cornerBack), ring: [BL.cornerBack], turn: true }, 'Chưa tới', 'Xoay tầng trên để đưa nó ra trước', 'no'),
        blFigure({ state: view(s.one, BL.corner), ring: [BL.corner], tiles: [[BL.front, BL.front], [BL.right, BL.right]] }, 'Tới rồi', 'Nằm giữa xanh lá và đỏ', 'ok')))
    + blSection(3, 'Lặp 4 nước này tới khi góc vào đúng', blFormula(sexy), blPair(
        blFigure({ state: view(s.one, BL.corner), ring: [BL.corner] }, 'Trắng bên phải', 'Làm 1 lần', '', 0),
        blFigure({ state: view(s.three, BL.corner), ring: [BL.corner] }, 'Trắng trên đỉnh', 'Làm 3 lần', '', 1),
        blFigure({ state: view(s.five, BL.corner), ring: [BL.corner] }, 'Trắng phía trước', 'Làm 5 lần', '', 2),
        blFigure({ state: view(S, BL.home), ring: [BL.home] }, 'Vào đúng', 'Hai màu khớp với hai bên, trắng nằm ở mặt dưới', 'ok')),
      blNote('Quên đếm cũng không sao. Làm đủ 4 nước rồi nhìn, thấy giống hình cuối thì dừng.'))
    + blSection(4, 'Bị kẹt thì sao?',
      blText('Tầng trên hết góc trắng, mà tầng dưới còn góc sai màu. Cầm góc sai như trong hình, làm 4 nước một lần để đẩy nó lên.'), blPair(
        blFigure({ state: view(s.stuck, BL.home), ring: [BL.home] }, 'Trước', 'Góc này nằm đúng chỗ mà lệch màu', 'no'),
        blFigure({ state: view(s.stuckUp, s.stuckPlace), ring: [s.stuckPlace] }, 'Sau', 'Nó đã lên tầng trên. Quay lại số 1.', 'ok')), blFormula(sexy))
    + blText('Làm lại từ số 1 cho đủ 4 góc. Vậy là xong tầng trắng.');
  },

  middle(s) {
    const base = k => blCentre(k) || k.p[1] === -1, S = solved();
    const only = (state, ...places) => blShow(state, k => base(k) || places.some(p => blSame(k.p, p)));
    const compare = side => [[BL.topFront, BL.up], [side, side]];
    return blPair(
      blFigure({ state: blShow(S, base) }, 'Đang có', 'Xong tầng trắng'),
      blFigure({ state: blShow(S, k => base(k) || k.p[1] === 0), ring: [BL.slot] }, 'Cần có', 'Thêm 4 viên cạnh, như viên được khoanh'))
    + blSection(1, 'Tìm viên cạnh không có vàng', blText('Chỉ tìm ở tầng trên (U).'), blPair(
        blFigure({ state: only(s.unmatched, BL.topFront), point: [BL.topFront] }, 'Có vàng', 'Để đó', 'no'),
        blFigure({ state: only(s.unmatched, BL.topRight), point: [BL.topRight] }, 'Không có vàng', 'Lấy viên này', 'ok')))
    + blSection(2, 'Xoay tầng trên cho khớp màu', blText('So màu ở mặt bên của viên đó với ô tâm ngay dưới nó.'), blPair(
        blFigure({ state: only(s.unmatched, BL.topRight), same: [[BL.topRight, BL.right], [BL.right, BL.right]], turn: true }, 'Chưa khớp', 'Xanh lá nằm trên ô tâm đỏ. Xoay tiếp.', 'no'),
        blFigure({ state: only(s.right, BL.topFront), same: [[BL.topFront, BL.front], [BL.front, BL.front]] }, 'Khớp', 'Xanh lá nằm trên ô tâm xanh lá', 'ok')),
      blNote('Khớp rồi thì cầm mặt đó quay về phía bạn.'))
    + blSection(3, 'Nhìn màu trên đỉnh của nó', blText('Màu đó giống ô tâm bên nào thì đưa viên cạnh qua bên đó.'),
      blCase('Giống bên phải (R)', 0, blPair(
        blFigure({ state: only(s.right, BL.topFront), same: compare(BL.right) }, 'Trước', 'Đỉnh màu đỏ, bên phải cũng đỏ'),
        blFigure({ state: only(S, BL.slot), ring: [BL.slot] }, 'Sau', 'Viên cạnh đã vào chỗ')), blFormula(right), blTry(0)),
      blCase('Giống bên trái (L)', 1, blNote('Hai hình này nhìn từ bên trái.'), blPair(
        blFigure({ state: only(s.left, BL.topFront), same: compare(BL.left), yaw: -.65 }, 'Trước', 'Đỉnh màu cam, bên trái cũng cam'),
        blFigure({ state: only(S, BL.slotLeft), ring: [BL.slotLeft], yaw: -.65 }, 'Sau', 'Viên cạnh đã vào chỗ')), blFormula(left), blTry(1)),
      blNote('Giữa chừng tầng trắng bị lệch. Cứ làm hết 8 nước, nó tự về lại.'))
    + blSection(4, 'Bị kẹt thì sao?', `<div data-lesson-case="2">${blText('Viên cạnh nào ở tầng trên cũng có vàng, mà tầng giữa vẫn còn viên sai màu. Cầm viên sai như trong hình, làm công thức bên phải một lần để đẩy nó lên.')}</div>`, blPair(
        blFigure({ state: blShow(s.stuck, k => base(k) || blEdge(k) && k.p[1] === 1 || blSame(k.p, BL.slot)), ring: [BL.slot] }, 'Trước', 'Viên này nằm đúng chỗ mà ngược màu', 'no'),
        blFigure({ state: only(s.stuckUp, s.stuckPlace), ring: [s.stuckPlace] }, 'Sau', 'Nó đã lên tầng trên. Quay lại số 1.', 'ok')), blFormula(right), blTry(2))
    + blText('Làm lại từ số 1 cho đến khi đủ 4 viên. Vậy là xong tầng giữa.');
  },

  'yellow-cross'(s) {
    const low = k => blCentre(k) || k.p[1] < 1, top = state => topDiagram(state, 'yellow-edges');
    return blPair(
      blFigure({ state: blShow(solved(), low) }, 'Đang có', 'Xong hai tầng dưới'),
      blFigure({ state: blShow(s.done, k => low(k) || blEdge(k) && k.n[1] === 1), tiles: topEdges.map(p => [p, BL.up]) }, 'Cần có', '4 ô được khoanh đều vàng'))
    + blSection(1, 'Nhìn 4 ô quanh ô tâm vàng', blText('Bỏ qua 4 ô ở góc, vàng hay không cũng kệ.'))
    + blSection(2, 'Giống hình nào thì cầm như hình đó', blText('Hình nhìn từ trên xuống. Xoay tầng trên (U) cho giống hình.'), blPair(
        blFigure(top(s.dot), 'Một chấm', 'Cầm sao cũng được', '', 0),
        blFigure(top(s.L), 'Chữ L', 'Nằm phía sau và bên trái', '', 1),
        blFigure(top(s.line), 'Đường ngang', 'Nằm từ trái sang phải', '', 2),
        blFigure(top(s.done), 'Dấu cộng', 'Xong rồi, dừng lại', 'ok')))
    + blSection(3, 'Làm công thức một lần', blFormula(cross), blText('Mỗi lần làm, hình đổi sang hình kế tiếp:'),
      '<p><strong>Một chấm → Chữ L → Đường ngang → Dấu cộng</strong></p>',
      blNote('Sau mỗi lần thì nhìn lại, cầm cho giống hình ở số 2, rồi làm tiếp.'))
    + blSection(4, 'Đếm ra 1 hoặc 3 ô vàng?', blText('Đếm lại một lần nữa. Vẫn vậy thì khối từng bị tháo ra và lắp sai một viên. Phải lắp lại viên đó mới giải được.'));
  },

  'yellow-edges'(s) {
    const view = state => blShow(state, k => blCentre(k) || k.p[1] < 1 || blEdge(k));
    const sides = (...pairs) => pairs.flatMap(([p, n]) => [[p, n], [n, n]]);
    const F = [BL.topFront, BL.front], R = [BL.topRight, BL.right], B = [BL.topBack, BL.back], L = [BL.topLeft, BL.left];
    return blPair(
      blFigure({ state: view(s.adjacent), yaw: -.65, tiles: sides(F, L) }, 'Đang có', 'Có dấu cộng vàng, mặt bên còn lệch màu'),
      blFigure({ state: view(s.done), tiles: sides(F, R) }, 'Cần có', 'Cả 4 mặt bên đều khớp'))
    + blSection(1, 'Xem mặt nào đã khớp', blText('Ở mỗi mặt bên, so ô giữa hàng trên với ô tâm ngay dưới nó.'), blPair(
        blFigure({ state: view(s.adjacent), tiles: sides(F) }, 'Chưa khớp', 'Hai ô khác màu', 'no'),
        blFigure({ state: view(s.adjacent), tiles: sides(R) }, 'Khớp', 'Hai ô cùng màu', 'ok')))
    + blSection(2, 'Xoay tầng trên tới khi có 2 mặt khớp', blText('Xoay từng nước, mỗi lần đếm lại 4 mặt. Cả 4 mặt đều khớp thì bước này xong rồi.'))
    + blSection(3, 'Hai mặt khớp nằm ở đâu?',
      blCase('Nằm cạnh nhau', 0, blText('Cầm cho hai mặt đã khớp nằm bên phải và phía sau.'), blPair(
        blFigure({ state: view(s.adjacent), yaw: -.65, tiles: sides(F, L) }, 'Nhìn từ trước', 'Mặt trước và mặt trái chưa khớp', 'no'),
        blFigure({ state: view(s.adjacent), yaw: 2.2, tiles: sides(R, B) }, 'Nhìn từ sau', 'Mặt phải và mặt sau đã khớp', 'ok')),
        blFormula(edges), blNote('Làm hết 8 nước là cả 4 mặt đều khớp.'), blTry(0)),
      blCase('Nằm đối diện nhau', 1, blText('Cầm cho hai mặt đã khớp nằm phía trước và phía sau. Làm công thức trên một lần.'), blPair(
        blFigure({ state: view(s.opposite), tiles: sides(F, R) }, 'Trước', 'Mặt trước khớp, mặt phải chưa khớp'),
        blFigure({ state: view(s.oppositeNext), tiles: sides(F, R) }, 'Sau', 'Xoay tầng trên, đếm lại: 2 mặt khớp đã nằm cạnh nhau', 'ok')),
        blNote('Giờ làm tiếp như phần “Nằm cạnh nhau”.'), blTry(1)),
      blNote('Giữa chừng hai tầng dưới bị lệch. Cứ làm hết công thức, chúng tự về lại.'));
  },

  'yellow-corners'(s) {
    const view = (state, ...places) => blShow(state, k => blCentre(k) || k.p[1] < 1 || blEdge(k) || places.some(p => blSame(k.p, p)));
    const three = [[BL.up, BL.up], [BL.front, BL.front], [BL.right, BL.right]];
    return blPair(
      blFigure({ state: view(solved()) }, 'Đang có', 'Cạnh vàng đã khớp hết'),
      blFigure({ state: s.done, ring: [BL.corner] }, 'Cần có', 'Mỗi góc nằm đúng chỗ. Màu còn xoay lệch cũng được.'))
    + blSection(1, 'Xem góc nào đúng chỗ', blText('Mỗi góc nằm giữa 3 ô tâm. Góc có đủ 3 màu của 3 ô tâm đó là đúng chỗ.'), blPair(
        blFigure({ state: view(s.none, BL.corner), ring: [BL.corner], tiles: three }, 'Sai chỗ', 'Góc có đỏ, xanh dương, vàng. Không có ô tâm nào trong 3 ô này màu xanh dương.', 'no'),
        blFigure({ state: view(s.one, BL.corner), ring: [BL.corner], tiles: three }, 'Đúng chỗ', 'Góc có vàng, xanh lá, đỏ. Ba ô tâm cũng vậy.', 'ok')),
      blNote('Muốn xem góc khác thì xoay cả khối, đừng xoay riêng tầng trên.'))
    + blSection(2, 'Có mấy góc đúng chỗ?',
      blCase('Có 1 góc', 0, blText('Cầm cho góc đúng chỗ nằm phía trước, bên phải.'), blPair(
        blFigure({ state: view(s.one, BL.corner), ring: [BL.corner] }, 'Trước', 'Góc này đứng yên, ba góc kia đổi chỗ'),
        blFigure({ state: s.done }, 'Sau', 'Cả 4 góc đúng chỗ', 'ok')), blFormula(corners),
        blNote('Xem lại 4 góc. Chưa đúng hết thì làm thêm một lần nữa, giữ nguyên cách cầm.'), blTry(0)),
      blCase('Chưa có góc nào', 1, blText('Cầm sao cũng được. Làm công thức trên một lần.'), blPair(
        blFigure({ state: s.none }, 'Trước', 'Chưa góc nào đúng chỗ', 'no'),
        blFigure({ state: view(s.noneNext, s.place), yaw: -.65, ring: [s.place] }, 'Sau', 'Có 1 góc đúng chỗ, nhìn từ bên trái', 'ok')),
        blNote('Giờ làm tiếp như phần “Có 1 góc”.'), blTry(1)),
      blCase('Đủ 4 góc', -1, blText('Xong bước này rồi.')),
      blNote('Giữa chừng hai tầng dưới bị lệch. Cứ làm hết 8 nước, chúng tự về lại.'));
  },

  finish(s) {
    const view = (state, ...places) => blShow(state, k => blCentre(k) || blEdge(k) && k.n[1] === 1 || blCorner(k) && k.c === 'Y' || places.some(p => blSame(k.p, p)));
    return blPair(
      blFigure({ state: s.first }, 'Đang có', 'Góc đúng chỗ, còn ô vàng nằm ở mặt bên'),
      blFigure({ state: solved() }, 'Cần có', 'Xong cả khối'))
    + blSection(1, 'Tìm góc chưa vàng trên đỉnh', blText('Cầm cho góc đó nằm phía trước, bên phải. Từ giờ tới hết bài, giữ nguyên cách cầm này.'), blPair(
        blFigure({ state: view(s.first, BL.corner), ring: [BL.corner] }, 'Góc này', 'Ô vàng đang nằm bên phải')))
    + blSection(2, 'Lặp 4 nước này tới khi vàng lên đỉnh', blFormula(twist), `<div data-lesson-case="0">${blPair(
        blFigure({ state: view(s.first, BL.corner), ring: [BL.corner] }, 'Vàng bên phải', 'Làm 2 lần'),
        blFigure({ state: view(s.second, BL.corner), ring: [BL.corner] }, 'Vàng phía trước', 'Làm 4 lần'),
        blFigure({ state: s.firstDone, ring: [BL.corner] }, 'Vàng đã lên đỉnh', 'Bên dưới rối là bình thường. Đừng sửa.', 'ok'))}</div>`, blTry(0))
    + blSection(3, 'Đưa góc kế tiếp tới chỗ đó', blText('Chỉ xoay tầng trên (U). Đừng xoay cả khối.'), blPair(
        blFigure({ state: view(s.firstDone, BL.cornerBack), ring: [BL.cornerBack], turn: true }, 'Trước', 'Góc này chưa có vàng trên đỉnh', 'no'),
        blFigure({ state: view(s.second, BL.corner), ring: [BL.corner] }, 'Sau', 'Nó đã tới phía trước, bên phải. Làm lại số 2.', 'ok')))
    + blSection(4, 'Đủ 4 góc thì xoay tầng trên cho khớp', blText('Hai tầng dưới tự về lại. Xoay tầng trên (U) cho mặt bên khớp màu là xong.'), blPair(
        blFigure({ state: s.secondDone }, 'Trước', 'Tầng trên còn lệch', 'no'),
        blFigure({ state: s.done }, 'Sau', 'Giải xong cả khối', 'ok')))
    + blSection('?', 'Chỉ có đúng 1 góc chưa vàng?', blText('Viên góc đó từng bị vặn lệch. Không công thức nào sửa được, phải vặn lại bằng tay.'));
  }
};

// Only the Cơ bản route uses these pages; CFOP keeps its own even where it shares a step.
const isBeginnerPage = (method, step) => method.id === 'beginner' && step.id in BEGINNER_PAGES;
const beginnerGuide = step => `<div class="bl">${BEGINNER_PAGES[step.id](beginnerStates(step.id))}</div>`;
