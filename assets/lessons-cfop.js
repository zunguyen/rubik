/* F2L, OLL and the two PLL lessons, for learners who can already solve the cube.
   The 41 F2L cases are listed once; the picture in the right column is always the mirror of the left one. */
(() => {
  const { use, arrows, P, is, at, show, cube, demo, p, fig, figs, part, aside, sides, LAST, LAMPS, HIGH, FROM_LEFT, done, start, nice, turner, frame, TURNERS, svg } = Kit;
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
  const sheet = () => p('Hai hình cùng hàng là soi gương của nhau. Ba nước tô màu ở cuối là cụm Lắp cặp, cả 41 kiểu chỉ có bốn cách lắp. Bấm hình để xem nó xoay.')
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
    return { id: `${c.group}-${nth}`, group: c.group, sec, title: sec, text, moves: c.moves, start: o.start, follow: o.follow, view: [.65, .48], end: true, say: 'Cách làm.', why: `${c.why} Cụm Lắp cặp ở cuối đưa cả hai vào chỗ.` };
  });
  const f2lTab = (name, ...groups) => { const list = f2lItems.filter(c => groups.includes(c.group)); return { name, items: [...new Set(list.map(c => c.sec))].flatMap(sec => list.filter(c => c.sec === sec)) }; };
  const f2l = {
    sheet, id: 'f2l', name: 'F2L: ghép cặp', short: 'Lắp tầng 1 và tầng 2 cùng lúc', group: 'cfop',
    board: {
      goal: 'Có dấu cộng trắng rồi, cầm mặt trắng ở dưới. Ghép một góc trắng với một viên cạnh thành cặp, thả xuống cùng lúc. Đủ 4 cặp là xong hai tầng dưới.',
      picture: () => cube({ state: show(S, k => is.centre(k) || k.p[1] < 1), ring: [P.home, P.slot] }, 'Hai tầng dưới đã xong, một cặp được viền hồng'),
      before: () => part('Tìm một cặp', aside(cube({ state: pair(hard).start, ring: pair(hard).follow, bold: 6 }, 'Góc trắng và viên cạnh đi chung với nó'),
        p('Tìm một góc trắng ở tầng trên (U), như góc trắng, xanh lá, đỏ trong hình. Viên cạnh xanh lá, đỏ là viên đi chung với nó.')), p('Xoay cả khối cho hai mặt có hai màu đó ở phía trước và bên phải. Giữa hai mặt là <strong>chỗ trống</strong>, nơi cặp sẽ vào.'), p('Xoay tầng trên đưa góc về ngay trên chỗ trống, rồi chọn hình bên dưới.')),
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
  const SUNE = "R U R' U R U2 R'", BACK = "R U2 R' U' R U' R'";
  // The three sides in view are enough to tell all seven cases apart, however the top layer is turned (tests/lessons.cjs).
  const look = lamps => ({ same: LAMPS[lamps?.[0]] || [], view: lamps?.[0] === 'L' ? FROM_LEFT : HIGH });
  const OLL = [
    { id: 'mot-goc-truoc', short: 'Góc kế bên, vàng ở trước', n: 1, title: '1 góc ngửa, ô vàng của góc kế bên ở mặt trước', text: 'Cầm góc ngửa ở phía trước, bên trái. Góc kế bên, ở bên phải, có ô vàng nằm ở mặt trước (F).', steps: [['Sune', SUNE]], why: 'Công thức này có tên là Sune. Nó xoay ba góc cùng lúc. Riêng góc ở phía trước, bên trái có đổi chỗ nhưng vẫn ngửa, nên phải để góc ngửa ở đó.' },
    { id: 'mot-goc-phai', short: 'Góc kế bên, vàng bên phải', n: 1, title: '1 góc ngửa, ô vàng của góc kế bên ở mặt phải', text: 'Cầm góc ngửa ở phía trước, bên trái. Góc kế bên, ở bên phải, có ô vàng nằm ở mặt phải (R).', steps: [['U2', 'U2'], ['Anti-Sune', BACK]], why: 'Bảy nước sau là Sune làm ngược từ cuối lên đầu. Góc vẫn ngửa là góc ở phía sau, bên phải, nên phải đưa góc ngửa về đó trước.' },
    { id: 'hai-goc-cheo', short: 'Nằm chéo', n: 2, title: '2 góc ngửa nằm chéo nhau', text: 'Cầm một góc ngửa ở phía trước, bên phải. Góc bên trái có ô vàng nằm ở mặt trước (F). Chưa giống hình thì xoay U2.', steps: [['Sune', SUNE], ['U2', 'U2'], ['Anti-Sune', BACK]], why: 'Sune đầu ra kiểu 1 góc ngửa nằm ở đối diện, nên xoay U2.' },
    { id: 'hai-goc-den-pha', short: '1 mặt có 2 ô vàng', n: 2, lamps: 'F', title: '2 góc ngửa cạnh nhau, 1 mặt có 2 ô vàng', text: 'Một mặt bên có 2 ô vàng ở hai đầu hàng trên. Để mặt đó ở phía trước (F).', steps: [['Sune', SUNE], ['U', 'U'], ['Anti-Sune', BACK]], why: 'Sune đầu đổi nó thành kiểu 1 góc ngửa. Xoay U đưa góc ngửa về chỗ Anti-Sune chừa ra.' },
    { id: 'hai-goc-khong-den', short: '2 ô vàng ở 2 mặt', n: 2, turn: "U'", title: '2 góc ngửa cạnh nhau, 2 ô vàng ở 2 mặt khác nhau', text: 'Hai góc ngửa nằm cạnh nhau, không mặt bên nào có 2 ô vàng. Để hai góc ngửa ở bên phải.', steps: [['Sune', SUNE], ['U′', "U'"], ['Anti-Sune', BACK]], why: 'Cũng ra kiểu 1 góc ngửa sau Sune đầu, chỉ khác chỗ nên xoay U′.' },
    { id: 'khong-goc-mot-den', short: '1 mặt có 2 ô vàng', n: 0, lamps: 'L', title: 'Không góc ngửa, 1 mặt có 2 ô vàng', text: 'Chỉ một mặt bên có 2 ô vàng ở hai đầu hàng trên. Để mặt đó ở bên trái (L). Hình nhìn từ bên trái.', steps: [['Sune', SUNE], ['U′', "U'"], ['Sune', SUNE]], why: 'Sau Sune đầu, nó thành đúng kiểu làm Sune được. Làm thêm lần nữa là xong.' },
    { id: 'khong-goc-hai-den', short: '2 mặt có 2 ô vàng', n: 0, lamps: 'FB', title: 'Không góc ngửa, 2 mặt đều có 2 ô vàng', text: 'Hai mặt bên đối diện nhau đều có 2 ô vàng ở hai đầu hàng trên. Để hai mặt đó ở phía trước (F) và phía sau (B).', steps: [['Anti-Sune', BACK], ['Anti-Sune', BACK]], why: 'Anti-Sune lần đầu ra kiểu 1 góc ngửa nằm sẵn đúng chỗ, nên làm liền lần hai. Hai nước R′ và R ở giữa triệt tiêu nhau, bỏ qua cả hai cũng được.' }
  ].map(c => { const s = from(c.steps.map(x => x[1]).join(' ')); return { ...c, start: s, seen: c.turn ? apply(s, c.turn) : s }; });
  const boardItems = n => OLL.filter(c => c.n === n).map(c => ({ ...c, moves: c.steps.map(x => x[1]).join(' '), start: LAST.yellowCorners(c.start), ...look(c.lamps) }));
  const congVang = {
    id: 'cfop-cong-vang', name: 'Dấu cộng vàng', short: 'Nhắc lại bước 4: F, Sexy Move, F′', group: 'cfop',
    board: { goal: 'Hai tầng dưới xong rồi, giờ làm dấu cộng vàng ở mặt trên. Chỉ nhìn 4 ô sát ô tâm vàng, ô xám thì bỏ qua.', picture: () => cube(GOALS['dau-cong-vang'], 'Khối khi xong bài này'), groups: YELLOW_CROSS.groups },
    body: () => part(['ly-do', 'Vì sao phải có F ở đầu?'],
        use({ name: 'F, Sexy Move, F′', moves: YELLOW_CROSS.moves, pic: figs(...[YELLOW_CROSS.start, apply(YELLOW_CROSS.start, YELLOW_CROSS.moves)].map((x, k) => fig(cube({ state: LAST.cross(x), view: HIGH }, ''), k ? 'Sau' : 'Trước'))),
          de: 'Lật các viên cạnh cho ô vàng lên mặt trên, thành dấu cộng.', doi: 'Chỉ các viên ở tầng trên.', giu: 'Cả hai tầng dưới.' }),
        demo({ start: show(YELLOW_CROSS.start, YELLOW_CROSS.keep), rows: [['F', 'Mở mặt trước (F).'], ["R U R' U'", 'Làm cụm bốn nước, còn gọi là Sexy Move.'], ["F'", 'Đóng mặt trước. Hai tầng dưới y như cũ.']] }),
        p('Phần giải thích đầy đủ nằm ở <a href="#dau-cong-vang">bước 4 của cách cơ bản</a>.'))
  };
  const twoLayers = k => k.p[1] < 1 || k.c === 'Y';
  const oll = {
    id: 'oll', name: 'OLL: làm kín mặt vàng', crumb: 'Làm kín mặt vàng', short: '7 kiểu, chỉ dùng Sune và Anti-Sune', group: 'cfop',
    board: { goal: 'Có dấu cộng vàng rồi, giờ làm kín cả mặt trên. Đếm xem có mấy <strong>góc ngửa</strong>, tức là góc có ô vàng nằm ở mặt trên.', picture: () => cube(GOALS.oll, 'Khối khi xong bài này'),
      groups: [{ name: '1 góc ngửa', items: boardItems(1) }, { name: '2 góc ngửa', items: boardItems(2) }, { name: 'Không góc nào ngửa', items: boardItems(0) }] },
    body: () => done(p('Mặt trên vàng kín là xong. Mặt bên còn lệch màu là bình thường, hai bài sau mới xếp chỗ đó.'), figs(fig(goal('oll'), '', 'yes')),
        p('<strong>Đếm được đúng 3 góc ngửa?</strong> Có một viên góc bị vặn lệch, phải vặn lại bằng tay.'))
      + part(['ly-do', 'Vì sao chỉ cần Sune và Anti-Sune?'],
        ...[['Sune', SUNE, 'phía trước, bên trái', [[-1, 1, 1], [1, 1, -1]], 'Cặp ở phía trước, bên phải lên tầng trên, đi đúng một vòng rồi về chỗ cũ. Trong lúc đó ba góc bị xoay. Xem từng nước ở dưới.'], ['Anti-Sune', BACK, 'phía sau, bên phải', [[1, 1, -1], [-1, 1, 1]], 'Nó là Sune làm ngược từ nước cuối về nước đầu, nên ba góc xoay theo chiều ngược lại.']].map(([name, m, spot, kept, nho]) => {
          const before = apply(solved(), inverse(m)); return use({ name, moves: m, pic: figs(...[before, apply(before, m)].map((x, k) => fig(cube({ state: LAST.yellowCorners(x), view: HIGH, ring: [kept[k]] }, ''), k ? 'Sau: 4 góc ngửa' : 'Trước: 1 góc ngửa'))),
          de: 'Đang có 1 góc ngửa, làm xong thì cả 4 góc đều là góc ngửa. Mặt trên vàng kín.', doi: 'Ba góc còn lại: ô vàng đang nằm ở mặt bên, được xoay lên mặt trên.',
          giu: `Góc ngửa có sẵn (viền hồng). Trước khi làm, đặt nó ở ${spot}. Nó chạy qua chỗ khác nhưng ô vàng vẫn ở mặt trên. Dấu cộng vàng và hai tầng dưới cũng còn nguyên.`, nho }); }),
        demo({ start: show(OLL[0].start, twoLayers), follow: [P.slot, P.home], view: [.65, .55], rows: [["R U R'", 'Cặp viền hồng, đã lắp ở bài F2L, lên tầng trên.'], ['U', 'Cặp đi theo tầng trên.'], ["R U2 R'", 'Đủ một vòng thì cặp về chỗ cũ. Ba góc đã được xoay cho ô vàng lên trên.']] }),
        p('Vì vậy trước khi làm, luôn hỏi: góc ngửa đã nằm đúng chỗ chưa? Sune thì ở phía trước, bên trái. Anti-Sune thì ở phía sau, bên phải. Kiểu 2 góc và kiểu không có góc ngửa thì làm một cụm trước, nó sẽ thành kiểu 1 góc ngửa.'))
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
    board: {
      goal: 'Mặt vàng đã kín. Bài này đưa 4 góc ở tầng trên về đúng chỗ, bài sau tới 4 viên cạnh.', picture: () => goal('pll-goc'),
      how: 'Mấy mặt có hai đèn pha? Đủ cả 4 mặt thì xoay tầng trên (U) cho khớp ô tâm rồi qua bài sau.',
      groups: [
        { name: '1 mặt có đèn pha', items: [{ id: 'mot-den-pha', title: '1 mặt có hai đèn pha: T-perm', text: 'Cầm cho mặt đó ở bên trái (L). Làm 1 lần. Hình nhìn từ bên trái.', moves: T, start: LAST.cornerSides(tS), ...look('L'), raw: tS, flat: (x, first) => sc(x, first ? 'L' : ''), why: 'T-perm đổi chỗ hai góc bên phải. Hai góc bên trái đã đúng với nhau nên phải để ở chỗ không bị đụng tới.' }] },
        { name: 'Không có đèn pha', items: [{ id: 'khong-den-pha', title: 'Không mặt nào có đèn pha: Y-perm', text: 'Cầm sao cũng được, miễn mặt vàng ở trên. Chưa thuộc thì làm T-perm một lần, rồi xem mục 1 mặt có đèn pha.', moves: Y, start: LAST.cornerSides(yS), view: HIGH, raw: yS, flat: x => sc(x), why: 'Y-perm đổi chỗ hai góc nằm chéo nhau.' }] }],
      before: () => part('Tìm hai đèn pha', figs(fig(c3(tS, 'L'), 'Khối trên tay bạn, nhìn từ bên trái'), fig(sc(tS, 'L'), 'Cùng khối đó, nhìn từ trên')),
        p('Cầm mặt vàng ở trên. Nhìn hàng trên của từng mặt bên: hai ô ở hai đầu cùng màu là <strong>hai đèn pha</strong>, như hai ô cam trong hình.'), p('Xoay cả khối, tìm đủ bốn mặt.'))
    },
    body: () => done(p('Xoay tầng trên (U) tới khi ở cả bốn mặt bên, 2 ô ở hai đầu hàng trên cùng màu với ô tâm. Ô ở giữa hàng trên còn sai là bình thường.'), figs(fig(goal('pll-goc'), '', 'yes')))
      + part(['ly-do', 'Vì sao công thức dài vậy?'],
        use({ name: 'T-perm', moves: T, pic: figs(fig(arrows(T), 'Hai góc bên phải đổi chỗ.')), de: 'Đổi chỗ hai góc nằm cạnh nhau.',
          doi: 'Hai góc bên phải đổi cho nhau. Kéo theo hai viên cạnh bên trái và bên phải cũng đổi, bài sau mới lo.', giu: 'Mặt vàng vẫn kín, hai góc bên trái và hai tầng dưới nằm yên.' }),
        use({ name: 'Y-perm', moves: Y, pic: figs(fig(arrows(Y), 'Hai góc chéo nhau đổi chỗ.')), de: 'Đổi chỗ hai góc nằm chéo nhau.',
          doi: 'Góc ở phía trước, bên phải đổi với góc ở phía sau, bên trái. Kéo theo hai viên cạnh ở phía sau và bên trái cũng đổi.', giu: 'Mặt vàng vẫn kín, hai góc kia và hai tầng dưới nằm yên.' }),
        demo({ start: show(tS, topView), rows: [[HALF_A, 'Nửa thứ nhất: đổi chỗ vài viên, nhưng làm hỏng mặt vàng.'], [HALF_B, 'Nửa thứ hai: đưa mặt vàng về kín. Hai góc bên phải đã đổi chỗ cho nhau.']] }),
        p('Mỗi nửa đều vừa đổi chỗ vừa xoay lệch ô vàng. Phải ghép cả hai thì phần xoay lệch mới triệt tiêu, chỉ còn phần đổi chỗ. Nửa thứ nhất chính là Sexy Move rồi tới Sledgehammer.'),
        p('Làm nửa thứ nhất rồi nửa thứ hai là T-perm. Đổi thứ tự hai nửa là Y-perm. Vậy thuộc hai nửa là có cả hai công thức.'),
        p('Khi làm T-perm, F′ cuối nửa đầu và F đầu nửa sau triệt tiêu nhau, R và R nhập thành R2. Nên người ta viết gọn như ở trên.'))
  };

  /* ---- PLL, cạnh ---- */
  const UPERM = "R U' R U R U R U' R' U' R2", UBACK = inverse(UPERM).join(' ');
  const uaS = start('cfop-pll-edges', 'pll-ua'), ubS = start('cfop-pll-edges', 'pll-ub'), hS = start('cfop-pll-edges', 'pll-h'), zS = start('cfop-pll-edges', 'pll-z');
  const sd = (s, rings = []) => topDiagram(s, 'side-edges', rings, { centres: true });
  // The odd tile at the front, joined to the centre it has to go to when that side is in view.
  const goes = { phai: { same: [[P.topFront, P.front], [P.right, P.right]], view: HIGH }, trai: { same: [[P.topFront, P.front], [P.left, P.left]], view: FROM_LEFT }, sau: { same: [[P.topFront, P.front]], view: HIGH } };
  const e3 = (s, side) => cube({ state: s, ...goes[side] }, '');
  const edges4 = (x, first) => sd(x, first ? [P.topFront] : []);
  const pllCanh = {
    id: 'pll-canh', name: 'PLL 2: xếp cạnh', short: 'Bước cuối của CFOP', group: 'cfop',
    board: {
      goal: 'Các góc đã đúng. Xếp nốt 4 viên cạnh ở tầng trên là giải xong khối.', picture: () => goal('pll-canh'),
      how: 'Có mặt bên nào đã kín một màu chưa?',
      groups: [
        { name: '1 mặt đã khớp', items: [
          { id: 'u-phai', short: 'Phía trước giống mặt phải', title: '1 mặt đã khớp, ô ở phía trước giống mặt phải', text: 'Cầm cho mặt đã khớp ở phía sau (B). Ô giữa hàng trên của mặt trước (F) cùng màu với mặt phải (R). Làm 1 lần.', moves: UPERM, start: uaS, ...goes.phai, raw: uaS, flat: edges4, say: 'Mẹo nhớ.', why: 'Bốn lần R liền nhau, xen giữa là U′, U, U, U′. Rồi R′ U′ R2 để về.' },
          { id: 'u-trai', short: 'Phía trước giống mặt trái', title: '1 mặt đã khớp, ô ở phía trước giống mặt trái', text: 'Cầm cho mặt đã khớp ở phía sau (B). Ô giữa hàng trên của mặt trước (F) cùng màu với mặt trái (L). Làm 2 lần liền, giữ nguyên cách cầm. Hình nhìn từ bên trái.', moves: UPERM, times: 2, print: `${UPERM} ${UPERM}`, start: ubS, ...goes.trai, raw: ubS, flat: edges4, why: 'Làm 2 lần bằng cho ba viên chạy một vòng theo chiều ngược lại.' }] },
        { name: 'Chưa mặt nào khớp', items: [
          { id: 'doi-dien-nhau', short: 'Phía trước giống mặt sau', title: 'Chưa mặt nào khớp, ô ở phía trước giống mặt sau', text: 'Ô giữa hàng trên của mặt trước (F) cùng màu với mặt sau (B). Cầm sao cũng được.', moves: `${UPERM} U ${UPERM} U'`, start: hS, ...goes.sau, raw: hS, flat: edges4, why: 'Bốn viên đổi chỗ qua lại từng đôi. Làm một lần, xoay U cho lệch đi một mặt, làm lần nữa rồi xoay U′ trả các góc về.' },
          { id: 'canh-ben-nhau', short: 'Phía trước giống mặt phải', title: 'Chưa mặt nào khớp, ô ở phía trước giống mặt phải', text: 'Ô viền hồng giống mặt phải (R). Giống mặt trái thì xoay cả khối, đưa mặt đó ra trước.', moves: `${UPERM} U' ${UPERM} U`, start: zS, ...goes.phai, raw: zS, flat: edges4, why: 'Giống trường hợp 1, chỉ khác chiều xoay tầng trên ở giữa hai lần.' }] }],
      before: () => part('Xem viên cạnh phải đi đâu', figs(fig(e3(uaS, 'phai'), 'Khối trên tay bạn'), fig(sd(uaS, [P.topFront]), 'Cùng khối đó, nhìn từ trên')),
        p('Xoay tầng trên (U) cho bốn góc khớp ô tâm. Rồi nhìn ô giữa hàng trên của mặt trước: trong hình nó màu đỏ, giống mặt phải, nên phải sang mặt phải.'))
    },
    body: () => done(p('Cả 6 mặt đều một màu. Bạn vừa giải xong bằng CFOP.'), figs(fig(goal('pll-canh'), '', 'yes')), p('Vẫn còn ô sai? Xoay tầng trên (U) cho các góc khớp ô tâm rồi nhìn lại từ đầu.'))
      + part(['ly-do', 'Vì sao chỉ cần thuộc một công thức?'],
        use({ name: 'U-perm', moves: UPERM, pic: figs(fig(arrows(UPERM), 'Ba viên cạnh chạy một vòng.')), de: 'Đưa các viên cạnh cuối cùng về đúng mặt.',
          doi: 'Ba viên cạnh: trái ra trước, trước sang phải, phải sang trái.', giu: 'Viên cạnh ở phía sau, cả bốn góc, mặt vàng và hai tầng dưới.',
          nho: 'Công thức chỉ xoay R và U, nên cột trái của hai tầng dưới không hề bị đụng. Cột phải bị xáo ở nhịp 1 và 2, tới nhịp 3 thì trả về.' }),
        demo({ start: uaS, follow: [P.topFront], rows: [["R U' R U", 'Nhịp 1: U′ rồi U. Khối bắt đầu rối, đó là bình thường.'], ["R U R U'", 'Nhịp 2: U rồi U′. Vẫn còn rối, cứ làm tiếp.'], ["R' U' R2", 'Nhịp 3: hai tầng dưới về như cũ. Viên viền hồng đã sang mặt phải (R), khớp màu.']] }),
        p('Ba viên chạy vòng tròn thì làm 3 lần là về như cũ. Vậy làm 2 lần cũng bằng chạy một vòng theo chiều ngược lại.'))
  };

  globalThis.F2L_CASES = F2L_CASES;
  globalThis.OLL_CASES = OLL;
  globalThis.CFOP_LESSONS = [f2l, congVang, oll, pllGoc, pllCanh];
})();
