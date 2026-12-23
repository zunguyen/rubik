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
    'Đếm số góc vàng ở mặt trên (U): 0, 1 hay 2. Không tính dấu cộng.',
    'Xoay tầng trên cho giống hình, giữ nguyên cách cầm, rồi làm đủ công thức một lượt.'
  ], formula, 'Mặt trên (U) đã vàng kín. Các mặt bên có thể còn lệch màu, bước 5 sẽ sửa.',
  'Nếu mặt trên (U) đã vàng kín từ đầu, sang luôn bước 5.'), spot });
  const cornerSwap = (id, label, setup, formula, actions) => example(id, label, setup, [
    ...actions,
    'Làm đủ công thức một lượt.',
    'Xoay tầng trên (U) đến khi 2 ô ở hai đầu hàng trên trùng màu ô tâm, ở cả 4 mặt bên.'
  ], formula, 'Bốn góc đã đúng chỗ. Nếu ô giữa hàng trên còn lệch màu, sang bước 6.',
  'Mặt bên nào cũng có 2 ô hai đầu cùng màu? Không cần công thức. Chỉ xoay tầng trên (U) cho khớp ô tâm rồi sang bước 6.');
  const edgeSwap = (id, label, setup, formula, groups) => example(id, label, setup, [
    'Nếu các góc chưa khớp ô tâm ở mặt bên, xoay tầng trên (U) cho khớp trước. Sau đó không xoay riêng tầng trên nữa.',
    'Ở mỗi mặt bên, so ô giữa hàng trên với ô tâm ngay bên dưới. Cùng màu nghĩa là viên cạnh đó đã đúng chỗ.',
    id === 'pll-h' ? 'Mặt nào quay về phía bạn cũng được. Làm đủ công thức một lượt.'
      : id === 'pll-z' ? 'Xoay cả khối đến khi ô giữa hàng trên của mặt trước (F) trùng màu ô tâm bên phải (R). Rồi làm đủ công thức một lượt.'
      : 'Xoay cả khối để đưa mặt duy nhất đã khớp ra phía sau (B). Rồi làm đủ công thức một lượt.'
  ], formula, 'Cả 6 mặt đều một màu. Bạn đã giải xong!',
  'Nếu xoay tầng trên (U) xong mà mọi ô đều khớp, bạn đã giải xong, không cần công thức.', groups);

  return {
    id: 'cfop',
    name: 'Cách 2 · CFOP nhập môn',
    start: 'f2l',
    steps: [
      beginner('intro'),
      {
        ...beginner('white-cross'),
        title: 'Tạo dấu cộng trắng',
        overview: 'Tìm 4 viên cạnh có màu trắng. Màu còn lại của mỗi viên cho biết nó phải nằm dưới ô tâm nào. Nếu chưa quen đưa thẳng xuống đáy, cứ dùng cách bông hoa.',
        referenceSummary: 'Bốn viên cạnh trắng tạo dấu cộng quanh ô tâm trắng. Màu ở mặt bên của mỗi viên trùng với ô tâm ngay trên nó.',
        cases: [
          ...beginner('white-cross').cases,
          toCase('cross-goal', 'Thập trắng đã khớp', 'Kéo khối để nhìn mặt dưới (D): 4 ô trắng nằm quanh ô tâm trắng. Rồi nhìn từng mặt bên: ô ngay dưới ô tâm phải cùng màu với ô tâm.', [], '', whiteCornerGoal,
            'Khi cầm mặt trắng ở dưới, ô ngay dưới mỗi ô tâm ở mặt bên cùng màu với ô tâm đó.', '', '')
        ]
      },
      lesson('f2l', 'F2L · Ghép góc và cạnh', 'F2L · Ghép góc và cạnh',
        'Đưa viên góc trắng về góc trước phải. Xem ô trắng của nó nằm ở mặt nào, viên cạnh nằm ở mép nào, rồi chọn tình huống.',
        'Ghép viên góc trắng với viên cạnh có cùng 2 màu còn lại, rồi đưa cả cặp vào khe giữa 2 ô tâm cùng màu.',
        'Hai hàng dưới của mỗi mặt bên cùng màu với ô tâm. Mặt trắng kín.', createF2LCases()),
      beginner('yellow-cross'),
      lesson('cfop-oll', 'Làm kín mặt vàng', 'Làm kín mặt vàng · 2-Look OLL',
        'Đã có dấu cộng vàng. Đếm số góc vàng ở mặt trên (U), rồi xem ô vàng của các góc còn lại nằm ở mặt bên nào.',
        'Xoay bốn viên góc để cả mặt trên (U) thành màu vàng.',
        'Cả 9 ô ở mặt trên (U) đều vàng. Các mặt bên có thể vẫn lệch màu.', [
          yellow('oll-h', '0 góc vàng · 2 mặt bên có cặp vàng', 'Mặt trên (U) không có góc vàng nào. Có 2 mặt bên đối diện nhau, mỗi mặt có 2 góc vàng. Xoay tầng trên để đưa 2 cặp góc vàng đó về mặt trước (F) và mặt sau (B), rồi làm công thức.', "F R U R' U' R U R' U' R U R' U' F'", { turn: '', look: [] }),
          yellow('oll-pi', '0 góc vàng · 1 mặt bên có cặp vàng', 'Mặt trên (U) không có góc vàng nào. Chỉ 1 mặt bên có 2 góc vàng. Xoay tầng trên để đưa cặp góc vàng đó về mặt trái (L), rồi làm công thức.', sune + " U' " + sune, { turn: '', look: [] }),
          yellow('sune', '1 góc vàng · Sune', 'Mặt trên (U) có 1 góc vàng. Xoay tầng trên để đưa nó về góc trước trái (gần bạn, bên tay trái). Nhìn góc trước phải: ô vàng nằm ở mặt trước (F) thì làm công thức này. Nằm ở mặt phải (R) thì chọn Anti-Sune.', sune, { turn: '', look: [[1, 1, 1]] }),
          yellow('antisune', '1 góc vàng · Anti-Sune', 'Mặt trên (U) có 1 góc vàng. Xoay tầng trên để đưa nó về góc trước trái (gần bạn, bên tay trái). Nhìn góc trước phải: ô vàng nằm ở mặt phải (R) là đúng tình huống này. Xoay U2 cho giống hình dưới, rồi làm công thức.', antisune, { turn: 'U2', look: [[1, 1, 1]] }),
          yellow('oll-diagonal', '2 góc vàng · nằm chéo nhau', 'Mặt trên (U) có 2 góc vàng nằm chéo nhau. Xoay tầng trên để đưa chúng về góc trước phải và góc sau trái. Nhìn góc trước trái: ô vàng nằm ở mặt trước (F) thì làm công thức. Nằm ở mặt trái (L) thì xoay U2 trước, rồi mới làm.', sune + ' U2 ' + antisune, { turn: '', look: [] }),
          yellow('oll-u', '2 góc vàng · cạnh nhau, còn lại ở mặt trước', 'Mặt trên (U) có 2 góc vàng nằm cạnh nhau. Xoay tầng trên để đưa chúng ra phía sau. Nhìn 2 góc gần bạn: cả 2 ô vàng nằm ở mặt trước (F) thì làm công thức này.', sune + ' U ' + antisune, { turn: '', look: [[1, 1, 1], [-1, 1, 1]] }),
          yellow('oll-t', '2 góc vàng · cạnh nhau, còn lại ở hai bên', 'Mặt trên (U) có 2 góc vàng nằm cạnh nhau. Xoay tầng trên để đưa chúng ra phía sau. Nhìn 2 góc gần bạn: 1 ô vàng nằm ở mặt trái (L), 1 ô nằm ở mặt phải (R) là đúng tình huống này. Xoay U cho giống hình dưới, rồi làm công thức.', sune + " U' " + antisune, { turn: "U'", look: [[1, 1, 1], [-1, 1, 1]] })
        ]),
      lesson('cfop-pll-corners', 'Xếp bốn góc tầng trên', 'Xếp bốn góc về đúng mặt bên · PLL',
        'Mặt vàng đã kín. Ở mỗi mặt bên, so 2 ô ở hai đầu hàng trên xem có cùng màu không. Cặp cùng màu gọi là Headlights (đèn pha).',
        'Đưa bốn viên góc về đúng chỗ mà mặt trên (U) vẫn vàng kín.',
        'Ở mỗi mặt bên, 2 ô ở hai đầu hàng trên cùng màu với ô tâm. Ô nằm giữa chúng có thể vẫn lệch.', [
          cornerSwap('pll-adjacent', 'Có hai ô góc cùng màu · T-perm', 'Tìm mặt bên có 2 ô ở hai đầu hàng trên cùng màu với nhau. Xoay cả khối để đưa mặt đó về bên trái (L), mặt vàng vẫn ở trên. Rồi làm công thức. Hai ô này chưa cần trùng màu ô tâm.', "R U R' U' R' F R2 U' R' U' R U R' F'", [
            'Tìm mặt bên có 2 ô ở hai đầu hàng trên cùng màu.',
            'Xoay cả khối để đưa mặt đó về bên trái (L).'
          ]),
          cornerSwap('pll-diagonal', 'Không có cặp ô góc cùng màu · Y-perm', 'Xem đủ 4 mặt bên mà không mặt nào có 2 ô ở hai đầu hàng trên cùng màu. Cầm mặt vàng ở trên, mặt nào quay về phía bạn cũng được. Rồi làm công thức.', "F R U' R' U' R U R' F' R U R' U' R' F R F'", [
            'Cầm mặt vàng ở trên, mặt nào quay về phía bạn cũng được.'
          ])
        ]),
      lesson('cfop-pll-edges', 'Xếp bốn cạnh và hoàn tất', 'Xếp các cạnh tầng trên · PLL',
        'Mặt vàng đã kín và bốn góc đã khớp màu. Giờ chỉ nhìn ô giữa hàng trên của mỗi mặt bên.',
        'Đưa bốn viên cạnh ở tầng trên (U) về đúng mặt bên.',
        'Cả 6 mặt đều một màu.', [
          edgeSwap('pll-ua', 'Một cạnh đúng · mặt trước cần sang phải', 'Tìm mặt bên duy nhất có ô giữa hàng trên trùng màu ô tâm. Xoay cả khối để đưa mặt đó ra phía sau (B). Rồi nhìn ô giữa hàng trên của mặt trước (F): trùng màu ô tâm bên phải (R) thì làm công thức này, trùng màu ô tâm bên trái (L) thì chọn mặt trước cần sang trái. Trong hình, ô đó màu đỏ, trùng ô tâm bên phải.', cycleRight),
          edgeSwap('pll-ub', 'Một cạnh đúng · mặt trước cần sang trái', 'Tìm mặt bên duy nhất có ô giữa hàng trên trùng màu ô tâm. Xoay cả khối để đưa mặt đó ra phía sau (B). Rồi nhìn ô giữa hàng trên của mặt trước (F): trùng màu ô tâm bên trái (L) thì làm công thức này, trùng màu ô tâm bên phải (R) thì chọn mặt trước cần sang phải. Trong hình, ô đó màu cam, trùng ô tâm bên trái.', cycleLeft),
          edgeSwap('pll-h', 'Bốn cạnh lệch · đổi chỗ đối diện', 'Không mặt bên nào có ô giữa hàng trên trùng màu ô tâm. Nhìn mặt trước (F): ô giữa hàng trên trùng màu ô tâm phía sau (B) thì làm công thức này. Mặt nào quay về phía bạn cũng được, miễn mặt vàng ở trên.', cycleRight + ' U ' + cycleRight + " U'",
            [{ at: 0, label: 'Đổi cạnh lượt 1' }, { at: 11, label: 'Xoay tầng trên' }, { at: 12, label: 'Đổi cạnh lượt 2' }, { at: 23, label: 'Xoay tầng trên về lại' }]),
          edgeSwap('pll-z', 'Bốn cạnh lệch · đổi chỗ liền nhau', 'Không mặt bên nào có ô giữa hàng trên trùng màu ô tâm. Nhìn mặt trước (F): ô giữa hàng trên trùng màu ô tâm bên phải (R) thì làm công thức này. Nếu nó trùng ô tâm bên trái (L), xoay cả khối để đưa mặt trái ra trước, rồi mới làm.', cycleRight + " U' " + cycleRight + ' U',
            [{ at: 0, label: 'Đổi cạnh lượt 1' }, { at: 11, label: 'Xoay tầng trên' }, { at: 12, label: 'Đổi cạnh lượt 2' }, { at: 23, label: 'Xoay tầng trên về lại' }])
        ])
    ]
  };
}

const F2L_FACING = {
  right: 'Ở mặt phải',
  front: 'Ở mặt trước',
  up: 'Ở mặt trên'
};

const F2L_EDGE = { front: 'Mép trước', right: 'Mép phải', back: 'Mép sau', left: 'Mép trái' };
const F2L_CENTRE = { front: 'Ô tâm trước (F)', right: 'Ô tâm phải (R)' };

const F2L_PATTERNS = {
  basic: { title: 'Bốn tình huống cơ bản', rule: 'Học bốn cái này trước. Mọi tình huống khác đều đưa về một trong bốn cái này.' },
  right: { title: 'Ô trắng ở mặt phải', rule: 'Đưa về tình huống cơ bản trước, rồi lắp cặp vào khe.' },
  front: { title: 'Ô trắng ở mặt trước', rule: 'Đưa về tình huống cơ bản trước, rồi lắp cặp vào khe.' },
  up: { title: 'Ô trắng ở mặt trên', rule: 'Đưa về tình huống cơ bản trước, rồi lắp cặp vào khe.' }
};

const F2L_BASICS = {
  1: { moves: "R U R'", at: ['right', 'back', 'front'], title: 'Hai viên rời, ô trắng ở mặt phải' },
  2: { moves: "F' U' F", at: ['front', 'left', 'right'], title: 'Hai viên rời, ô trắng ở mặt trước' },
  3: { moves: "U R U' R'", at: ['front', 'right', 'front'], title: 'Đã thành cặp, ô trắng ở mặt trước' },
  4: { moves: "U' F' U F", at: ['right', 'front', 'right'], title: 'Đã thành cặp, ô trắng ở mặt phải' }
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
function f2lCues(start, moves) {
  const place = p => (p[2] === 1 ? 'trước' : p[2] === -1 ? 'sau' : '') + (p[0] && p[2] ? ' ' : '') + (p[0] === 1 ? 'phải' : p[0] === -1 ? 'trái' : '');
  const where = { corner: p => 'góc ' + place(p), edge: p => 'mép ' + place(p) };
  const name = { corner: 'viên góc', edge: 'viên cạnh' };
  let state = start;
  return moves.map((move, i) => {
    const before = f2lPieces(state), wasPaired = f2lPaired(state);
    state = apply(state, [move]);
    const after = f2lPieces(state), paired = f2lPaired(state), turn = move.replace("'", '′');
    const moved = ['corner', 'edge'].filter(k => before[k].p.join() !== after[k].p.join());
    const down = moved.filter(k => before[k].p[1] === 1 && after[k].p[1] < 1);
    const up = moved.filter(k => before[k].p[1] < 1 && after[k].p[1] === 1);
    if (i === moves.length - 1) return `${turn} đưa cả cặp xuống khe. Xong khe này.`;
    if (move[0] === 'U') {
      if (moved.length === 2) return wasPaired ? `${turn} đưa cả cặp sang ${where.edge(after.edge.p)}.`
        : `${turn} xoay cả hai viên: viên góc tới ${where.corner(after.corner.p)}, viên cạnh tới ${where.edge(after.edge.p)}.`;
      if (moved.length === 1) {
        const k = moved[0], other = k === 'corner' ? 'edge' : 'corner';
        if (paired && !wasPaired) return `${turn} dời ${name[k]} tới ngay trên ${name[other]}, hai màu khớp. Đã thành cặp.`;
        return `${turn} dời ${name[k]} tới ${where[k](after[k].p)}. ${name[other][0].toUpperCase() + name[other].slice(1)} đang ở dưới nên đứng yên.`;
      }
    }
    if (paired && !wasPaired) return `${turn} đưa hai viên sát nhau, hai màu khớp. Đã thành cặp.`;
    if (down.length === 1) return `${turn} giấu ${name[down[0]]} xuống dưới.`;
    if (up.length === 1 && paired) return `${turn} đưa cả cặp lên tầng trên.`;
    if (up.length === 1) return `${turn} đưa ${name[up[0]]} trở lên tầng trên.`;
    const closes = moves.slice(0, i).filter(m => m[0] === move[0]).length % 2 === 1;
    if (!moved.length && closes) return `${turn} trả ${move[0] === 'R' ? 'mặt phải (R)' : 'mặt trước (F)'} về chỗ cũ. Hai viên đứng yên.`;
    if (!moved.length) return wasPaired ? `${turn} mở khe. Cặp vẫn đứng yên ở tầng trên.` : `${turn} mở khe. Hai viên đứng yên.`;
    const k = moved[0];
    return `${turn} đưa ${moved.map(x => name[x]).join(' và ')} tới ${where[k](after[k].p)}.`;
  });
}

function createF2LCases() {
  function build(facing, edge, centre, basic, prep) {
    const base = split(F2L_BASICS[basic].moves), lead = split(prep), moves = [...lead, ...base];
    const start = fromEnd(moves), cues = f2lCues(start, moves);
    let state = start, pairedAt = f2lPaired(state) ? 0 : -1;
    moves.forEach((m, i) => { state = apply(state, [m]); if (pairedAt < 0 && i >= lead.length && f2lPaired(state)) pairedAt = i + 1; });
    if (pairedAt < 0 || (lead.length && basic > 2)) pairedAt = basic > 2 ? lead.length : pairedAt;
    const side = { front: 'trước (F)', right: 'phải (R)', up: 'trên (U)' };
    const setup = `Cầm mặt trắng ở dưới. Viên góc nằm ở góc trước phải, ngay trên khe, ô trắng ở mặt ${side[facing]}. Viên cạnh nằm ở ${F2L_EDGE[edge].toLowerCase()} của tầng trên, ô ở mặt trên của nó cùng màu với ô tâm ${centre === 'front' ? 'trước' : 'phải'}.`;
    const label = lead.length ? `Cạnh ở ${F2L_EDGE[edge].toLowerCase()} · trùng ô tâm ${centre === 'front' ? 'trước' : 'phải'}` : `Cơ bản ${basic} · ${F2L_BASICS[basic].title}`;
    const groups = lead.length ? [{ at: 0, label: 'Đưa về cơ bản ' + basic }, { at: lead.length, label: 'Lắp cặp' }] : [{ at: 0, label: 'Lắp cặp' }];
    return {
      ...toCase(lead.length ? `f2l-${facing}-${edge}-${centre}` : 'f2l-basic-' + basic, label, setup, cues, moves, start,
        'Cặp đã vào khe: ô trắng nằm ở mặt dưới (D), 2 màu bên trùng với ô tâm trước và ô tâm phải. Dấu cộng trắng và các khe khác vẫn nguyên.',
        'Bị rối giữa chừng? Bấm từng ký hiệu ở phần thực hành và so với khối của bạn.', moves, groups),
      facing, edge, centre, basic, leadLength: lead.length, pattern: lead.length ? facing : 'basic', cues, pairedAt, slot: 'right'
    };
  }
  return [
    ...Object.entries(F2L_BASICS).map(([n, b]) => build(...b.at, Number(n), '')),
    ...F2L_REDUCTIONS.map(row => build(...row))
  ];
}
