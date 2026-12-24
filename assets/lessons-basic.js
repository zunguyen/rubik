/* "Làm quen" and the seven steps, in the words the learner reads.
   Order inside a lesson: where you are → what you already know → what is new and why it works → which case is yours → is it done?
   How each step splits its cases follows J Perm (jperm.net/3x3), cube.academy and Ruwix; the reasons are checked in tests/lessons.cjs. */
(() => {
  const { P, is, at, show, run, cube, tap, demo, p, note, fig, figs, part, recall, aside, card, strip, find, done, start, words, sides, LAST, HIGH } = Kit;
  const S = solved(), BELOW = [.65, -.5], LEFT = [-.65, .48], SEXY = "R U R' U'";
  const times = (moves, n) => Array(n).fill(moves).join(' ');
  const top = (state, focus, rings, o) => topDiagram(state, focus, rings, o);

  /* ---- what the cube looks like when a step is finished (map and next-lesson links) ---- */
  const GOALS = {
    'lam-quen': { state: show(S, is.centre) },
    'dau-cong-trang': { state: show(S, k => is.centre(k) || is.edge(k) && k.p[1] === -1), view: BELOW },
    'tang-1': { state: show(S, k => is.centre(k) || k.p[1] === -1) },
    'tang-2': { state: show(S, k => is.centre(k) || k.p[1] < 1) },
    'dau-cong-vang': { state: show(S, k => k.p[1] < 1 || k.n[1] === 1 && !is.corner(k)) },
    'khop-canh': { state: show(S, k => k.p[1] < 1 || !is.corner(k)) },
    'dua-goc': { state: start('finish', 'finish') },
    'xoay-goc': { state: S }
  };
  const goal = id => cube(GOALS[id], 'Khối khi xong bước này');

  /* ---- Làm quen ---- */
  // The parts of the page. The home page lists them, so each one has its own address and picture.
  const INTRO = [
    ['o-tam', 'Ô tâm không bao giờ đổi chỗ'],
    ['loai-vien', 'Viên cạnh có 2 màu, viên góc có 3 màu'],
    ['tung-tang', 'Giải từng tầng, từ dưới lên'],
    ['chu-cai', 'Mỗi chữ cái là một nước xoay'],
    ['cum-bon-nuoc', 'Cụm bốn nước hay gặp nhất'],
    ['vi-sao', 'Vì sao công thức không phá phần đã xong?'],
    ['xoay-ca-khoi', 'Xoay tầng trên khác với xoay cả khối']
  ];
  const lamQuen = {
    id: 'lam-quen', name: 'Làm quen với khối', short: 'Ba loại viên, cách đọc công thức',
    parts: () => [
      { state: show(S, is.centre) }, { state: show(S, at(P.topFront, P.corner)), ring: [P.topFront, P.corner] }, GOALS['tang-1'],
      { state: S, labels: { U: 'U', F: 'F', R: 'R' } }, { state: run(S, SEXY) }, { state: run(S, 'R U') }, { state: run(S, 'y') }
    ].map((picture, i) => ({ id: INTRO[i][0], name: INTRO[i][1], picture: cube(picture, '') })),
    body: () => p('Đọc xong trang này là bạn hiểu được mọi hình và mọi công thức ở các bài sau. Có khối trên tay thì vừa đọc vừa làm theo.')
      + part(INTRO[0], aside(cube({ state: show(S, is.centre) }),
        p('Xoay kiểu gì thì ô chính giữa mỗi mặt vẫn nằm yên. Nó tên là <strong>ô tâm</strong>.'),
        p('Ô tâm màu gì thì lúc giải xong, cả mặt đó là màu đó. Màu vàng luôn nằm đối diện màu trắng.')))
      + part(INTRO[1], figs(
        fig(cube({ state: show(S, at(P.topFront)), ring: [P.topFront] }), 'Viên cạnh'),
        fig(cube({ state: show(S, at(P.corner)), ring: [P.corner] }), 'Viên góc')),
        p('Mỗi viên chỉ có đúng một chỗ của nó. Viên góc vàng, xanh lá, đỏ phải nằm giữa ba mặt có ô tâm vàng, xanh lá, đỏ.'))
      + part(INTRO[2], figs(
        fig(goal('tang-1'), 'Tầng 1'), fig(goal('tang-2'), 'Tầng 2'), fig(goal('xoay-goc'), 'Tầng 3')),
        p('Tầng 1 tự xếp cũng được. Từ tầng 2 trở lên, xoay tay nào cũng đụng vào phần đã xong. Vì vậy mới cần công thức: xoay một vòng mà phần đã xong vẫn về chỗ cũ.'))
      + part(INTRO[3],
        p('Cầm khối trước mặt. R là mặt phải, L là mặt trái, U là tầng trên, D là tầng dưới, F là mặt trước, B là mặt sau. Bấm từng chữ để xem.'),
        '<div data-pad></div>',
        '<ul class="read"><li><b>R</b>Chỉ có chữ: xoay mặt đó theo chiều kim đồng hồ, tính khi bạn nhìn thẳng vào nó.</li><li><b>R′</b>Có dấu phẩy: xoay ngược lại.</li><li><b>R2</b>Có số 2: xoay 2 lần.</li></ul>',
        p('Ở các bài cơ bản, công thức mới nào cũng có lời đọc đi kèm, như “phải lên, trên qua trái”. Quên chữ thì đọc lời.'))
      + part(INTRO[4],
        demo({ start: S, rows: [['R', 'Đẩy cột phải lên.'], ['U', 'Gạt tầng trên (U) qua trái.'], ["R'", 'Kéo cột phải xuống.'], ["U'", 'Gạt tầng trên về lại.']] }),
        p('Bạn sẽ gặp lại nó ở bước 2 và bước 4. Dân chơi Rubik gọi nó là Sexy Move. Thử trên khối của bạn: làm liền 6 lần, khối trở về y như lúc đầu.'))
      + part(INTRO[5],
        p('Thử hai kiểu này. Cả hai đều xoay R và U, rồi trả lại.'),
        demo({ start: S, rows: [["R U", 'Làm hai việc: đẩy cột phải lên, gạt tầng trên.'], ["U' R'", 'Trả đúng thứ tự: việc nào làm sau thì trả trước. Khối y như cũ.']] }),
        demo({ start: S, follow: [], rows: [["R U", 'Cũng làm hai việc đó.'], ["R' U'", 'Lần này trả lệch thứ tự. Khối không về như cũ, nhưng chỉ 7 viên bị đổi, 13 viên kia nằm yên.']] }),
        p('Công thức nào cũng dựa trên ý này: xoay ra, làm một việc, rồi trả lại. Phần đã xong quay về chỗ, chỉ vài viên bạn cần là đổi.'))
      + part(INTRO[6], figs(
        fig(tap({ start: S, moves: 'U' }), 'Xoay tầng trên (U): 9 viên trên cùng chạy, bên dưới đứng yên.'),
        fig(tap({ start: S, moves: 'y' }), 'Xoay cả khối: chỉ đổi cách cầm, không viên nào đổi chỗ.')),
        p('Trong bài, “phía trước” là phía gần bạn, “phía sau” là phía xa bạn. “Mặt bên” là bốn mặt xung quanh.')),
    quiz: { ask: 'Chữ này xoay thế nào?', items: [['R', 'Đẩy cột phải lên.'], ["R'", 'Kéo cột phải xuống.'], ['U', 'Gạt tầng trên qua trái.'], ["U'", 'Gạt tầng trên qua phải.'], ['L', 'Kéo cột trái xuống.'], ["L'", 'Đẩy cột trái lên.'], ['F', 'Xoay mặt trước theo chiều kim đồng hồ.'], ["F'", 'Xoay mặt trước ngược chiều kim đồng hồ.'], ['F2', 'Xoay mặt trước 2 lần.'], ['D', 'Gạt tầng dưới qua phải.']].map(([m, a]) => ({ big: Kit.nice(m), answer: a, turn: m })) }
  };

  /* ---- 1. Dấu cộng trắng ---- */
  const daisy = apply(S, 'F2 R2 B2 L2');
  const petals = s => show(s, k => is.centre(k) || is.edge(k) && k.p[1] === 1);
  const only = (s, ...places) => show(s, k => is.centre(k) || at(...places)(k));
  const FIND_EDGE = [
    { id: 'giua-truoc', title: 'Ở tầng giữa, ô trắng ở mặt trước (F)', s: apply(S, 'R'), at: P.slot, m: 'R', why: 'Viên này nằm trong cột phải, nên đẩy cột phải là nó đi lên theo.' },
    { id: 'giua-phai', title: 'Ở tầng giữa, ô trắng ở mặt phải (R)', s: apply(S, "F'"), at: P.slot, m: "F'", why: 'Lần này phải dùng mặt trước. Đẩy cột phải thì ô trắng lên tới nơi lại nằm ở mặt bên.' },
    { id: 'day', title: 'Ở dưới đáy', s: S, at: P.bottomFront, m: 'F2', hold: 'Để viên đó ở phía trước. Hình bắt đầu nhìn từ dưới lên cho bạn thấy ô trắng.', view: BELOW, endView: [.65, .48], why: 'Xoay nửa vòng thì viên đi thẳng từ đáy lên đỉnh, ô trắng cũng từ mặt dưới lên mặt trên.' },
    { id: 'tren-truoc', title: 'Ở tầng trên, ô trắng ở mặt trước (F)', s: apply(S, "R F'"), at: P.topFront, m: 'F R', why: 'F đưa nó xuống tầng giữa, thành trường hợp đầu tiên. Rồi R đưa nó lên.' },
    { id: 'duoi-truoc', title: 'Ở tầng dưới, ô trắng ở mặt trước (F)', s: apply(S, 'R F'), at: P.bottomFront, m: "F' R", why: 'F′ đưa nó lên tầng giữa, cũng thành trường hợp đầu tiên.' }
  ];
  const busy = apply(S, 'R B2 U');
  const dauCongTrang = {
    id: 'dau-cong-trang', step: 1, name: 'Dấu cộng trắng', short: 'Làm bông hoa trước, rồi thành dấu cộng',
    body: () => p('Bước này đưa 4 viên cạnh trắng về nằm quanh ô tâm trắng, thành hình dấu cộng.')
      + recall(['Viên cạnh có 2 màu.', 'Bốn viên cần tìm là trắng với xanh lá, trắng với đỏ, trắng với xanh dương, trắng với cam.'], ['Ô tâm màu gì thì mặt đó là màu đó.', 'Dấu cộng phải khớp với cả ô tâm ở bốn mặt bên.'])
      + part('Đi đường vòng cho dễ: làm bông hoa trước',
        p('Làm thẳng dấu cộng ở mặt dưới thì khó nhìn. Mình gom 4 ô trắng quanh ô tâm vàng ở trên trước, giống một bông hoa. Xong bông hoa mới đưa từng cánh xuống.'),
        figs(fig(cube({ state: petals(daisy) }), 'Làm trước: bông hoa quanh ô tâm vàng'), fig(goal('dau-cong-trang'), 'Làm sau: dấu cộng trắng, nhìn từ dưới lên')))
      + find('<h2>Viên cạnh trắng đang nằm ở đâu?</h2>', p('Cầm ô tâm vàng ở trên. Tìm một viên cạnh có màu trắng, xoay cả khối cho nó giống một hình dưới đây rồi làm theo. Bấm hình để xem nó xoay.'), p('Trước khi xoay mặt nào, nhìn ô trên đỉnh mặt đó. Đã là cánh hoa thì <a href="#dau-cong-trang/vuong-canh-hoa">né nó ra trước</a>.'),
        FIND_EDGE.map(c => card({ id: c.id, title: c.title, hold: c.hold, moves: c.m, spoken: true, why: c.why, pic: tap({ start: only(c.s, c.at), moves: c.m, follow: [c.at], view: c.view, endView: c.endView }) })).join(''),
        card({ id: 'vuong-canh-hoa', title: 'Trên đỉnh mặt sắp xoay đã có cánh hoa', hold: 'Xoay tầng trên (U) cho cánh hoa đó né đi, rồi mới xoay mặt đó.', moves: 'U R', spoken: true, why: 'Xoay một mặt là mọi viên trên mặt đó chạy theo. Cánh hoa nằm trên đỉnh sẽ rời khỏi bông hoa.', pic: tap({ start: only(busy, P.topRight, P.slot), moves: 'U R', follow: [P.topRight] }) }))
      + part('Đủ 4 cánh thì đưa từng cánh xuống',
        p('Mỗi cánh hoa còn một màu nữa ở mặt bên. Xoay tầng trên (U) tới khi màu đó nằm ngay trên ô tâm cùng màu.'),
        figs(fig(cube({ state: petals(apply(daisy, "U'")), same: [[P.topRight, P.right], [P.right, P.right]] }), 'Xanh lá nằm trên ô tâm đỏ. Xoay tiếp.', 'no'), fig(cube({ state: petals(daisy), same: [[P.topFront, P.front], [P.front, P.front]] }), 'Xanh lá nằm trên ô tâm xanh lá. Được rồi.', 'yes')),
        demo({ start: petals(apply(daisy, "U'")), follow: [P.topRight], endView: BELOW, rows: [['U', 'Gạt tầng trên cho xanh lá tới đúng mặt xanh lá.'], ['F2', 'Xoay mặt trước (F) 2 lần. Cánh hoa xuống đáy, nằm cạnh ô tâm trắng.']] }),
        p('<strong>Vì sao phải khớp màu trước?</strong> Lúc đi xuống, viên cạnh không rời mặt bên của nó. Ở trên khớp thì xuống dưới vẫn khớp.'),
        p('Làm vậy với cả 4 cánh, lần nào cũng khớp màu trước.'))
      + done(p('Nghiêng khối lên nhìn mặt dưới: có dấu cộng trắng. Nhìn bốn mặt bên: ô giữa hàng dưới cùng màu với ô tâm.'),
        figs(fig(goal('dau-cong-trang'), 'Đúng rồi.', 'yes'), fig(cube({ state: show(apply(S, 'D'), k => is.centre(k) || is.edge(k) && k.p[1] === -1), view: BELOW, same: [[P.bottomFront, P.front], [P.front, P.front]] }), 'Có dấu cộng nhưng mặt bên lệch màu.', 'no')),
        p('Mặt nào lệch thì xoay mặt đó 2 lần cho cánh hoa lên lại, khớp màu rồi đưa xuống lần nữa.')),
    quiz: { ask: 'Viên viền hồng đưa lên thành cánh hoa bằng nước nào?', items: FIND_EDGE.map(c => ({ pic: () => cube({ state: only(c.s, c.at), ring: [c.at], view: c.view }), moves: c.m, answer: words(c.m) })) },
    practice: 'daisy'
  };

  /* ---- 2. Tầng 1 ---- */
  const cornerView = (s, ...places) => show(s, k => is.centre(k) || is.edge(k) && k.p[1] === -1 || at(...places)(k));
  const c1 = start('white-corners', 'corner-1'), c3 = start('white-corners', 'corner-3'), c5 = start('white-corners', 'corner-5'), stuckCorner = apply(whiteCornerGoal, times(SEXY, 2));
  const CORNERS = [
    { id: 'trang-ben-phai', title: 'Ô trắng ở mặt phải (R)', s: c1, n: 1 }, { id: 'trang-tren-dinh', title: 'Ô trắng ở mặt trên (U)', s: c3, n: 3 }, { id: 'trang-phia-truoc', title: 'Ô trắng ở mặt trước (F)', s: c5, n: 5 }
  ];
  const tang1 = {
    id: 'tang-1', step: 2, name: 'Tầng 1', short: 'Lắp 4 viên góc trắng',
    body: () => p('Bước này lắp 4 viên góc trắng vào cạnh dấu cộng. Xong là tầng 1 hoàn chỉnh. Từ giờ cầm mặt trắng ở dưới.')
      + figs(fig(cube({ state: cornerView(S) }), 'Đang có dấu cộng trắng ở dưới'), fig(cube({ state: show(S, k => is.centre(k) || k.p[1] === -1), ring: [P.home] }), 'Lắp thêm 4 góc như viên viền hồng'))
      + recall(['Viên góc có 3 màu.', 'Chỗ của nó nằm giữa ba mặt có đúng ba màu đó.'], ['Cụm R U R′ U′:', 'phải lên, trên qua trái, phải xuống, trên qua phải.'])
      + part('Đưa góc tới ngay trên chỗ của nó',
        p('Tìm ở tầng trên (U) một viên góc có màu trắng. Góc trong hình còn xanh lá và đỏ, vậy chỗ của nó nằm giữa mặt xanh lá và mặt đỏ. Xoay cả khối cho hai mặt đó ở phía trước và bên phải.'),
        demo({ start: cornerView(apply(c1, "U'"), P.cornerBack), follow: [P.cornerBack], rows: [['U', 'Gạt tầng trên cho góc tới phía trước, bên phải. Chỗ của nó ở ngay bên dưới.']] }))
      + part('Lặp một cụm tới khi góc vào chỗ',
        demo({ start: cornerView(c3, P.corner), follow: [P.corner], rows: [[SEXY, 'Lần 1: góc xuống dưới, nhưng còn sai màu.'], [SEXY, 'Lần 2: góc lên lại, đã xoay đi một chút.'], [SEXY, 'Lần 3: góc xuống dưới, đúng màu. Xong góc này.']] }),
        p('<strong>Vì sao lặp hoài mà được?</strong> Mỗi lần làm cụm này, viên góc chạy giữa tầng trên và tầng dưới, vừa chạy vừa xoay. Sau 1, 3 hoặc 5 lần nó nằm ở dưới, và một trong ba lần đó là đúng màu. Các viên khác của tầng 1 thì lần nào cũng nằm yên.'),
        p('Nhớ làm hết 4 nước rồi mới dừng lại nhìn.'))
      + find('<h2>Góc trắng của bạn đang ở đâu?</h2>', p('Góc nằm ở tầng trên (U), phía trước, bên phải thì xem ô trắng ở mặt nào. Quên đếm cũng không sao, cứ lặp tới khi vào.'),
        CORNERS.map(c => card({ id: c.id, title: c.title, hold: `Làm ${c.n} lần.`, moves: [[SEXY, 'a']], pic: tap({ start: cornerView(c.s, P.corner), moves: times(SEXY, c.n), follow: [P.corner] }) })).join(''),
        card({ id: 'goc-ket', title: 'Tầng trên hết góc trắng mà tầng 1 chưa xong', hold: 'Có góc trắng đang kẹt ở tầng dưới (D), sai chỗ hoặc sai màu. Để nó ở phía trước, bên phải, làm cụm này 1 lần.', moves: [[SEXY, 'a']], why: 'Cụm này đưa góc ở dưới lên trên. Góc lên rồi thì bạn lắp lại như bình thường.', pic: tap({ start: cornerView(stuckCorner, P.home), moves: SEXY, follow: [P.home] }) }))
      + done(p('Mặt dưới trắng kín. Ở bốn mặt bên, nguyên hàng dưới cùng màu với ô tâm.'), figs(fig(goal('tang-1'), 'Nhìn từ trên', 'yes'), fig(cube({ ...GOALS['tang-1'], view: BELOW }), 'Nhìn từ dưới lên', 'yes'))),
    quiz: { ask: 'Góc này cần làm R U R′ U′ mấy lần?', items: CORNERS.map(c => ({ pic: () => cube({ state: cornerView(c.s, P.corner), ring: [P.corner] }), answer: `${c.n} lần. ${c.title}.` })) },
    practice: 'corner-3'
  };

  /* ---- 3. Tầng 2 ---- */
  const low = (s, ...places) => show(s, k => is.centre(k) || k.p[1] === -1 || at(...places)(k));
  const mr = start('middle', 'right'), ml = start('middle', 'left'), off = apply(mr, "U'"), stuckEdge = apply(start('middle', 'eject'), 'U2');
  const tang2 = {
    id: 'tang-2', step: 3, name: 'Tầng 2', short: 'Lắp 4 viên cạnh không có vàng',
    body: () => p('Tầng 2 chỉ thiếu 4 viên cạnh nằm giữa các mặt bên. Tầng 2 không có màu vàng, nên bốn viên đó cũng không có vàng.')
      + figs(fig(cube({ state: low(S) }), 'Đang có tầng 1'), fig(cube({ state: show(S, k => is.centre(k) || k.p[1] < 1), ring: [P.slot] }), 'Lắp thêm 4 viên cạnh như viên viền hồng'))
      + recall(['Khớp màu trước.', 'Như lúc đưa cánh hoa xuống, xoay tới khi ô ở mặt bên nằm ngay trên ô tâm cùng màu.'], ['Xoay ra rồi trả lại.', 'Phần đã xong bị kéo ra một lát rồi về chỗ cũ.'])
      + part('Tìm viên và khớp màu',
        p('Nhìn 4 viên cạnh ở tầng trên (U). Viên có màu vàng thuộc về tầng 3, bỏ qua. Lấy viên không có vàng.'),
        figs(fig(cube({ state: low(off, P.topFront), ring: [P.topFront] }), 'Có vàng, bỏ qua.', 'no'), fig(cube({ state: low(off, P.topRight), ring: [P.topRight] }), 'Không có vàng, lấy viên này.', 'yes')),
        demo({ start: low(off, P.topRight), follow: [P.topRight], rows: [['U', 'Gạt tầng trên tới khi màu ở mặt bên của nó nằm trên ô tâm cùng màu. Rồi cầm mặt đó ra phía trước.']] }))
      + part('Vì sao công thức này không phá tầng 1?',
        demo({ start: low(mr, P.topFront), follow: [P.topFront, P.home], rows: [["U R U' R'", 'Nửa đầu: kéo góc trắng ở phía trước, bên phải lên tầng trên. Nó dính vào viên cạnh thành một cặp.'], ["U' F' U F", 'Nửa sau: đưa cả cặp xuống. Góc trắng về lại chỗ cũ và kéo theo viên cạnh vào tầng 2.']] }))
      + find('<h2>Màu trên đỉnh của viên cạnh giống mặt nào?</h2>', p('Viên cạnh đang ở phía trước, đã khớp màu. Nhìn ô ở mặt trên (U) của nó.'),
        card({ id: 'giong-phai', title: 'Giống mặt phải (R)', hold: 'Đưa nó vào bên phải.', moves: [["U R U' R'", 'a'], ["U' F' U F", 'b']], spoken: true, pic: tap({ start: low(mr, P.topFront), moves: "U R U' R' U' F' U F", follow: [P.topFront] }) }),
        card({ id: 'giong-trai', title: 'Giống mặt trái (L)', hold: 'Đưa nó vào bên trái. Hình nhìn từ bên trái.', moves: [["U' L' U L", 'a'], ["U F U' F'", 'b']], spoken: true, why: 'Đây là công thức bên phải soi gương: đổi R thành L, nước nào cũng xoay ngược chiều.', pic: tap({ start: low(ml, P.topFront), moves: "U' L' U L U F U' F'", follow: [P.topFront], view: LEFT }) }),
        card({ id: 'canh-ket', title: 'Viên cạnh nào ở tầng trên cũng có vàng', hold: 'Viên cần tìm đang kẹt ở tầng 2, sai chỗ hoặc ngược màu. Để nó ở phía trước, bên phải, làm công thức bên phải 1 lần.', moves: [["U R U' R'", 'a'], ["U' F' U F", 'b']], why: 'Công thức đẩy một viên khác vào chỗ đó, nên viên bị kẹt phải đi lên tầng trên. Giờ bạn lắp nó lại.', pic: tap({ start: show(stuckEdge, k => is.centre(k) || k.p[1] === -1 || at(P.slot)(k)), moves: "U R U' R' U' F' U F", follow: [P.slot] }) }))
      + done(p('Ở bốn mặt bên, hai hàng dưới cùng màu với ô tâm. Được hai phần ba khối rồi.'), figs(fig(goal('tang-2'), '', 'yes'))),
    quiz: { ask: 'Viên viền hồng vào bên nào, bằng công thức nào?', items: [
      { pic: () => cube({ state: low(mr, P.topFront), same: [[P.topFront, P.up], [P.right, P.right]], ring: [] }), moves: "U R U' R' U' F' U F", answer: 'Trên đỉnh màu đỏ, giống mặt phải. Vào bên phải.' },
      { pic: () => cube({ state: low(ml, P.topFront), same: [[P.topFront, P.up], [P.left, P.left]], view: LEFT }), moves: "U' L' U L U F U' F'", answer: 'Trên đỉnh màu cam, giống mặt trái. Vào bên trái.' }] },
    practice: 'right'
  };

  /* ---- 4. Dấu cộng vàng ---- */
  const CROSS = "F R U R' U' F'", crossBlocks = ['F', [SEXY, 'a'], "F'"];
  const dot0 = start('yellow-cross', 'dot'), el0 = start('yellow-cross', 'L'), line0 = start('yellow-cross', 'line'), ye = s => cube({ state: LAST.cross(s), view: HIGH }, '');
  const afterDot = apply(dot0, CROSS), dotL = apply(afterDot, 'U2'), dotDone = apply(dotL, CROSS + ' ' + CROSS);
  // The same three cases open the OLL lesson, so both pages take them from here.
  const crossTap = (s, moves) => tap({ start: LAST.cross(s), moves, view: HIGH });
  const crossCards = ([line, el, dot]) => card({ id: line, title: 'Đường thẳng', hold: 'Để nó nằm ngang. Làm 1 lần.', moves: crossBlocks, spoken: true, pic: crossTap(line0, CROSS) })
    + card({ id: el, title: 'Chữ L', hold: 'Để nó nằm phía sau, bên trái. Làm 2 lần liền.', moves: crossBlocks, pic: crossTap(el0, CROSS + ' ' + CROSS), extra: strip([ye(el0), 'lần 1', ye(apply(el0, CROSS)), 'lần 2', ye(apply(el0, CROSS + ' ' + CROSS))]), why: 'Lần 1 đổi chữ L thành đường thẳng nằm ngang sẵn, nên làm tiếp luôn được.' })
    + card({ id: dot, title: 'Chỉ có chấm giữa', hold: 'Cầm sao cũng được. Làm 1 lần để ra chữ L, xoay nó về phía sau, bên trái, rồi làm 2 lần nữa.', moves: crossBlocks, pic: crossTap(dot0, `${CROSS} U2 ${CROSS} ${CROSS}`), extra: strip([ye(dot0), 'lần 1', ye(afterDot), 'U2', ye(dotL), '2 lần', ye(dotDone)]) });
  const spun = n => ['', 'U', 'U2', "U'"][n];
  const crossQuiz = [
    { pic: n => ye(apply(line0, spun(n))), spin: 4, moves: crossBlocks, answer: 'Đường thẳng: để nằm ngang, làm 1 lần.' },
    { pic: n => ye(apply(el0, spun(n))), spin: 4, moves: crossBlocks, answer: 'Chữ L: để phía sau, bên trái, làm 2 lần.' },
    { pic: () => ye(dot0), moves: crossBlocks, answer: 'Chấm giữa: làm 1 lần ra chữ L, xoay chữ L về phía sau, bên trái, rồi làm 2 lần nữa.' }
  ];
  const crossView = k => is.centre(k) || k.p[1] < 1 || is.edge(k) && k.c === 'Y';
  const dauCongVang = {
    id: 'dau-cong-vang', step: 4, name: 'Dấu cộng vàng', short: 'Một công thức, làm 1 tới 3 lần',
    body: () => p('Hai tầng dưới xong rồi. Bước này làm hiện dấu cộng vàng ở mặt trên. Cả bước chỉ có một công thức.')
      + figs(fig(goal('tang-2'), 'Đang có hai tầng dưới'), fig(goal('dau-cong-vang'), 'Cần có dấu cộng vàng'))
      + recall(['Cụm R U R′ U′:', 'phải lên, trên qua trái, phải xuống, trên qua phải.'], ['Xoay ra rồi trả lại.', 'F xoay mặt trước, F′ trả nó về.'])
      + part('Cái mới: mở mặt trước, làm, rồi đóng lại',
        demo({ start: show(line0, crossView), rows: [['F', 'Mở: xoay mặt trước (F) theo chiều kim đồng hồ.'], [SEXY, 'Làm cụm bốn nước quen thuộc.'], ["F'", 'Đóng: trả mặt trước về. Hai tầng dưới y như cũ.']] }),
        p('<strong>Vì sao phải có F ở đầu?</strong> Cụm R U R′ U′ luôn đụng vào hai viên ở phía trước, bên phải của hai tầng dưới. F đưa hai viên của tầng trên vào đúng hai chỗ đó. Nhờ vậy cụm chỉ xáo tầng trên, còn F′ trả hai tầng dưới về nguyên vẹn.'))
      + find('<h2>Mặt trên giống hình nào?</h2>', p('Chỉ nhìn 4 ô nằm sát ô tâm vàng. Các ô vẽ xám thì vàng hay không cũng kệ. Xoay tầng trên (U) cho giống hình, giữ nguyên cách cầm rồi làm công thức.'),
        crossCards(['duong-thang', 'chu-l', 'cham-giua']),
        card({ id: 'cong-san', title: 'Đã có dấu cộng', hold: 'May mắn, qua bước sau luôn.' }))
      + done(p('Mặt trên có dấu cộng vàng. Mấy ô ở góc và mặt bên còn lộn xộn là bình thường.'), figs(fig(goal('dau-cong-vang'), '', 'yes')),
        p('<strong>Đếm được 1 hoặc 3 ô vàng?</strong> Khối từng bị tháo ra và lắp sai một viên cạnh, xoay kiểu gì cũng không giải được. Tháo một viên cạnh ra, lắp ngược lại rồi làm tiếp.')),
    quiz: { ask: 'Đưa hình này về đâu, rồi làm mấy lần?', items: crossQuiz },
    practice: 'line'
  };

  /* ---- 5. Khớp cạnh vàng ---- */
  const SUNE = "R U R' U R U2 R'", near = start('yellow-edges', 'adjacent'), far = start('yellow-edges', 'opposite');
  const se = (s, rings = []) => top(s, 'side-edges', rings, { centres: true });
  const edgeView = k => is.centre(k) || k.p[1] < 1 || is.edge(k), edges3 = s => cube({ state: show(s, edgeView), view: HIGH }, '');
  const khopCanh = {
    id: 'khop-canh', step: 5, name: 'Khớp cạnh vàng', short: 'Cho bốn mặt bên khớp màu',
    body: () => p('Dấu cộng vàng có rồi, nhưng nhìn mặt bên thì màu còn lệch. Bước này làm cho dấu cộng khớp với cả bốn mặt bên.')
      + recall(['Khớp màu', 'nghĩa là ô ở mặt bên của viên cạnh cùng màu với ô tâm ngay dưới nó.'], ['Cặp ở phía trước, bên phải', 'là viên góc trắng và viên cạnh bạn đã lắp ở hai tầng dưới. Công thức sắp học mượn cặp này.'])
      + part('Cách đọc hình trong bài', figs(fig(edges3(near), 'Khối trên tay bạn'), fig(se(near), 'Cùng khối đó, nhìn từ trên')),
        p('Cầm khối thì chỉ thấy hai mặt bên một lúc. Hình nhìn từ trên cho thấy đủ bốn mặt: vạch ngắn là viên cạnh, vạch dài là ô tâm của mặt đó.'), p('Hai vạch cùng màu là mặt đó đã khớp. Trong hình, mặt phải và mặt sau đã khớp.'))
      + part('Cái mới: cụm Sune',
        demo({ start: show(near, edgeView), follow: [P.slot, P.home], rows: [["R U R'", 'Cặp viền hồng lên tầng trên, rồi được để lại đó.'], ['U', 'Gạt tầng trên, cặp đi theo.'], ["R U2 R'", 'Đi nốt cho đủ một vòng, rồi về đúng chỗ cũ.'], ['U', 'Nước cuối, xoay tầng trên cho khớp màu.']] }),
        p('<strong>Vì sao hai tầng dưới không hư?</strong> Cặp viền hồng chỉ đi nhờ. U, U rồi U2 cộng lại đúng một vòng, nên R′ thả nó xuống đúng chỗ cũ. Còn tầng trên thì đã bị đổi: hai viên cạnh ở phía trước và bên trái đổi chỗ cho nhau.'))
      + part('Xoay tầng trên tới khi có 2 mặt khớp',
        p('Gạt tầng trên (U) từng nước một. Sau mỗi nước, đi một vòng bốn mặt bên và đếm xem mấy mặt khớp. Lúc nào cũng tìm được chỗ có ít nhất 2 mặt khớp.'),
        figs(fig(cube({ state: show(near, edgeView), same: [[P.topFront, P.front], [P.front, P.front]] }), 'Hai ô khác màu, chưa khớp.', 'no'), fig(cube({ state: show(near, edgeView), same: [[P.topRight, P.right], [P.right, P.right]] }), 'Hai ô cùng màu, khớp rồi.', 'yes')))
      + find('<h2>Hai mặt khớp nằm thế nào?</h2>',
        card({ id: 'canh-nhau', title: 'Nằm cạnh nhau', hold: 'Cầm cho một mặt khớp ở phía sau (B), một mặt khớp ở bên phải (R). Làm 1 lần là xong.', moves: [[SUNE, 'a'], 'U'], spoken: true, pic: tap({ start: show(near, edgeView), moves: SUNE + ' U', view: HIGH }), extra: sides(se(near), 'Nhìn từ trên: mặt phải và mặt sau đã khớp.'), why: 'Sune đổi chỗ đúng hai viên ở phía trước và bên trái, tức là hai mặt chưa khớp.' }),
        card({ id: 'doi-dien', title: 'Nằm đối diện nhau', hold: 'Cầm cho hai mặt khớp ở phía trước (F) và phía sau (B). Làm 1 lần, rồi xoay tầng trên và đếm lại.', moves: [[SUNE, 'a'], 'U'], pic: tap({ start: show(far, edgeView), moves: SUNE + ' U', view: HIGH }), extra: sides(se(far), 'Nhìn từ trên: mặt trước và mặt sau đã khớp.'), why: 'Một lần chưa đủ, nhưng nó đổi thành kiểu nằm cạnh nhau. Làm tiếp như trên là xong.' }),
        card({ id: 'bon-mat', title: 'Cả bốn mặt cùng khớp', hold: 'Xong rồi, qua bước sau.' }))
      + done(p('Ở bốn mặt bên, ô giữa hàng trên cùng màu với ô tâm.'), figs(fig(goal('khop-canh'), '', 'yes'))),
    quiz: { ask: 'Cầm hai mặt khớp ở đâu, rồi làm gì?', items: [
      { pic: () => edges3(near) + se(near), moves: [[SUNE, 'a'], 'U'], answer: 'Nằm cạnh nhau: để ở phía sau và bên phải, làm 1 lần.' },
      { pic: () => edges3(far) + se(far), moves: [[SUNE, 'a'], 'U'], answer: 'Nằm đối diện: để ở phía trước và phía sau, làm 1 lần rồi đếm lại.' }] },
    practice: 'adjacent'
  };

  /* ---- 6. Đưa góc về chỗ ---- */
  const NIKLAS = "U R U' L' U R' U' L", niklas = [["U R U'", 'a'], ["L'", 'b'], ["U R' U'", 'a'], ['L', 'b']];
  const one = start('yellow-corners', 'one'), none = start('yellow-corners', 'none');
  const cornerOnly = (s, ...places) => show(s, k => is.centre(k) || k.p[1] < 1 || is.edge(k) || at(...places)(k));
  const duaGoc = {
    id: 'dua-goc', step: 6, name: 'Đưa góc về chỗ', short: 'Mỗi viên góc nằm đúng chỗ của nó',
    body: () => p('Chỉ còn 4 viên góc ở tầng trên. Bước này đưa mỗi góc về đúng chỗ. Ô vàng chưa nằm ở mặt trên cũng kệ, bước cuối mới xoay nó.')
      + recall(['Chỗ của một viên góc', 'nằm giữa ba mặt có đúng ba màu của nó.'], ['Trả lệch thứ tự', 'thì khối gần như về như cũ, chỉ vài viên bị đổi.'])
      + part('Đúng chỗ khác với đúng màu',
        p('So ba màu của viên góc với ba ô tâm quanh nó. Đủ ba màu là đúng chỗ, dù màu nào đang nằm ở mặt nào.'),
        figs(fig(cube({ state: cornerOnly(one, P.corner), ring: [P.corner] }), 'Góc có vàng, xanh lá, đỏ. Ba ô tâm quanh nó cũng vậy. Đúng chỗ.', 'yes'), fig(cube({ state: cornerOnly(none, P.corner), ring: [P.corner] }), 'Góc có xanh dương, mà không ô tâm nào ở đây màu xanh dương. Sai chỗ.', 'no')),
        p('Muốn xem góc khác thì xoay cả khối, đừng xoay riêng tầng trên.'))
      + part('Cái mới: công thức đổi chỗ 3 góc',
        demo({ start: one, follow: [P.corner], rows: [["U R U'", 'Việc thứ nhất, gồm 3 nước.'], ["L'", 'Việc thứ hai, chỉ 1 nước.'], ["U R' U'", 'Trả việc thứ nhất. Chỉ khác ở giữa: R đổi thành R′.'], ['L', 'Trả việc thứ hai. Góc viền hồng về đúng chỗ cũ.']] }),
        p('<strong>Vì sao chỉ có 3 góc bị đổi?</strong> Trả đúng thứ tự thì phải trả việc thứ hai trước. Ở đây trả việc thứ nhất trước, nên khối không về y như cũ. Mọi viên đều về chỗ, trừ 3 góc nằm đúng chỗ hai việc đó chạm nhau.'))
      + find('<h2>Có mấy góc đúng chỗ?</h2>', p('Chỉ có thể là 0, 1 hoặc 4 góc. Đếm ra số khác thì so lại từng góc.'),
        card({ id: 'mot-goc', title: 'Có 1 góc đúng chỗ', hold: 'Cầm cho góc đó ở phía trước, bên phải. Làm 1 lần rồi xem lại, chưa đúng hết thì làm thêm 1 lần, vẫn cầm như cũ.', moves: niklas, spoken: true, why: 'Góc ở phía trước, bên phải đứng yên. Ba góc kia đổi chỗ vòng tròn, nên một hoặc hai lần là về đúng.', pic: tap({ start: one, moves: NIKLAS, follow: [P.corner] }) }),
        card({ id: 'khong-goc', title: 'Không có góc nào đúng chỗ', hold: 'Cầm sao cũng được, miễn vàng ở trên. Làm 1 lần là sẽ có 1 góc đúng, rồi làm như trên.', moves: niklas, pic: tap({ start: none, moves: NIKLAS }) }),
        card({ id: 'bon-goc', title: 'Cả 4 góc đúng chỗ', hold: 'Xong rồi, qua bước cuối.' }))
      + done(p('Góc nào cũng có đủ ba màu của ba mặt quanh nó. Còn ô vàng nằm ở mặt bên là bình thường.'), figs(fig(goal('dua-goc'), '', 'yes'))),
    quiz: { ask: 'Góc viền hồng đúng chỗ hay sai chỗ?', items: [
      { pic: () => cube({ state: cornerOnly(one, P.corner), ring: [P.corner] }), answer: 'Đúng chỗ. Góc có vàng, xanh lá, đỏ, giống ba ô tâm quanh nó.' },
      { pic: () => cube({ state: cornerOnly(none, P.corner), ring: [P.corner] }), answer: 'Sai chỗ. Góc có xanh dương, ba ô tâm quanh nó thì không.' }] },
    practice: 'one'
  };

  /* ---- 7. Xoay góc vàng ---- */
  const TWIST = "R' D' R D", fin = start('finish', 'finish'), finNext = run(fin, times(TWIST, 2) + ' U');
  const topCorner = s => show(s, k => is.centre(k) || k.p[1] === 1 && is.corner(k));
  const xoayGoc = {
    id: 'xoay-goc', step: 7, name: 'Xoay góc vàng', short: 'Lặp bốn nước R′ D′ R D',
    body: () => p('Bước cuối cùng. Các góc đã đúng chỗ, chỉ còn xoay cho ô vàng lên mặt trên. Đọc hết trang này một lần rồi hãy làm.')
      + recall(['Cụm R U R′ U′', 'xoay ra rồi trả lệch thứ tự, nên chỉ vài viên bị đổi.'], ['Lặp một cụm nhiều lần', 'thì viên góc vừa chạy lên xuống vừa xoay, như ở bước 2.'])
      + part('Cái mới: cụm R′ D′ R D',
        demo({ start: topCorner(fin), follow: [P.corner], rows: [["R'", 'Kéo cột phải xuống.'], ["D'", 'Gạt tầng dưới (D) qua trái.'], ['R', 'Đẩy cột phải lên.'], ['D', 'Gạt tầng dưới qua phải. Góc đang ở tầng dưới, làm thêm lần nữa nó mới lên lại.']] }),
        p('Nó giống cụm bốn nước cũ, chỉ khác là xoay tầng dưới (D) thay cho tầng trên (U).'),
        p('<strong>Vì sao dùng tầng dưới?</strong> Tầng trên gần xong rồi, phải giữ. Cụm này chỉ lấy đúng một viên góc của tầng trên xuống, xoay nó, rồi đưa lên lại. Các viên khác ở tầng trên nằm yên.'))
      + part('Hai điều phải giữ', '<ul class="rules"><li>Lần nào cũng làm đủ 4 nước rồi mới dừng.</li><li>Từ đầu tới cuối giữ nguyên cách cầm, vàng ở trên. Muốn đổi góc thì chỉ xoay tầng trên (U).</li></ul>',
        p('Giữa chừng hai tầng dưới sẽ rối tung lên. Đừng sửa, cứ làm tiếp.'))
      + part('Xoay từng góc một',
        p('Đếm các góc ở tầng trên (U) có ô vàng còn nằm ở mặt bên. Có từ 2 góc trở lên là bình thường. Không còn góc nào thì khối đã xong.'),
        p('<strong>Chỉ có đúng 1 góc?</strong> Đừng làm công thức. Viên góc đó từng bị vặn lệch, thường là do rớt khối, vì công thức nào cũng xoay từ hai góc trở lên. Cầm chắc khối, vặn riêng viên góc đó cho ô vàng về mặt vàng.'),
        p('Đếm xong, cầm khối cho một góc như vậy ở phía trước, bên phải.'),
        demo({ start: fin, follow: [P.corner], rows: [[times(TWIST, 2), 'Lặp tới khi ô vàng của góc này lên mặt trên.', 'R′ D′ R D, làm 2 lần'], ['U', 'Chỉ xoay tầng trên, đưa góc chưa xong tới chỗ đó.'], [times(TWIST, 4), 'Lại lặp tới khi ô vàng lên mặt trên.', 'R′ D′ R D, làm 4 lần'], ["U'", 'Hết góc phải xoay thì xoay tầng trên cho khớp màu. Xong cả khối.']] }),
        p('<strong>Vì sao rối vậy mà tự về?</strong> Mỗi góc cần 2 hoặc 4 lần. Cộng tất cả các góc lại luôn ra 6 hoặc 12 lần, mà cứ đủ 6 lần thì mọi thứ về như cũ. Xong góc cuối cùng cũng là lúc phần bị rối vừa về đủ vòng.'))
      + find('<h2>Góc của bạn cần mấy lần?</h2>', p('Cầm vàng ở trên. Nhìn góc ở phía trước, bên phải của tầng trên (U).'),
        card({ id: 'vang-phai', title: 'Ô vàng ở mặt phải (R)', hold: 'Làm 2 lần.', moves: [[TWIST, 'a']], spoken: true, pic: tap({ start: topCorner(fin), moves: times(TWIST, 2), follow: [P.corner] }) }),
        card({ id: 'vang-truoc', title: 'Ô vàng ở mặt trước (F)', hold: 'Làm 4 lần.', moves: [[TWIST, 'a']], pic: tap({ start: topCorner(finNext), moves: times(TWIST, 4), follow: [P.corner] }) }),
        card({ id: 'het-vang', title: 'Ô vàng đã ở mặt trên (U)', hold: 'Góc này xong rồi. Xoay tầng trên (U) đưa góc khác tới.' }))
      + done(p('Cả 6 mặt đều một màu. Chúc mừng, bạn vừa giải xong một khối Rubik!'), figs(fig(goal('xoay-goc'), '', 'yes')),
        p('Xáo lên và làm lại từ đầu. Lần thứ ba, thứ tư là bạn bắt đầu nhớ mà không cần mở bài.')),
    quiz: { ask: 'Góc viền hồng cần làm R′ D′ R D mấy lần?', items: [
      { pic: () => cube({ state: topCorner(fin), ring: [P.corner] }), answer: '2 lần. Ô vàng đang ở mặt phải.' },
      { pic: () => cube({ state: topCorner(finNext), ring: [P.corner] }), answer: '4 lần. Ô vàng đang ở mặt trước.' }] },
    practice: 'finish'
  };

  // The CFOP lesson shows the same three cases on a board.
  const crossItem = (id, title, state, moves, text, why = '') => ({ id, title, text, moves, blocks: crossBlocks, why, start: LAST.cross(state), view: HIGH, same: [] });
  globalThis.YELLOW_CROSS = { quiz: crossQuiz, moves: CROSS, start: line0, keep: crossView, groups: [
    { name: 'Đường thẳng', items: [crossItem('cong-thang', 'Đường thẳng', line0, CROSS, 'Để đường thẳng nằm ngang. Làm 1 lần.')] },
    { name: 'Chữ L', items: [crossItem('cong-l', 'Chữ L', el0, `${CROSS} ${CROSS}`, 'Để chữ L nằm phía sau, bên trái. Làm 2 lần liền, giữ nguyên cách cầm.', 'Lần 1 đổi chữ L thành đường thẳng nằm ngang sẵn, nên làm tiếp luôn được.')] },
    { name: 'Chỉ có chấm giữa', items: [crossItem('cong-cham', 'Chỉ có chấm giữa', dot0, `${CROSS} U2 ${CROSS} ${CROSS}`, 'Cầm sao cũng được. Làm 1 lần để ra chữ L, xoay U2 đưa chữ L về phía sau, bên trái, rồi làm 2 lần nữa.')] }
  ] };
  globalThis.LESSON_GOALS = GOALS;
  globalThis.BASIC_LESSONS = [lamQuen, dauCongTrang, tang1, tang2, dauCongVang, khopCanh, duaGoc, xoayGoc];
})();
