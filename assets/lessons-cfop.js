/* F2L, OLL and the two PLL lessons, for learners who can already solve the cube.
   The 41 F2L cases are listed once; the picture in the right column is always the mirror of the left one. */
(() => {
  const { P, is, at, show, run, cube, tap, demo, p, fig, figs, part, recall, aside, card, sides, LAST, LAMPS, HIGH, FROM_LEFT, find, done, start, nice, turner, frame, TURNERS, svg } = Kit;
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
      ['Nhấc góc lên, rồi lắp như các kiểu trên.', ["U R U R' U' F' U' F", "F' U' F U F' U' F", "R U' R' U R U' R'"]]]],
    ['canh-duoi', 'Viên cạnh kẹt ở dưới', [
      ['Nhấc viên cạnh lên, rồi lắp như các kiểu trên.', ["U F' U2 F U' F' U' F", "U' R U R' U F' U' F"]],
      ['Hai kiểu này không có hình soi gương.', ["1R U R' U' R U R' U' R U R'", "1F' U F U' R U' R'"]]]],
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
  const groupPic = moves => { const o = pair(moves); return cube({ state: o.start, ring: o.follow, bold: 8 }, ''); };
  const hard = "F' U F U2 R U R'";
  const f2l = {
    id: 'f2l', name: 'F2L: ghép cặp', short: 'Lắp tầng 1 và tầng 2 cùng lúc', group: 'cfop',
    body: () => p('Cách cơ bản lắp 4 góc trắng, rồi mới lắp 4 viên cạnh. F2L gom một góc với một viên cạnh thành cặp ở tầng trên, rồi thả cả hai xuống một lần. Làm 4 lần là xong hai tầng dưới.')
      + p('Bắt đầu khi đã có dấu cộng trắng, cầm mặt trắng ở dưới.')
      + figs(fig(cube({ state: show(S, k => is.centre(k) || is.edge(k) && k.p[1] === -1) }), 'Đang có dấu cộng trắng'), fig(cube({ state: show(S, k => is.centre(k) || k.p[1] < 1), ring: [P.home, P.slot] }), 'Lắp đủ 4 cặp như cặp viền hồng'))
      + recall(['Chỗ của một viên.', 'Góc trắng, xanh lá, đỏ nằm giữa ba mặt trắng, xanh lá, đỏ. Viên cạnh xanh lá, đỏ nằm ngay phía trên nó.'], ['Công thức tầng 2.', 'Ở đó góc trắng cũng dính với viên cạnh thành một cặp rồi mới đi xuống. F2L là làm chuyện đó ngay từ đầu.'], ['Soi gương:', 'đổi R thành F′, R′ thành F, và đổi chiều mọi nước U.'])
      + part('Hai viên nào đi chung một cặp?',
        aside(groupPic(hard), p('Tìm một góc trắng ở tầng trên (U). Bỏ màu trắng ra, còn hai màu. Viên cạnh có đúng hai màu đó đi chung với nó.'), p('Xoay cả khối cho hai mặt có hai màu đó ở phía trước và bên phải. Chỗ nằm giữa hai mặt này ở hai tầng dưới là chỗ của cặp, gọi là <strong>chỗ trống</strong>, dù đang có viên khác nằm tạm ở đó. Rồi xoay tầng trên đưa góc về ngay trên chỗ trống.')))
      + part('Vì sao chỉ 3 nước là lắp được cả cặp?', p('Đây là kiểu dễ nhất: ô trắng ở mặt phải (R), viên cạnh ở phía sau.'),
        demo({ ...pair("R U R'"), rows: [['R', 'Đẩy cột phải lên. Chỗ trống đi lên theo. Góc chạy ra sau và dính vào viên cạnh thành cặp.'], ['U', 'Gạt tầng trên (U) qua trái. Cả cặp chạy vào đúng chỗ trống đó.'], ["R'", 'Kéo cột phải xuống. Cặp đi xuống theo và nằm đúng chỗ.']] }))
      + part('Cái mới: giấu tạm một viên', p('Kiểu khó thì làm cho nó thành kiểu dễ. Hai viên cùng ở tầng trên thì xoay U là cả hai cùng chạy, không tách ra được. Giấu một viên xuống dưới thì viên kia mới đi riêng.'),
        demo({ ...pair(hard), rows: [["F'", 'Xoay mặt trước (F) ngược chiều kim đồng hồ. Viên cạnh xuống dưới, giấu tạm ở đó.'], ['U', 'Gạt tầng trên (U) qua trái. Góc đi chỗ khác, viên cạnh không bị kéo theo.'], ['F', 'Trả mặt trước về. Viên cạnh lên lại tầng trên.'], ['U2', 'Gạt tầng trên 2 lần. Giờ nó giống hệt kiểu dễ ở trên.'], ["R U R'", 'Lắp cặp vào như đã học.']] }))
      + find('<h2>Cặp của bạn đang nằm thế nào?</h2>', p('Có 41 kiểu, chia thành 6 nhóm. Bấm nhóm giống khối của bạn để tới đó.'),
        `<div class="pick wide">${F2L_SHEET.map(([id, name, list]) => `<a href="#f2l/${id}">${groupPic(list[0][1][0])}<span>${name}</span></a>`).join('')}</div>`,
        p('Có viên kẹt ở chỗ của cặp khác thì <a href="#f2l/cho-khac">nhấc nó lên trước</a>.'),
        p('Hai hình cùng hàng là soi gương của nhau. Ba nước cuối tô xanh, cả 41 kiểu chỉ có bốn cách kết thúc. Bấm hình để xem nó xoay.'),
        F2L_SHEET.map(([id, name, list]) => `<div class="group" id="${id}"><h3>${name}</h3>${list.map(([why, ms]) => `<p class="note">${why}</p>${f2lRows(ms)}`).join('')}</div>`).join(''),
        `<div class="group" id="cho-khac"><h3>Một viên kẹt ở chỗ của cặp khác</h3>${p('Xoay cả khối cho chỗ đó ở phía trước, bên phải, rồi làm R U R′ để nhấc nó lên tầng trên. Sau đó xoay khối lại và tìm hình như bình thường.') + p('Viên đi chung với nó đang ở tầng trên (U) thì trước khi làm, xoay tầng trên cho viên đó sang bên trái. Không thì nó bị kéo xuống theo.')}</div>`)
      + done(p('Ở bốn mặt bên, hai hàng dưới cùng màu với ô tâm, mặt trắng kín.'), figs(fig(goal('f2l'), '', 'yes')),
        p('Mới học thì đừng cố nhớ 41 kiểu. Thuộc 4 kiểu dễ và mẹo giấu tạm là giải được hết, bảng này để tra khi bí.')),
    quiz: { ask: 'Bạn sẽ làm gì với cặp này?', items: F2L_CASES.map(c => ({ pic: () => groupPic(c.moves), moves: c.moves, answer: c.why === 'Hai kiểu này không có hình soi gương.' ? 'Nhấc viên cạnh lên, rồi lắp lại.' : c.why })) },
    practice: 'f2l-basic-1'
  };

  /* ---- OLL ---- */
  const SUNE = "R U R' U R U2 R'", BACK = "R U2 R' U' R U' R'", a = [SUNE, 'a'], b = [BACK, 'b'];
  // The three sides in view are enough to tell all seven cases apart, however the top layer is turned (tests/lessons.cjs).
  const look = lamps => ({ same: LAMPS[lamps?.[0]] || [], view: lamps?.[0] === 'L' ? FROM_LEFT : HIGH });
  const face = (s, lamps) => cube({ state: LAST.yellowCorners(s), ...look(lamps) }, '');
  const OLL = [
    { id: 'mot-goc-truoc', n: 1, title: '1 góc vàng, góc bên phải có ô vàng ở mặt trước', text: 'Để góc vàng ở phía trước, bên trái. Nhìn góc bên phải: ô vàng của nó nằm ở mặt trước (F).', moves: [a], steps: [['Sune', SUNE]], why: 'Góc vàng nằm đúng chỗ Sune chừa ra. Ba góc kia được xoay lên cùng lúc.' },
    { id: 'mot-goc-phai', n: 1, title: '1 góc vàng, góc bên phải có ô vàng ở mặt phải', text: 'Để góc vàng ở phía trước, bên trái. Nhìn góc bên phải: ô vàng của nó nằm ở mặt phải (R). Nước U2 đầu tiên đưa góc vàng ra phía sau, bên phải.', moves: ['U2', b], steps: [['U2', 'U2'], ['Sune ngược', BACK]], why: 'Sune ngược chừa góc ở phía sau, bên phải, nên phải đưa góc vàng về đó trước.' },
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
    body: () => recall(['Cụm R U R′ U′,', 'còn gọi là Sexy Move: phải lên, trên qua trái, phải xuống, trên qua phải.'], ['Xoay ra rồi trả lại.', 'F xoay mặt trước, F′ trả nó về.'])
      + part('Mở mặt trước, làm, rồi đóng lại',
        demo({ start: show(YELLOW_CROSS.start, YELLOW_CROSS.keep), rows: [['F', 'Mở mặt trước (F).'], ["R U R' U'", 'Làm Sexy Move.'], ["F'", 'Đóng mặt trước. Hai tầng dưới y như cũ.']] }),
        p('Muốn biết vì sao phải có F ở đầu thì xem <a href="#dau-cong-vang">bước 4 của cách cơ bản</a>.')),
    quiz: { ask: 'Để hình này thế nào, rồi làm mấy lần?', items: YELLOW_CROSS.quiz },
    practice: 'line'
  };
  const twoLayers = k => k.p[1] < 1 || k.c === 'Y';
  const spins = ['', 'U', 'U2', "U'"];
  const oll = {
    id: 'oll', name: 'OLL: làm kín mặt vàng', crumb: 'Làm kín mặt vàng', short: '7 kiểu, chỉ dùng Sune và Sune ngược', group: 'cfop',
    board: { goal: 'Sau khi đã có dấu cộng vàng, bước tiếp theo là làm cho cả mặt trên vàng kín. Đếm số góc vàng ở mặt trên, rồi chọn trường hợp bên dưới.', picture: () => cube(GOALS.oll, 'Khối khi xong bài này'),
      groups: [{ name: '1 góc vàng', items: boardItems(1) }, { name: '2 góc vàng', items: boardItems(2) }, { name: 'Không có góc vàng', items: boardItems(0) }] },
    body: () => recall(['Viên góc có 3 ô màu.', 'Góc ở tầng trên có đúng 1 ô vàng. Ô đó nằm ở mặt trên, hoặc nằm ở một mặt bên.'], ['Cặp ở phía trước, bên phải', 'là góc và viên cạnh bạn đã lắp ở bài F2L. Cụm Sune mượn cặp này.'])
      + part('Cái mới: cụm Sune', p('Học từ cách cơ bản lên thì bạn đã dùng nó ở bước 5. Lần này nhìn xem nó làm gì với các góc.'),
        demo({ start: show(OLL[0].start, twoLayers), follow: [P.slot, P.home], view: [.65, .55], rows: [["R U R'", 'Cặp viền hồng lên tầng trên.'], ['U', 'Cặp đi theo tầng trên.'], ["R U2 R'", 'Đủ một vòng thì cặp về chỗ cũ. Ba góc đã được xoay cho ô vàng lên trên.']] }),
        p('Sune xoay 3 góc và chừa lại góc ở phía trước, bên trái. Góc đó có đi chỗ khác, nhưng ô vàng của nó vẫn ở mặt trên. Vì vậy lúc nào cũng phải hỏi: góc nào đang vàng, nó có nằm ở chỗ được chừa không?'))
      + part('Làm ngược lại thành cụm thứ hai', Kit.formula([b]),
        p('Đọc Sune từ cuối về đầu, nước nào cũng xoay ngược chiều, là ra cụm này. Nó xoay 3 góc theo chiều ngược lại và chừa góc ở phía sau, bên phải. Dân chơi gọi là Anti Sune.'), p('Cả 7 kiểu trong bài chỉ dùng hai cụm này.'))
      + part('Cái mới: hai đèn pha', aside(face(OLL[2].start, 'F'), p('Hai ô vàng nằm ở hai đầu hàng trên của cùng một mặt bên, trông như hai đèn trước của ô tô.'), p('Có những kiểu mà mặt trên giống hệt nhau. Có đèn pha hay không là cách phân biệt chúng.')))
      + done(p('Mặt trên vàng kín là xong. Mặt bên còn lệch màu là bình thường, hai bài sau mới xếp chỗ đó.'), figs(fig(goal('oll'), '', 'yes')),
        p('<strong>Đếm được đúng 3 góc vàng?</strong> Có một viên góc bị vặn lệch, phải vặn lại bằng tay.')),
    quiz: { ask: 'Hình này có thể bị xoay lệch. Bạn để nó thế nào, rồi làm gì?', items: OLL.map(c => ({ pic: n => face(apply(c.start, spins[n])), spin: 4, moves: c.moves, answer: c.text })) },
    practice: 'sune'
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
      + recall(['Hai đèn pha.', 'Ở OLL, đó là 2 ô vàng. Từ bài này, 2 ô cùng màu nào nằm ở hai đầu hàng trên của một mặt bên cũng gọi là đèn pha.'], ['Đúng chỗ khác với đúng màu.', 'Ô vàng đã đúng hết, giờ chỉ còn chuyện chỗ nằm.'])
      + part('Cách đọc hình trong bài', figs(fig(c3(tS, 'L'), 'Khối trên tay bạn, nhìn từ bên trái'), fig(sc(tS, 'L'), 'Cùng khối đó, nhìn từ trên')),
        p('Cầm khối thì chỉ thấy hai mặt bên một lúc. Hình nhìn từ trên cho thấy đủ bốn mặt: mỗi vạch là màu của một góc ở mặt bên đó.'), p('Trong hình, mặt trái có hai đèn pha màu cam. Ô vẽ xám thì bài này chưa cần tới.'))
      + part('Cái mới: hai nửa công thức',
        demo({ start: show(tS, topView), rows: [[HALF_A, 'Nửa thứ nhất: đổi chỗ vài viên, nhưng làm hỏng mặt vàng.'], [HALF_B, 'Nửa thứ hai: đưa mặt vàng về kín. Hai góc bên phải đã đổi chỗ cho nhau.']] }),
        p('<strong>Vì sao dài vậy?</strong> Mỗi nửa đều vừa đổi chỗ vừa xoay lệch ô vàng. Phải ghép cả hai thì phần xoay lệch mới triệt tiêu, chỉ còn phần đổi chỗ.'),
        p('Làm nửa thứ nhất rồi nửa thứ hai là T-perm. Đổi thứ tự hai nửa là Y-perm. Vậy thuộc hai nửa là có cả hai công thức.'),
        p('Khi làm T-perm, F′ cuối nửa đầu và F đầu nửa sau triệt tiêu nhau, R và R nhập thành R2. Nên người ta viết gọn như trong thẻ bên dưới.'))
      + find('<h2>Mấy mặt bên có hai đèn pha?</h2>', p('Xoay cả khối xem đủ bốn mặt bên. Chỉ nhìn 2 ô ở hai đầu hàng trên.'),
        card({ id: 'mot-den-pha', title: '1 mặt có hai đèn pha: T-perm', hold: 'Cầm cho mặt đó ở bên trái (L). Làm 1 lần. Hình nhìn từ bên trái.', pic: tap({ start: LAST.cornerSides(tS), moves: T, ...look('L') }), extra: sides(sc(tS, 'L'), 'Nhìn từ trên: chỉ mặt trái có hai ô cùng màu.'), moves: [["R U R' U'", 'a'], "R' F R2", ["U' R' U' R U R' F'", 'b']], why: 'T-perm đổi chỗ hai góc bên phải. Hai góc bên trái đã đúng với nhau nên phải để ở chỗ không bị đụng tới.' }),
        card({ id: 'khong-den-pha', title: 'Không mặt nào có đèn pha: Y-perm', hold: 'Cầm sao cũng được, miễn mặt vàng ở trên. Làm 1 lần.', pic: tap({ start: LAST.cornerSides(yS), moves: Y, view: HIGH }), extra: sides(sc(yS), 'Nhìn từ trên: mặt nào cũng là hai ô khác màu.'), moves: [[HALF_B, 'b'], [HALF_A, 'a']], why: 'Y-perm đổi chỗ hai góc nằm chéo nhau.', more: 'Chưa thuộc Y-perm thì làm T-perm một lần, sẽ hiện ra một mặt có đèn pha, đưa nó sang trái rồi làm T-perm lần nữa.' }),
        card({ id: 'bon-den-pha', title: 'Cả 4 mặt đều có đèn pha', hold: 'Các góc đã đúng với nhau. Xoay tầng trên (U) cho khớp ô tâm, qua bài sau.', pic: c3(cornersDone), extra: sides(sc(cornersDone), 'Nhìn từ trên: mặt nào cũng là hai ô cùng màu.') }))
      + done(p('Xoay tầng trên (U) tới khi ở cả bốn mặt bên, 2 ô ở hai đầu hàng trên cùng màu với ô tâm. Ô ở giữa hàng trên còn sai là bình thường.'), figs(fig(goal('pll-goc'), '', 'yes'))),
    quiz: { ask: 'Hình này có thể bị xoay lệch. Bạn cầm sao, rồi làm gì?', items: [
      { pic: n => c3(apply(tS, spins[n])) + sc(apply(tS, spins[n])), spin: 4, moves: T, answer: 'Có 1 mặt có đèn pha. Để mặt đó ở bên trái, làm T-perm.' },
      { pic: n => c3(apply(yS, spins[n])) + sc(apply(yS, spins[n])), spin: 4, moves: Y, answer: 'Không mặt nào có đèn pha. Cầm sao cũng được, làm Y-perm.' },
      { pic: n => c3(apply(S, spins[n])) + sc(apply(S, spins[n])), spin: 4, answer: 'Mặt nào cũng có đèn pha. Xoay tầng trên cho khớp ô tâm là xong.' }] },
    practice: 'pll-adjacent'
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
      + recall(['Khớp màu', 'nghĩa là ô ở giữa hàng trên cùng màu với ô tâm ngay dưới nó.'], ['Trước khi nhìn,', 'xoay tầng trên (U) cho các góc khớp ô tâm ở cả bốn mặt.'])
      + part('Cách đọc hình trong bài', figs(fig(e3(uaS, 'phai'), 'Khối trên tay bạn'), fig(sd(uaS, [P.topFront]), 'Cùng khối đó, nhìn từ trên')),
        p('Ô ở phía trước màu đỏ, giống ô tâm của mặt phải. Vậy viên đó phải sang mặt phải.'), p('Hình nhìn từ trên cho thấy đủ bốn mặt: vạch ngắn là viên cạnh, vạch dài là ô tâm. Mặt sau có hai vạch cùng màu, tức là đã khớp.'))
      + part('Cái mới: ba viên cạnh đổi chỗ vòng tròn',
        demo({ start: uaS, follow: [P.topFront], rows: [["R U' R U R U", 'Nửa đầu xáo tầng trên và cột phải. Nhìn rối là bình thường.'], ["R U' R' U' R2", 'Nửa sau đưa hai tầng dưới về như cũ. Viên viền hồng đã sang mặt phải (R), khớp màu.']] }),
        p('Công thức này tên là U-perm. Viên cạnh ở phía sau nằm yên, ba viên kia chạy một vòng: trái ra trước, trước sang phải, phải sang trái.'),
        p('<strong>Vì sao chỉ cần thuộc một công thức?</strong> Ba viên chạy vòng tròn thì làm 3 lần là về như cũ. Vậy làm 2 lần cũng bằng chạy một vòng theo chiều ngược lại.'))
      + find('<h2>Có mặt bên nào đã khớp hết chưa?</h2>',
        card({ id: 'u-phai', title: '1 mặt đã khớp, ô ở phía trước giống mặt phải', hold: 'Cầm cho mặt đã khớp ở phía sau (B). Ô giữa hàng trên của mặt trước (F) cùng màu với mặt phải (R). Làm 1 lần.', pic: tap({ start: uaS, moves: UPERM, ...goes.phai }), extra: sides(sd(uaS, [P.topFront]), 'Nhìn từ trên: mặt sau đã khớp.'), moves: [u] }),
        card({ id: 'u-trai', title: '1 mặt đã khớp, ô ở phía trước giống mặt trái', hold: 'Cầm cho mặt đã khớp ở phía sau (B). Ô giữa hàng trên của mặt trước (F) cùng màu với mặt trái (L). Làm 2 lần liền, giữ nguyên cách cầm. Hình nhìn từ bên trái.', pic: tap({ start: ubS, moves: UPERM + ' ' + UPERM, ...goes.trai }), extra: sides(sd(ubS, [P.topFront]), 'Nhìn từ trên: mặt sau đã khớp.'), moves: [u, u], why: 'Làm 2 lần bằng cho ba viên chạy một vòng theo chiều ngược lại.', more: 'Muốn nhanh thì học thêm chiều ngược: ' + nice(UBACK) + '. Đó là U-perm đọc từ cuối về đầu, nước nào cũng xoay ngược lại.' }),
        card({ id: 'doi-dien-nhau', title: 'Chưa mặt nào khớp, ô ở phía trước giống mặt sau', hold: 'Cầm sao cũng được.', pic: tap({ start: hS, moves: `${UPERM} U ${UPERM} U'`, ...goes.sau }), extra: sides(sd(hS, [P.topFront]), 'Nhìn từ trên: chưa mặt nào khớp.'), moves: [u, 'U', u, "U'"], why: 'Bốn viên đổi chỗ qua lại từng đôi. Làm một lần, xoay U cho lệch đi một mặt, làm lần nữa rồi xoay U′ trả các góc về.' }),
        card({ id: 'canh-ben-nhau', title: 'Chưa mặt nào khớp, ô ở phía trước giống mặt phải', hold: 'Thấy nó giống mặt trái (L) thì xoay cả khối cho mặt trái ra phía trước, nó sẽ giống mặt phải (R).', pic: tap({ start: zS, moves: `${UPERM} U' ${UPERM} U`, ...goes.phai }), extra: sides(sd(zS, [P.topFront]), 'Nhìn từ trên: chưa mặt nào khớp.'), moves: [u, "U'", u, 'U'], why: 'Giống kiểu trên, chỉ khác chiều xoay tầng trên ở giữa hai lần.' }))
      + done(p('Cả 6 mặt đều một màu. Bạn vừa giải xong bằng CFOP.'), figs(fig(goal('pll-canh'), '', 'yes')), p('Vẫn còn ô sai? Xoay tầng trên (U) cho các góc khớp ô tâm rồi nhìn lại từ đầu.')),
    quiz: { ask: 'Bạn cầm sao, rồi làm gì?', items: [
      { pic: () => e3(uaS, 'phai') + sd(uaS, [P.topFront]), moves: [u], answer: 'Mặt đã khớp ở phía sau, ô phía trước giống mặt phải. Làm U-perm 1 lần.' },
      { pic: () => e3(ubS, 'trai') + sd(ubS, [P.topFront]), moves: [u, u], answer: 'Mặt đã khớp ở phía sau, ô phía trước giống mặt trái. Làm U-perm 2 lần liền.' },
      { pic: () => e3(hS, 'sau') + sd(hS, [P.topFront]), moves: [u, 'U', u, "U'"], answer: 'Chưa mặt nào khớp, ô phía trước giống mặt sau.' },
      { pic: () => e3(zS, 'phai') + sd(zS, [P.topFront]), moves: [u, "U'", u, 'U'], answer: 'Chưa mặt nào khớp, ô phía trước giống mặt phải.' }] },
    practice: 'pll-ua'
  };

  globalThis.F2L_CASES = F2L_CASES;
  globalThis.OLL_CASES = OLL;
  globalThis.CFOP_LESSONS = [f2l, congVang, oll, pllGoc, pllCanh];
})();
