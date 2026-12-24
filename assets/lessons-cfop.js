/* F2L, OLL and the two PLL lessons, for learners who can already solve the cube.
   The 41 F2L cases are listed once; the picture in the right column is always the mirror of the left one. */
(() => {
  const { P, is, at, show, run, cube, tap, demo, p, fig, figs, part, aside, card, sides, LAST, LAMPS, HIGH, FROM_LEFT, find, done, start, nice, turner, frame, TURNERS, svg } = Kit;
  const S = solved(), from = moves => apply(S, inverse(moves));
  const GOALS = globalThis.LESSON_GOALS;
  Object.assign(GOALS, {
    f2l: { state: show(S, k => is.centre(k) || k.p[1] < 1) },
    'cfop-cong-vang': GOALS['dau-cong-vang'],
    oll: { state: show(S, k => k.p[1] < 1 || k.n[1] === 1) },
    'pll-goc': { state: show(S, k => k.p[1] < 1 || k.n[1] === 1 || is.corner(k)) },
    'pll-canh': { state: S }
  });
  const goal = id => cube(GOALS[id], 'Khối khi xong bài này');

  /* ---- F2L ---- */
  const MIRROR = { R: "F'", "R'": 'F', F: "R'", "F'": 'R', U: "U'", "U'": 'U', U2: 'U2' };
  const mirror = moves => split(moves).map(m => MIRROR[m]).join(' ');
  // [group, name, [[what to do, [formula, …]], …]]. '1' in front: this case is its own mirror.
  const F2L_SHEET = [
    ['de', 'Kiểu dễ', [
      ['Hai viên tự dính thành cặp rồi vào chỗ.', ["R U R'"]],
      ['Đã thành cặp sẵn, chỉ cần đưa vào.', ["U R U' R'"]]]],
    ['trang-mat-ben', 'Ô trắng ở mặt bên', [
      ['Giấu góc xuống, dời viên cạnh đi, đưa góc lên.', ["U F' U2 F U' R U R'", "U' R U' R' U R U R'", "U' R U R' U R U R'"]],
      ['Giấu góc xuống, dời viên cạnh tới chỗ góc sắp lên.', ["U F' U2 F U2 F' U F", "U F' U' F U2 F' U F"]],
      ['Giấu viên cạnh xuống, dời góc đi, đưa viên cạnh lên.', ["R U' R' U2 F' U' F"]]]],
    ['trang-tren', 'Ô trắng ở mặt trên', [
      ['Giấu viên cạnh xuống, dời góc đi, đưa viên cạnh lên.', ["F' U2 F U F' U' F"]],
      ['Giấu viên cạnh xuống, đưa góc tới ngay trên đầu nó.', ["U R U2 R' U R U' R'"]],
      ['Xoay cho ô trắng rời mặt trên, dời hai viên đi.', ["F' U F U2 F' U' F"]],
      ['Thả góc xuống, dời viên cạnh đi, lấy góc lên.', ["R U R' F' U F R U R'"]]]],
    ['goc-duoi', 'Góc kẹt ở dưới', [
      ['Nhấc góc lên, rồi lắp như lúc cả hai ở tầng trên.', ["U R U R' U' F' U' F", "F' U' F U F' U' F", "R U' R' U R U' R'"]]]],
    ['canh-duoi', 'Viên cạnh kẹt ở dưới', [
      ['Nhấc viên cạnh lên, rồi lắp như lúc cả hai ở tầng trên.', ["U F' U2 F U' F' U' F", "U' R U R' U F' U' F"]],
      ['Nhấc viên cạnh lên, rồi lắp lại. Hai kiểu này không có hình soi gương.', ["1R U R' U' R U R' U' R U R'", "1F' U F U' R U' R'"]]]],
    ['hai-vien-duoi', 'Cả hai viên kẹt ở dưới', [
      ['Nhấc cả hai lên, rồi lắp lại.', ["R U R' U' R U2 R' U' R U R'", "F' U F U2 R U R' U R U' R'", "1R U R' U2 R U2 R' U F' U' F"]]]]
  ];
  const F2L_CASES = F2L_SHEET.flatMap(([group, , list]) => list.flatMap(([why, ms]) => ms.flatMap(m => m[0] === '1' ? [m.slice(1)] : [m, mirror(m)]).map(m => ({ group, why, moves: m }))));
  const pairView = s => show(s, k => is.centre(k) || is.edge(k) && k.p[1] === -1 || pairPiece(s)(k));
  // The corner white, green, red and the edge green, red: the pair this lesson follows.
  const pairPlaces = s => {
    const places = [...new Map(s.map(k => [k.p.join(), k.p])).values()], key = q => cubie(s, q).map(k => k.c).sort().join('');
    return [places.find(q => key(q) === 'GRW'), places.find(q => key(q) === 'GR')];
  };
  const pairPiece = s => at(...pairPlaces(s));
  const pair = moves => { const s = from(moves); return { start: pairView(s), moves, follow: pairPlaces(s) }; };
  const cell = moves => {
    const list = split(moves), id = turner({ bold: 8, ...pair(moves) });
    return `<button type="button" class="cell" data-turn="${id}" aria-label="Xem xoay ${nice(moves)}">${svg(frame(TURNERS[id]), '')}<i aria-hidden="true"></i><span>${nice(list.slice(0, -3).join(' '))} <b>${nice(list.slice(-3).join(' '))}</b></span></button>`;
  };
  const f2lRows = ms => {
    const single = ms.filter(m => m[0] === '1').map(m => m.slice(1));
    return ms.filter(m => m[0] !== '1').map(m => `<div class="pair">${cell(m)}${cell(mirror(m))}</div>`).join('') + (single.length ? `<div class="pair">${single.map(cell).join('')}</div>` : '');
  };
  const hard = "F' U F U2 R U R'", easy = "R U R'";
  // All 41 cases with their formulas, for the formula page and guide.html.
  const sheet = () => p('Hai hình cùng hàng là soi gương của nhau. Ba nước cuối tô xanh, cả 41 kiểu chỉ có bốn cách kết thúc. Bấm hình để xem nó xoay.')
    + F2L_SHEET.map(([id, name, list]) => `<div class="group" id="${id}"><h3>${name}</h3>${list.map(([why, ms]) => `<p class="note">${why}</p>${f2lRows(ms)}`).join('')}</div>`).join('');
  /* The board. First question: where are the two pieces (tabs). Second: which picture (the list that drops down).
     The sentence under the cube is read off the cube itself, so it cannot disagree with the picture. */
  const SIDE = { '0,1,0': 'mặt trên (U)', '0,-1,0': 'mặt dưới (D)', '0,0,1': 'mặt trước (F)', '1,0,0': 'mặt phải (R)' }, SPOT = { '0,1,1': 'phía trước', '1,1,0': 'bên phải', '0,1,-1': 'phía sau', '-1,1,0': 'bên trái' };
  const seen = moves => {
    const s = from(moves), [c, e] = pairPlaces(s), white = cubie(s, c).find(k => k.c === 'W').n;
    const tile = e[1] === 1 ? cubie(s, e).find(k => k.n[1] === 1).c : null, side = tile === 'G' ? 'mặt trước (F)' : 'mặt phải (R)', right = sticker(s, e, P.front) === 'G';
    return { white, low: [c[1] < 0, e[1] === 0], text: `Góc ${c[1] < 0 ? 'nằm trong chỗ trống' : 'ở ngay trên chỗ trống'}, ô trắng ở ${SIDE[white]}. ` + (tile
      ? `Viên cạnh ở ${SPOT[e]}, ô ở mặt trên của nó cùng màu với ${side}.`
      : `Viên cạnh nằm trong chỗ trống, ${right ? 'đúng màu với hai mặt bên' : 'ngược màu'}.`) };
  };
  const f2lItems = F2L_CASES.map((c, i) => {
    const { white, low, text } = seen(c.moves), o = pair(c.moves), nth = F2L_CASES.slice(0, i + 1).filter(x => x.group === c.group).length;
    const sec = low.some(Boolean) ? white[1] ? `Ô trắng ở mặt ${white[1] > 0 ? 'trên' : 'dưới'}` : 'Ô trắng ở mặt bên' : F2L_SHEET.find(x => x[0] === c.group)[1];
    return { id: `${c.group}-${nth}`, group: c.group, sec, title: sec, text, moves: c.moves, start: o.start, follow: o.follow, view: [.65, .48], end: 3, say: 'Cách làm.', why: `${c.why} Ba phím xanh ở cuối đưa cặp vào chỗ.` };
  });
  const f2lTab = (name, ...groups) => { const list = f2lItems.filter(c => groups.includes(c.group)); return { name, items: [...new Set(list.map(c => c.sec))].flatMap(sec => list.filter(c => c.sec === sec)) }; };
  const f2l = {
    sheet, id: 'f2l', name: 'F2L: ghép cặp', short: 'Lắp tầng 1 và tầng 2 cùng lúc', group: 'cfop',
    board: {
      goal: 'Bắt đầu khi đã có dấu cộng trắng, cầm mặt trắng ở dưới. F2L ghép một góc trắng với một viên cạnh thành cặp, rồi thả cả hai xuống một lần. Làm 4 lần là xong hai tầng dưới.',
      picture: () => cube({ state: show(S, k => is.centre(k) || k.p[1] < 1), ring: [P.home, P.slot] }, 'Hai tầng dưới đã xong, một cặp được viền hồng'),
      before: () => `<h2 class="big">Tìm một cặp</h2>${aside(cube({ state: pair(hard).start, ring: pair(hard).follow, bold: 6 }, 'Góc trắng và viên cạnh đi chung với nó'),
        p('Tìm một góc trắng ở tầng trên (U). Viên cạnh có đúng hai màu còn lại của góc đó là viên đi chung với nó.'))}${p('Xoay cả khối cho hai mặt có hai màu đó ở phía trước và bên phải. Chỗ nằm giữa hai mặt này là chỗ của cặp, gọi là <strong>chỗ trống</strong>, dù đang có viên khác nằm tạm ở đó.')}${p('Xoay tầng trên đưa góc về ngay trên chỗ trống, rồi chọn hình bên dưới.')}`,
      pick: 'Chọn hình giống khối của bạn.',
      foot: '<a href="#f2l/cho-khac">Có viên kẹt ở chỗ của cặp khác?</a>',
      groups: [f2lTab('Cả hai ở trên', 'de', 'trang-mat-ben', 'trang-tren'), f2lTab('Góc kẹt', 'goc-duoi'), f2lTab('Cạnh kẹt', 'canh-duoi'), f2lTab('Kẹt cả hai', 'hai-vien-duoi')]
    },
    body: () => part(['cho-khac', 'Một viên kẹt ở chỗ của cặp khác'], p('Xoay cả khối cho chỗ đó ở phía trước, bên phải, rồi làm R U R′ để nhấc nó lên tầng trên. Sau đó xoay khối lại và tìm hình như bình thường.')
        + p('Viên đi chung với nó đang ở tầng trên (U) thì trước khi làm, xoay tầng trên cho viên đó sang bên trái. Không thì nó bị kéo xuống theo.'))
      + done(p('Ở bốn mặt bên, hai hàng dưới cùng màu với ô tâm, mặt trắng kín.'), figs(fig(goal('f2l'), '', 'yes')),
        p('Mới học thì đừng cố nhớ 41 kiểu. Thuộc 4 kiểu dễ và mẹo giấu tạm ở cuối trang là giải được hết, các hình này để tra khi bí.'))
      + part(['ly-do', 'Vì sao chỉ 3 nước là lắp được cả cặp?'], p('Đây là kiểu dễ nhất: ô trắng ở mặt phải (R), viên cạnh ở phía sau.'),
        demo({ ...pair(easy), rows: [['R', 'Đẩy cột phải lên. Chỗ trống đi lên theo. Góc chạy ra sau và dính vào viên cạnh thành cặp.'], ['U', 'Gạt tầng trên (U) qua trái. Cả cặp chạy vào đúng chỗ trống đó.'], ["R'", 'Kéo cột phải xuống. Cặp đi xuống theo và nằm đúng chỗ.']] }))
      + part('Vì sao phải giấu tạm một viên?', p('Kiểu khó thì làm cho nó thành kiểu dễ. Hai viên cùng ở tầng trên thì xoay U là cả hai cùng chạy, không tách ra được. Giấu một viên xuống dưới thì viên kia mới đi riêng.'),
        demo({ ...pair(hard), rows: [["F'", 'Xoay mặt trước (F) ngược chiều kim đồng hồ. Viên cạnh xuống dưới, giấu tạm ở đó.'], ['U', 'Gạt tầng trên (U) qua trái. Góc đi chỗ khác, viên cạnh không bị kéo theo.'], ['F', 'Trả mặt trước về. Viên cạnh lên lại tầng trên.'], ['U2', 'Gạt tầng trên 2 lần. Giờ nó giống hệt kiểu dễ ở trên.'], ["R U R'", 'Lắp cặp vào như đã học.']] }))
  };

  /* ---- OLL ---- */
  const SUNE = "R U R' U R U2 R'", BACK = "R U2 R' U' R U' R'", a = [SUNE, 'a'], b = [BACK, 'b'];
  // The three sides in view are enough to tell all seven cases apart, however the top layer is turned (tests/lessons.cjs).
  const look = lamps => ({ same: LAMPS[lamps?.[0]] || [], view: lamps?.[0] === 'L' ? FROM_LEFT : HIGH });
  const OLL = [
    { id: 'mot-goc-truoc', n: 1, title: '1 góc vàng, góc bên phải có ô vàng ở mặt trước', text: 'Để góc vàng ở phía trước, bên trái. Nhìn góc bên phải: ô vàng của nó nằm ở mặt trước (F).', moves: [a], steps: [['Sune', SUNE]], why: 'Công thức này có tên là Sune. Nó xoay ba góc cùng lúc và chừa góc ở phía trước, bên trái, đúng chỗ góc vàng đang nằm.' },
    { id: 'mot-goc-phai', n: 1, title: '1 góc vàng, góc bên phải có ô vàng ở mặt phải', text: 'Để góc vàng ở phía trước, bên trái. Nhìn góc bên phải: ô vàng của nó nằm ở mặt phải (R). Nước U2 đầu tiên đưa góc vàng ra phía sau, bên phải.', moves: ['U2', b], steps: [['U2', 'U2'], ['Sune ngược', BACK]], why: 'Bảy nước sau là Sune làm ngược từ cuối lên đầu. Nó chừa góc ở phía sau, bên phải, nên phải đưa góc vàng về đó trước.' },
    { id: 'hai-goc-den-pha', n: 2, lamps: 'F', title: '2 góc vàng cạnh nhau, có hai đèn pha', text: 'Hai góc vàng nằm cạnh nhau, và một mặt bên có hai đèn pha, tức là hai ô vàng ở hai đầu hàng trên. Để hai đèn pha ở mặt trước (F).', moves: [a, 'U', b], steps: [['Sune', SUNE], ['U', 'U'], ['Sune ngược', BACK]], why: 'Sune đầu đổi nó thành kiểu 1 góc vàng. Xoay U đưa góc vàng về chỗ Sune ngược chừa ra.' },
    { id: 'hai-goc-khong-den', n: 2, turn: "U'", title: '2 góc vàng cạnh nhau, không có đèn pha', text: 'Hai góc vàng nằm cạnh nhau, không mặt nào có hai đèn pha. Để hai góc vàng ở bên phải.', moves: [a, "U'", b], steps: [['Sune', SUNE], ['U′', "U'"], ['Sune ngược', BACK]], why: 'Cũng ra kiểu 1 góc vàng sau Sune đầu, chỉ khác chỗ nên xoay U′.' },
    { id: 'hai-goc-cheo', n: 2, title: '2 góc vàng nằm chéo nhau', text: 'Hai góc vàng nằm chéo nhau. Để một góc vàng ở phía trước, bên phải, và ô vàng của góc bên trái ở mặt trước (F). Chưa giống hình thì xoay U2.', moves: [a, 'U2', b], steps: [['Sune', SUNE], ['U2', 'U2'], ['Sune ngược', BACK]], why: 'Sune đầu ra kiểu 1 góc vàng nằm ở đối diện, nên xoay U2.' },
    { id: 'khong-goc-mot-den', n: 0, lamps: 'L', title: 'Không góc vàng, 1 mặt có hai đèn pha', text: 'Chỉ một mặt bên có hai đèn pha, tức là hai ô vàng ở hai đầu hàng trên. Để mặt đó ở bên trái (L). Hình nhìn từ bên trái.', moves: [a, "U'", a], steps: [['Sune', SUNE], ['U′', "U'"], ['Sune', SUNE]], why: 'Sau Sune đầu, nó thành đúng kiểu làm Sune được. Làm thêm lần nữa là xong.' },
    { id: 'khong-goc-hai-den', n: 0, lamps: 'FB', title: 'Không góc vàng, 2 mặt đều có hai đèn pha', text: 'Hai mặt bên đối diện nhau đều có hai đèn pha. Để hai mặt đó ở phía trước (F) và phía sau (B).', moves: [b, b], steps: [['Sune ngược', BACK], ['Sune ngược', BACK]], why: 'Sune ngược lần đầu ra kiểu 1 góc vàng nằm sẵn đúng chỗ, nên làm liền lần hai. Hai nước R′ và R ở giữa triệt tiêu nhau, bỏ qua cả hai cũng được.' }
  ].map(c => { const s = from(c.steps.map(x => x[1]).join(' ')); return { ...c, start: s, seen: c.turn ? apply(s, c.turn) : s }; });
  const boardItems = n => OLL.filter(c => c.n === n).map(c => ({ ...c, blocks: c.moves, moves: c.steps.map(x => x[1]).join(' '), start: LAST.yellowCorners(c.start), ...look(c.lamps) }));
  const congVang = {
    id: 'cfop-cong-vang', name: 'Dấu cộng vàng', short: 'Nhắc lại bước 4: F, Sexy Move, F′', group: 'cfop',
    board: { goal: 'Bạn đã xong hai tầng dưới bằng F2L. Bài này làm hiện dấu cộng vàng ở mặt trên. Chỉ nhìn 4 ô nằm sát ô tâm vàng, các ô vẽ xám thì vàng hay không cũng kệ.', picture: () => cube(GOALS['dau-cong-vang'], 'Khối khi xong bài này'), groups: YELLOW_CROSS.groups },
    body: () => part(['ly-do', 'Vì sao phải có F ở đầu?'],
        demo({ start: show(YELLOW_CROSS.start, YELLOW_CROSS.keep), rows: [['F', 'Mở mặt trước (F).'], ["R U R' U'", 'Làm cụm bốn nước, còn gọi là Sexy Move.'], ["F'", 'Đóng mặt trước. Hai tầng dưới y như cũ.']] }),
        p('Phần giải thích đầy đủ nằm ở <a href="#dau-cong-vang">bước 4 của cách cơ bản</a>.'))
  };
  const twoLayers = k => k.p[1] < 1 || k.c === 'Y';
  const oll = {
    id: 'oll', name: 'OLL: làm kín mặt vàng', crumb: 'Làm kín mặt vàng', short: '7 kiểu, chỉ dùng Sune và Sune ngược', group: 'cfop',
    board: { goal: 'Sau khi đã có dấu cộng vàng, bước tiếp theo là làm cho cả mặt trên vàng kín. Đếm số góc vàng ở mặt trên, rồi chọn trường hợp bên dưới.', picture: () => cube(GOALS.oll, 'Khối khi xong bài này'),
      groups: [{ name: '1 góc vàng', items: boardItems(1) }, { name: '2 góc vàng', items: boardItems(2) }, { name: 'Không có góc vàng', items: boardItems(0) }] },
    body: () => done(p('Mặt trên vàng kín là xong. Mặt bên còn lệch màu là bình thường, hai bài sau mới xếp chỗ đó.'), figs(fig(goal('oll'), '', 'yes')),
        p('<strong>Đếm được đúng 3 góc vàng?</strong> Có một viên góc bị vặn lệch, phải vặn lại bằng tay.'))
      + part(['ly-do', 'Vì sao chỉ cần Sune và Sune ngược?'],
        demo({ start: show(OLL[0].start, twoLayers), follow: [P.slot, P.home], view: [.65, .55], rows: [["R U R'", 'Cặp viền hồng, đã lắp ở bài F2L, lên tầng trên.'], ['U', 'Cặp đi theo tầng trên.'], ["R U2 R'", 'Đủ một vòng thì cặp về chỗ cũ. Ba góc đã được xoay cho ô vàng lên trên.']] }),
        p('Sune chừa lại góc ở phía trước, bên trái: ô vàng của góc đó vẫn ở mặt trên. Sune ngược xoay ba góc theo chiều kia và chừa góc ở phía sau, bên phải.'),
        p('Vì vậy lúc nào cũng hỏi: góc vàng có nằm ở chỗ được chừa không? Kiểu 2 góc và kiểu không có góc vàng thì làm một cụm trước, nó sẽ thành kiểu 1 góc vàng.'))
  };

  /* ---- PLL, góc ---- */
  const HALF_A = "R U R' U' R' F R F'", HALF_B = "F R U' R' U' R U R' F'", T = "R U R' U' R' F R2 U' R' U' R U R' F'", Y = HALF_B + ' ' + HALF_A;
  const sc = (s, lamps = '') => topDiagram(s, 'side-corners', [], { lamps });
  const tS = start('cfop-pll-corners', 'pll-adjacent'), yS = start('cfop-pll-corners', 'pll-diagonal');
  const cornersDone = apply(S, 'U');
  const topView = k => k.p[1] < 1 || k.n[1] === 1 || is.corner(k);
  const c3 = (s, lamps) => cube({ state: LAST.cornerSides(s), ...look(lamps) }, '');
  const pllGoc = {
    id: 'pll-goc', name: 'PLL 1: xếp góc', short: 'Đổi chỗ 4 góc ở tầng trên', group: 'cfop',
    body: () => p('Mặt vàng đã kín, chỉ còn mặt bên lộn xộn. PLL đổi chỗ các viên ở tầng trên mà không làm hỏng mặt vàng. Bài này xếp 4 góc, bài sau xếp 4 viên cạnh.')
      + part('Cách đọc hình trong bài', figs(fig(c3(tS, 'L'), 'Khối trên tay bạn, nhìn từ bên trái'), fig(sc(tS, 'L'), 'Cùng khối đó, nhìn từ trên')),
        p('Cầm khối thì chỉ thấy hai mặt bên một lúc. Hình nhìn từ trên cho thấy đủ bốn mặt: mỗi vạch là màu của một góc ở mặt bên đó.'), p('Hai ô cùng màu ở hai đầu hàng trên của một mặt bên gọi là <strong>hai đèn pha</strong>. Trong hình, mặt trái có hai đèn pha màu cam. Ô vẽ xám thì bài này chưa cần tới.'))
      + find('<h2>Mấy mặt bên có hai đèn pha?</h2>', p('Xoay cả khối xem đủ bốn mặt bên. Chỉ nhìn 2 ô ở hai đầu hàng trên.'),
        card({ id: 'mot-den-pha', title: '1 mặt có hai đèn pha: T-perm', hold: 'Cầm cho mặt đó ở bên trái (L). Làm 1 lần. Hình nhìn từ bên trái.', pic: tap({ start: LAST.cornerSides(tS), moves: T, ...look('L') }), extra: sides(sc(tS, 'L'), 'Nhìn từ trên: chỉ mặt trái có hai ô cùng màu.'), moves: [["R U R' U'", 'a'], "R' F R2", ["U' R' U' R U R' F'", 'b']], why: 'T-perm đổi chỗ hai góc bên phải. Hai góc bên trái đã đúng với nhau nên phải để ở chỗ không bị đụng tới.' }),
        card({ id: 'khong-den-pha', title: 'Không mặt nào có đèn pha: Y-perm', hold: 'Cầm sao cũng được, miễn mặt vàng ở trên. Làm 1 lần.', pic: tap({ start: LAST.cornerSides(yS), moves: Y, view: HIGH }), extra: sides(sc(yS), 'Nhìn từ trên: mặt nào cũng là hai ô khác màu.'), moves: [[HALF_B, 'b'], [HALF_A, 'a']], why: 'Y-perm đổi chỗ hai góc nằm chéo nhau.', more: 'Chưa thuộc Y-perm thì làm T-perm một lần, sẽ hiện ra một mặt có đèn pha, đưa nó sang trái rồi làm T-perm lần nữa.' }),
        card({ id: 'bon-den-pha', title: 'Cả 4 mặt đều có đèn pha', hold: 'Các góc đã đúng với nhau. Xoay tầng trên (U) cho khớp ô tâm, qua bài sau.', pic: c3(cornersDone), extra: sides(sc(cornersDone), 'Nhìn từ trên: mặt nào cũng là hai ô cùng màu.') }))
      + done(p('Xoay tầng trên (U) tới khi ở cả bốn mặt bên, 2 ô ở hai đầu hàng trên cùng màu với ô tâm. Ô ở giữa hàng trên còn sai là bình thường.'), figs(fig(goal('pll-goc'), '', 'yes')))
      + part(['ly-do', 'Vì sao công thức dài vậy?'],
        demo({ start: show(tS, topView), rows: [[HALF_A, 'Nửa thứ nhất: đổi chỗ vài viên, nhưng làm hỏng mặt vàng.'], [HALF_B, 'Nửa thứ hai: đưa mặt vàng về kín. Hai góc bên phải đã đổi chỗ cho nhau.']] }),
        p('Mỗi nửa đều vừa đổi chỗ vừa xoay lệch ô vàng. Phải ghép cả hai thì phần xoay lệch mới triệt tiêu, chỉ còn phần đổi chỗ.'),
        p('Làm nửa thứ nhất rồi nửa thứ hai là T-perm. Đổi thứ tự hai nửa là Y-perm. Vậy thuộc hai nửa là có cả hai công thức.'),
        p('Khi làm T-perm, F′ cuối nửa đầu và F đầu nửa sau triệt tiêu nhau, R và R nhập thành R2. Nên người ta viết gọn như trong thẻ ở trên.'))
  };

  /* ---- PLL, cạnh ---- */
  const UPERM = "R U' R U R U R U' R' U' R2", UBACK = inverse(UPERM).join(' ');
  const uaS = start('cfop-pll-edges', 'pll-ua'), ubS = start('cfop-pll-edges', 'pll-ub'), hS = start('cfop-pll-edges', 'pll-h'), zS = start('cfop-pll-edges', 'pll-z');
  const sd = (s, rings = []) => topDiagram(s, 'side-edges', rings, { centres: true });
  const u = [UPERM, 'a'];
  // The odd tile at the front, joined to the centre it has to go to when that side is in view.
  const goes = { phai: { same: [[P.topFront, P.front], [P.right, P.right]], view: HIGH }, trai: { same: [[P.topFront, P.front], [P.left, P.left]], view: FROM_LEFT }, sau: { same: [[P.topFront, P.front]], view: HIGH } };
  const e3 = (s, side) => cube({ state: s, ...goes[side] }, '');
  const pllCanh = {
    id: 'pll-canh', name: 'PLL 2: xếp cạnh', short: 'Bước cuối của CFOP', group: 'cfop',
    body: () => p('Các góc đã khớp. Mỗi mặt bên chỉ còn nhiều nhất một ô sai, nằm ở giữa hàng trên. Xếp xong bốn viên cạnh này là giải xong khối.')
      + part('Cách đọc hình trong bài', figs(fig(e3(uaS, 'phai'), 'Khối trên tay bạn'), fig(sd(uaS, [P.topFront]), 'Cùng khối đó, nhìn từ trên')),
        p('Ô ở phía trước màu đỏ, giống ô tâm của mặt phải. Vậy viên đó phải sang mặt phải.'), p('Hình nhìn từ trên cho thấy đủ bốn mặt: vạch ngắn là viên cạnh, vạch dài là ô tâm. Mặt sau có hai vạch cùng màu, tức là đã khớp.'))
      + find('<h2>Có mặt bên nào đã khớp hết chưa?</h2>', p('Trước khi nhìn, xoay tầng trên (U) cho các góc khớp ô tâm ở cả bốn mặt.'),
        card({ id: 'u-phai', title: '1 mặt đã khớp, ô ở phía trước giống mặt phải', hold: 'Cầm cho mặt đã khớp ở phía sau (B). Ô giữa hàng trên của mặt trước (F) cùng màu với mặt phải (R). Làm 1 lần.', pic: tap({ start: uaS, moves: UPERM, ...goes.phai }), extra: sides(sd(uaS, [P.topFront]), 'Nhìn từ trên: mặt sau đã khớp.'), moves: [u] }),
        card({ id: 'u-trai', title: '1 mặt đã khớp, ô ở phía trước giống mặt trái', hold: 'Cầm cho mặt đã khớp ở phía sau (B). Ô giữa hàng trên của mặt trước (F) cùng màu với mặt trái (L). Làm 2 lần liền, giữ nguyên cách cầm. Hình nhìn từ bên trái.', pic: tap({ start: ubS, moves: UPERM + ' ' + UPERM, ...goes.trai }), extra: sides(sd(ubS, [P.topFront]), 'Nhìn từ trên: mặt sau đã khớp.'), moves: [u, u], why: 'Làm 2 lần bằng cho ba viên chạy một vòng theo chiều ngược lại.', more: 'Muốn nhanh thì học thêm chiều ngược: ' + nice(UBACK) + '. Đó là U-perm đọc từ cuối về đầu, nước nào cũng xoay ngược lại.' }),
        card({ id: 'doi-dien-nhau', title: 'Chưa mặt nào khớp, ô ở phía trước giống mặt sau', hold: 'Cầm sao cũng được.', pic: tap({ start: hS, moves: `${UPERM} U ${UPERM} U'`, ...goes.sau }), extra: sides(sd(hS, [P.topFront]), 'Nhìn từ trên: chưa mặt nào khớp.'), moves: [u, 'U', u, "U'"], why: 'Bốn viên đổi chỗ qua lại từng đôi. Làm một lần, xoay U cho lệch đi một mặt, làm lần nữa rồi xoay U′ trả các góc về.' }),
        card({ id: 'canh-ben-nhau', title: 'Chưa mặt nào khớp, ô ở phía trước giống mặt phải', hold: 'Thấy nó giống mặt trái (L) thì xoay cả khối cho mặt trái ra phía trước, nó sẽ giống mặt phải (R).', pic: tap({ start: zS, moves: `${UPERM} U' ${UPERM} U`, ...goes.phai }), extra: sides(sd(zS, [P.topFront]), 'Nhìn từ trên: chưa mặt nào khớp.'), moves: [u, "U'", u, 'U'], why: 'Giống kiểu trên, chỉ khác chiều xoay tầng trên ở giữa hai lần.' }))
      + done(p('Cả 6 mặt đều một màu. Bạn vừa giải xong bằng CFOP.'), figs(fig(goal('pll-canh'), '', 'yes')), p('Vẫn còn ô sai? Xoay tầng trên (U) cho các góc khớp ô tâm rồi nhìn lại từ đầu.'))
      + part(['ly-do', 'Vì sao chỉ cần thuộc một công thức?'],
        demo({ start: uaS, follow: [P.topFront], rows: [["R U' R U R U", 'Nửa đầu xáo tầng trên và cột phải. Nhìn rối là bình thường.'], ["R U' R' U' R2", 'Nửa sau đưa hai tầng dưới về như cũ. Viên viền hồng đã sang mặt phải (R), khớp màu.']] }),
        p('Công thức này tên là U-perm. Viên cạnh ở phía sau nằm yên, ba viên kia chạy một vòng: trái ra trước, trước sang phải, phải sang trái.'),
        p('Ba viên chạy vòng tròn thì làm 3 lần là về như cũ. Vậy làm 2 lần cũng bằng chạy một vòng theo chiều ngược lại.'))
  };

  globalThis.F2L_CASES = F2L_CASES;
  globalThis.OLL_CASES = OLL;
  globalThis.CFOP_LESSONS = [f2l, congVang, oll, pllGoc, pllCanh];
})();
