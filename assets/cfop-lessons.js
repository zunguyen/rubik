function createCfopMethod(beginnerSteps) {
  const beginner = id => beginnerSteps.find(step => step.id === id);
  const example = (id, label, setup, steps, formula, result, tip, groups) =>
    toCase(id, label, setup, steps, formula, fromEnd(formula), result, tip, formula, groups);
  const lesson = (id, short, title, recognition, goal, done, cases) =>
    ({ id, short, title, recognition, goal: [goal, done], cases });
  const sune = "R U R' U R U2 R'";
  const antisune = "R U2 R' U' R U' R'";
  const cycleRight = "R U' R U R U R U' R' U' R2";
  const cycleLeft = inverse(cycleRight).join(' ');
  // spot: how to turn the start state into the recognition view, and which corners to outline there.
  const yellow = (id, label, setup, formula, spot) => ({ ...example(id, label, setup, [
    'Giữ nguyên cách cầm, làm hết công thức một lần. Giữa chừng hai tầng dưới bị lệch là bình thường, làm hết công thức thì chúng tự về lại.'
  ], formula, 'Mặt trên (U) vàng hết. Các mặt bên có thể còn lệch màu, bước 5 sẽ sửa.',
  'Mặt trên vẫn chưa vàng hết? Đếm lại góc vàng và chọn trường hợp khác.'), spot });
  const cornerSwap = (id, label, setup, formula) => example(id, label, setup, [
    'Làm hết công thức một lần, giữ nguyên cách cầm. Giữa chừng hai tầng dưới bị lệch là bình thường, làm hết công thức thì chúng tự về lại.',
    'Xoay tầng trên (U) đến khi 2 ô ở hai đầu hàng trên của mỗi mặt bên cùng màu với ô tâm.'
  ], formula, 'Ở cả 4 mặt bên, 2 ô ở hai đầu hàng trên cùng màu với ô tâm. Ô nằm giữa chúng có thể còn sai, bước 6 sẽ sửa.',
  'Xoay hết một vòng mà các góc vẫn không khớp? Xem lại 4 mặt bên từ phần chuẩn bị.');
  // A finished side is all one colour. The odd tile is the single tile that does not match its side.
  const edgeSwap = (id, label, setup, hold, formula, odd, groups) => ({ ...example(id, label, setup, [
    'Xoay tầng trên (U) cho các góc khớp màu. Mỗi mặt bên lúc này có nhiều nhất một ô lạc màu, nằm ở giữa hàng trên.',
    hold,
    'Giữ nguyên cách cầm, làm hết công thức một lần. Giữa chừng hai tầng dưới bị lệch là bình thường, làm hết công thức thì chúng tự về lại.'
  ], formula, 'Cả 6 mặt đều kín màu. Bạn đã giải xong!',
  'Nếu cả 4 mặt bên đều đã kín màu thì bạn giải xong rồi, không cần công thức.', groups), odd });

  return {
    id: 'cfop',
    name: 'Cách 2 · CFOP nhập môn',
    start: 'f2l',
    steps: [
      beginner('intro'),
      {
        ...beginner('white-cross'),
        title: 'Tạo dấu cộng trắng',
        referenceSummary: 'Bốn viên cạnh trắng tạo dấu cộng quanh ô tâm trắng. Màu ở mặt bên của mỗi viên trùng với ô tâm ngay trên nó.',
        cases: [
          ...beginner('white-cross').cases,
          toCase('cross-goal', 'Đã có dấu cộng', 'Lật khối lên để nhìn mặt trắng: 4 ô trắng nằm quanh ô tâm trắng. Rồi xem 4 mặt bên: ô nằm giữa mặt trắng và ô tâm phải cùng màu với ô tâm đó. Đủ cả 4 mặt thì sang bước 2. Mặt nào chưa cùng màu thì chọn lại “Đã có bông hoa”, xem cách sửa ở cuối bài.', [], '', whiteCornerGoal,
            'Khi cầm mặt trắng ở dưới, ô ngay dưới mỗi ô tâm ở mặt bên cùng màu với ô tâm đó.', '', '')
        ]
      },
lesson('f2l', 'F2L · Ghép góc và cạnh', 'F2L · Ghép góc và cạnh',
        'Đưa góc trắng về phía trước, bên phải. Xem ô trắng nằm bên nào, rồi xem viên cạnh nằm ở đâu.',
        'Mỗi lần, tìm một góc trắng và một viên cạnh đi chung với nó. Ghép hai viên thành cặp rồi thả vào chỗ trống. Làm 4 lần là xong hai tầng dưới.',
        'Hai hàng dưới của mỗi mặt bên cùng màu với ô tâm. Mặt trắng kín.', createF2LCases()),
      beginner('yellow-cross'),
      { prep: [
        'Cầm mặt vàng ở trên. Dấu cộng vàng đã có, giờ chỉ nhìn 4 góc.',
        'Mỗi góc có một ô vàng. Đếm xem mấy ô vàng nằm ở mặt trên (U). Các ô vàng còn lại nằm ở mặt bên.',
        'Cả 4 ô vàng đều ở mặt trên thì sang bước 5. Đếm ra 3 thì đếm lại. Vẫn vậy tức là có một viên góc bị vặn lệch tại chỗ, không công thức nào sửa được.'
      ], ask: 'Mặt trên có mấy góc vàng?', ...lesson('cfop-oll', 'Làm kín mặt vàng', 'Làm kín mặt vàng · 2-Look OLL',
        'Đã có dấu cộng vàng. Đếm số góc vàng ở mặt trên (U), rồi xem ô vàng của các góc còn lại nằm ở mặt bên nào.',
        'Xoay bốn viên góc để cả mặt trên (U) thành màu vàng.',
        'Cả 9 ô ở mặt trên (U) đều vàng. Các mặt bên có thể vẫn lệch màu.', [
          yellow('oll-h', '0 góc vàng · 2 mặt bên có cặp vàng', 'Xoay tầng trên (U) để hai mặt có cặp ô vàng nằm ở phía trước (F) và phía sau (B).', "F R U R' U' R U R' U' R U R' U' F'", { turn: '', look: [] }),
          yellow('oll-pi', '0 góc vàng · 1 mặt bên có cặp vàng', 'Xoay tầng trên (U) để mặt có cặp ô vàng nằm ở bên trái (L).', sune + " U' " + sune, { turn: '', look: [] }),
          yellow('sune', '1 góc vàng · góc bên phải có ô vàng ở mặt trước · Sune', 'Góc vàng ở mặt trên nằm phía trước, bên trái. Nhìn góc phía trước, bên phải: ô vàng của nó ở mặt trước (F).', sune, { turn: '', look: [[1, 1, 1]] }),
          yellow('antisune', '1 góc vàng · góc bên phải có ô vàng ở mặt phải · Anti-Sune', 'Góc vàng đang ở phía trước, bên trái. Xoay U2 để đưa nó ra phía sau, bên phải, như trong hình. Rồi mới làm công thức.', antisune, { turn: 'U2', look: [[1, 1, 1]] }),
          yellow('oll-diagonal', '2 góc vàng · nằm chéo nhau', 'Xoay tầng trên (U) để hai góc vàng ở mặt trên nằm phía trước bên phải và phía sau bên trái. Nhìn góc phía trước, bên trái: ô vàng của nó phải ở mặt trước (F). Nếu nó ở mặt trái (L), xoay U2.', sune + ' U2 ' + antisune, { turn: '', look: [] }),
          yellow('oll-u', '2 góc vàng · cạnh nhau, còn lại ở mặt trước', 'Hai góc vàng ở mặt trên nằm phía sau. Hai góc phía trước đều có ô vàng ở mặt trước (F).', sune + ' U ' + antisune, { turn: '', look: [[1, 1, 1], [-1, 1, 1]] }),
          yellow('oll-t', '2 góc vàng · cạnh nhau, còn lại ở hai bên', 'Hai góc vàng đang ở phía sau. Xoay U để đưa chúng sang bên phải, như trong hình. Rồi mới làm công thức.', sune + " U' " + antisune, { turn: "U'", look: [[1, 1, 1], [-1, 1, 1]] })
        ]) },
      { prep: [
        'Cầm mặt vàng ở trên. Ở mỗi mặt bên, nhìn 2 ô ở hai đầu hàng trên. Bỏ qua ô nằm giữa chúng.',
        'Xoay cả khối để xem đủ 4 mặt bên. Hai ô cùng màu như vậy gọi là Headlights (đèn pha).',
        'Mặt nào cũng có 2 ô cùng màu thì không cần công thức. Chỉ xoay tầng trên (U) cho chúng khớp ô tâm, rồi sang bước 6.'
      ], ask: 'Có mặt bên nào mà 2 ô đó cùng màu với nhau không?', ...lesson('cfop-pll-corners', 'Xếp bốn góc tầng trên', 'Xếp bốn góc về đúng mặt bên · PLL',
        'Ở mỗi mặt bên, xem 2 ô ở hai đầu hàng trên có cùng màu không. Cặp cùng màu gọi là Headlights (đèn pha).',
        'Mặt vàng đã kín. Giờ đổi chỗ 4 góc để màu ở mặt bên cũng đúng.',
        'Ở cả 4 mặt bên, 2 ô ở hai đầu hàng trên cùng màu với ô tâm.', [
          cornerSwap('pll-adjacent', '1 mặt có 2 ô cùng màu · T-perm', 'Xoay cả khối để đưa mặt có 2 ô cùng màu về bên trái (L), mặt vàng vẫn ở trên. Hai ô này chỉ cần giống nhau, chưa cần giống ô tâm.', "R U R' U' R' F R2 U' R' U' R U R' F'"),
          cornerSwap('pll-diagonal', 'Không mặt nào có 2 ô cùng màu · Y-perm', 'Cầm mặt nào ở phía trước cũng được, miễn mặt vàng ở trên.', "F R U' R' U' R U R' F' R U R' U' R' F R F'")
        ]) },
      lesson('cfop-pll-edges', 'Xếp bốn cạnh và hoàn tất', 'Xếp các cạnh tầng trên · PLL',
        'Xem có mặt bên nào đã kín một màu chưa. Rồi nhìn ô lạc màu ở mặt trước (F).',
        'Bước cuối cùng. Chỉ còn ô ở giữa hàng trên của các mặt bên là có thể sai màu.',
        'Cả 6 mặt đều một màu.', [
          edgeSwap('pll-ua', '1 mặt kín màu · ô lạc giống mặt phải', 'Có đúng 1 mặt bên đã kín một màu. Xoay cả khối để đưa mặt đó ra phía sau (B), khuất khỏi mắt bạn. Nhìn mặt trước (F): ô giữa hàng trên bị lạc màu, và nó cùng màu với mặt phải (R).', 'Cầm mặt đã kín màu ở phía sau (B). Ô lạc màu ở mặt trước (F) phải cùng màu với mặt phải (R).', cycleRight, 'R'),
          edgeSwap('pll-ub', '1 mặt kín màu · ô lạc giống mặt trái', 'Có đúng 1 mặt bên đã kín một màu. Xoay cả khối để đưa mặt đó ra phía sau (B), khuất khỏi mắt bạn. Nhìn mặt trước (F): ô giữa hàng trên bị lạc màu, và nó cùng màu với mặt trái (L).', 'Cầm mặt đã kín màu ở phía sau (B). Ô lạc màu ở mặt trước (F) phải cùng màu với mặt trái (L).', cycleLeft, 'L'),
          edgeSwap('pll-h', 'Chưa mặt nào kín · ô lạc giống mặt sau', 'Chưa mặt bên nào kín một màu, mặt nào cũng có 1 ô lạc màu ở giữa hàng trên. Cầm mặt nào ở phía trước cũng được. Ô lạc màu ở mặt trước (F) cùng màu với mặt sau (B).', 'Cầm mặt nào ở phía trước cũng được. Ô lạc màu ở mặt trước (F) phải cùng màu với mặt sau (B).', cycleRight + ' U ' + cycleRight + " U'", 'B',
            [{ at: 0, label: 'Làm lần 1' }, { at: 11, label: 'Xoay tầng trên' }, { at: 12, label: 'Làm lần 2' }, { at: 23, label: 'Xoay tầng trên về lại' }]),
          edgeSwap('pll-z', 'Chưa mặt nào kín · ô lạc giống mặt phải', 'Chưa mặt bên nào kín một màu, mặt nào cũng có 1 ô lạc màu ở giữa hàng trên. Nhìn mặt trước (F): ô lạc màu cùng màu với mặt phải (R). Nếu nó cùng màu với mặt trái (L), xoay cả khối để mặt trái ra phía trước, rồi nhìn lại.', 'Xoay cả khối đến khi ô lạc màu ở mặt trước (F) cùng màu với mặt phải (R).', cycleRight + " U' " + cycleRight + ' U', 'R',
            [{ at: 0, label: 'Làm lần 1' }, { at: 11, label: 'Xoay tầng trên' }, { at: 12, label: 'Làm lần 2' }, { at: 23, label: 'Xoay tầng trên về lại' }])
        ])
    ]
  };
}

const F2L_FACING = {
  right: 'Bên phải (R)',
  front: 'Phía trước (F)',
  up: 'Trên đỉnh (U)'
};

const F2L_EDGE = { front: 'Phía trước', right: 'Bên phải', back: 'Phía sau', left: 'Bên trái' };
const F2L_CENTRE = { front: 'Mặt trước (F)', right: 'Mặt phải (R)' };

const F2L_PATTERNS = {
  basic: { title: 'Bốn trường hợp dễ nhất', rule: 'Nên thuộc bốn cái này trước. Gặp trường hợp khác, bạn chỉ cần xoay vài nước để nó thành một trong bốn cái này.' },
  right: { title: 'Ô trắng bên phải', rule: 'Xoay vài nước cho thành trường hợp dễ, rồi làm tiếp.' },
  front: { title: 'Ô trắng phía trước', rule: 'Xoay vài nước cho thành trường hợp dễ, rồi làm tiếp.' },
  up: { title: 'Ô trắng trên đỉnh', rule: 'Xoay vài nước cho thành trường hợp dễ, rồi làm tiếp.' }
};

const F2L_BASICS = {
  1: { moves: "R U R'", at: ['right', 'back', 'front'], title: 'Trắng bên phải, viên cạnh ở phía sau', note: 'Màu trên đỉnh viên cạnh giống mặt trước.' },
  2: { moves: "F' U' F", at: ['front', 'left', 'right'], title: 'Trắng phía trước, viên cạnh ở bên trái', note: 'Màu trên đỉnh viên cạnh giống mặt phải.' },
  3: { moves: "U R U' R'", at: ['front', 'right', 'front'], title: 'Đã thành cặp, trắng phía trước', note: 'Viên cạnh nằm sát góc, ở bên phải.' },
  4: { moves: "U' F' U F", at: ['right', 'front', 'right'], title: 'Đã thành cặp, trắng bên phải', note: 'Viên cạnh nằm sát góc, ở phía trước.' }
};

// [white tile on, edge at, centre matched by the edge's top tile, basic case, moves that lead to it]
const F2L_REDUCTIONS = [
  ['right', 'front', 'front', 1, "U F' U2 F U'"],
  ['right', 'right', 'front', 1, "U' R U' R' U"],
  ['right', 'right', 'right', 2, "R U' R' U2"],
  ['right', 'back', 'right', 4, "U F' U2 F U'"],
  ['right', 'left', 'front', 1, "U' R U R' U"],
  ['right', 'left', 'right', 4, "U F' U' F U'"],
  ['front', 'front', 'front', 1, "F' U F U2"],
  ['front', 'front', 'right', 2, "U F' U F U'"],
  ['front', 'right', 'right', 2, "U' R U2 R' U"],
  ['front', 'back', 'front', 3, "U' R U R' U"],
  ['front', 'back', 'right', 2, "U F' U' F U'"],
  ['front', 'left', 'front', 3, "U' R U2 R' U"],
  ['up', 'front', 'front', 1, "R U R' F' U F"],
  ['up', 'front', 'right', 2, "F' U2 F U"],
  ['up', 'right', 'front', 1, "R U2 R' U'"],
  ['up', 'right', 'right', 2, "F' U' F R U' R'"],
  ['up', 'back', 'front', 3, "U R U2 R'"],
  ['up', 'back', 'right', 2, "F' U F U2"],
  ['up', 'left', 'front', 1, "R U' R' U2"],
  ['up', 'left', 'right', 4, "U' F' U2 F"]
];

function f2lPieces(state) {
  const points = [...new Map(state.map(k => [k.p.join(','), k.p])).values()];
  const find = colors => points.map(p => ({ p, tiles: cubie(state, p) }))
    .find(x => x.tiles.length === colors.length && colors.every(c => x.tiles.some(t => t.c === c)));
  return { corner: find(['W', 'G', 'R']), edge: find(['G', 'R']) };
}

// Paired: side by side, and each shared colour lies on the same face.
function f2lPaired(state) {
  const { corner, edge } = f2lPieces(state);
  const apart = corner.p.reduce((sum, v, i) => sum + Math.abs(v - edge.p[i]), 0);
  return apart === 1 && ['G', 'R'].every(c =>
    corner.tiles.find(t => t.c === c).n.join() === edge.tiles.find(t => t.c === c).n.join());
}

// One sentence per move, read from the cube itself so text and picture cannot disagree.
// Say what the hand does, then what the learner should see.
function f2lCues(start, moves, leadLength = 0, target = '') {
  const side = p => p[2] === 1 ? 'phía trước' : p[2] === -1 ? 'phía sau' : '';
  const hand = p => p[0] === 1 ? 'bên phải' : p[0] === -1 ? 'bên trái' : '';
  const place = p => [side(p), hand(p)].filter(Boolean).join(', ');
  const name = { corner: 'góc', edge: 'viên cạnh' }, cap = t => t[0].toUpperCase() + t.slice(1);
  const act = { R: 'Đẩy cột phải lên.', "R'": 'Kéo cột phải xuống.', F: 'Xoay mặt trước theo chiều kim đồng hồ.', "F'": 'Xoay mặt trước ngược chiều kim đồng hồ.' };
  let state = start;
  return moves.map((move, i) => {
    const before = f2lPieces(state), wasPaired = f2lPaired(state);
    state = apply(state, [move]);
    const after = f2lPieces(state), paired = f2lPaired(state);
    const moved = ['corner', 'edge'].filter(k => before[k].p.join() !== after[k].p.join());
    const down = moved.filter(k => before[k].p[1] === 1 && after[k].p[1] < 1);
    const up = moved.filter(k => before[k].p[1] < 1 && after[k].p[1] === 1);
    const ready = leadLength && i === leadLength - 1 ? ` Giờ giống hệt trường hợp dễ: ${target[0].toLowerCase() + target.slice(1)}.` : '';
    if (i === moves.length - 1) return `${act[move]} Cặp vào đúng chỗ của nó. Xong một cặp!`;
    if (move[0] === 'U') {
      if (moved.length === 2) return (wasPaired ? `Cả cặp đi cùng nhau, viên cạnh giờ ở ${place(after.edge.p)}.`
        : `Cả hai viên cùng đi. Góc tới ${place(after.corner.p)}. Viên cạnh tới ${place(after.edge.p)}.`) + ready;
      const k = moved[0], other = k === 'corner' ? 'edge' : 'corner';
      if (paired && !wasPaired) return `Dời ${name[k]} tới ngay trên đầu ${name[other]}. Hai màu khớp nhau, thành cặp rồi.` + ready;
      return `Dời ${name[k]} tới ${place(after[k].p)}. ${cap(name[other])} đang ở dưới nên không bị kéo theo.` + ready;
    }
    if (paired && !wasPaired) return `${act[move]} Góc ${move === 'R' ? 'chạy ra sau' : move === "F'" ? 'chạy sang trái' : 'lên lại'} và dính vào viên cạnh. Hai ô cùng màu nằm sát nhau là thành cặp.` + ready;
    if (down.length === 1) return `${act[move]} ${cap(name[down[0]])} xuống dưới, giấu tạm ở đó.` + ready;
    if (up.length === 1 && paired) return `${act[move]} Cả cặp lên lại tầng trên.` + ready;
    if (up.length === 1) return `${act[move]} ${cap(name[up[0]])} lên lại tầng trên.` + ready;
    const closes = moves.slice(0, i).filter(m => m[0] === move[0]).length % 2 === 1;
    if (!moved.length) return `${act[move]} ` + (closes ? 'Hai viên đứng yên, chỉ trả mặt này về chỗ cũ.' : wasPaired ? 'Chỗ trống mở ra, cặp vẫn đứng yên ở trên.' : 'Hai viên đứng yên.') + ready;
    return `${act[move]} ${cap(name[moved[0]])} tới ${place(after[moved[0]].p)}.` + ready;
  });
}

function createF2LCases() {
  function build(facing, edge, centre, basic, prep) {
    const base = split(F2L_BASICS[basic].moves), lead = split(prep), moves = [...lead, ...base];
    const start = fromEnd(moves), cues = f2lCues(start, moves, lead.length, F2L_BASICS[basic].title);
    let state = start, pairedAt = f2lPaired(state) ? 0 : -1;
    moves.forEach((m, i) => { state = apply(state, [m]); if (pairedAt < 0 && i >= lead.length && f2lPaired(state)) pairedAt = i + 1; });
    if (pairedAt < 0 || (lead.length && basic > 2)) pairedAt = basic > 2 ? lead.length : pairedAt;
    const white = { front: 'phía trước (F)', right: 'bên phải (R)', up: 'trên đỉnh (U)' };
    const setup = `Cầm mặt trắng ở dưới. Đưa góc về phía trước, bên phải, ngay trên chỗ trống của nó. Ô trắng nằm ${white[facing]}. Viên cạnh ở ${F2L_EDGE[edge].toLowerCase()}, màu trên đỉnh của nó giống ${F2L_CENTRE[centre].toLowerCase().replace(/ \(([rf])\)/, (_, k) => ' (' + k.toUpperCase() + ')')}.`;
    const label = lead.length ? `Viên cạnh ở ${F2L_EDGE[edge].toLowerCase()}, trên đỉnh giống mặt ${centre === 'front' ? 'trước' : 'phải'}` : F2L_BASICS[basic].title;
    const groups = lead.length ? [{ at: 0, label: 'Xoay cho thành trường hợp dễ' }, { at: lead.length, label: 'Ghép và thả vào' }] : [{ at: 0, label: 'Ghép và thả vào' }];
    return {
      ...toCase(lead.length ? `f2l-${facing}-${edge}-${centre}` : 'f2l-basic-' + basic, label, setup, cues, moves, start,
        'Cặp đã vào đúng chỗ: ô trắng nằm ở mặt dưới (D), hai màu còn lại giống mặt trước và mặt phải.',
        'Bị rối giữa chừng? Bấm từng ký hiệu ở phần thực hành và so với khối của bạn.', moves, groups),
      facing, edge, centre, basic, leadLength: lead.length, pattern: lead.length ? facing : 'basic', cues, pairedAt, slot: 'right'
    };
  }
  return [
    ...Object.entries(F2L_BASICS).map(([n, b]) => build(...b.at, Number(n), '')),
    ...F2L_REDUCTIONS.map(row => build(...row))
  ];
}
