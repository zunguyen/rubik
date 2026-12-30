/* "Làm quen" and the seven steps, in the words the learner reads.
   Order inside a lesson: where you are → what you already know → what is new and why it works → which case is yours → is it done?
   How each step splits its cases follows J Perm (jperm.net/3x3), cube.academy and Ruwix; the reasons are checked in tests/lessons.cjs. */
(() => {
  const { use, arrows, touched, P, is, at, show, run, cube, tap, demo, p, fig, figs, part, aside, done, start, LAST, HIGH, times } = Kit;
  const S = solved(), BELOW = [.65, -.5], LEFT = [-.65, .48], SEXY = "R U R' U'";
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
    ['cum-bon-nuoc', 'Sexy Move: cụm bốn nước hay gặp nhất'],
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
        p('Dân chơi Rubik gọi bốn nước này là <strong>Sexy Move</strong>. Bạn sẽ gặp lại nó ở bước 2 và bước 4. Thử trên khối của bạn: làm liền 6 lần, khối trở về y như lúc đầu.')
          + p('Công thức dài thì cứ chia thành cụm mà nhớ. Cụm nào có tên thì có màu riêng, thấy ở bài nào cũng đúng màu đó.'))
      + part(INTRO[5],
        p('Thử hai kiểu này. Cả hai đều xoay R và U, rồi trả lại.'),
        demo({ start: S, rows: [["R U", 'Làm hai việc: đẩy cột phải lên, gạt tầng trên.'], ["U' R'", 'Trả đúng thứ tự: việc nào làm sau thì trả trước. Khối y như cũ.']] }),
        demo({ start: S, follow: [], rows: [["R U", 'Cũng làm hai việc đó.'], ["R' U'", 'Lần này trả lệch thứ tự. Khối không về như cũ, nhưng chỉ 7 viên bị đổi, 13 viên kia nằm yên.']] }),
        p('Công thức nào cũng dựa trên ý này: xoay ra, làm một việc, rồi trả lại. Phần đã xong quay về chỗ, chỉ vài viên bạn cần là đổi.'))
      + part(INTRO[6], figs(
        fig(tap({ start: S, moves: 'U' }), 'Xoay tầng trên (U): 9 viên trên cùng chạy, bên dưới đứng yên.'),
        fig(tap({ start: S, moves: 'y' }), 'Xoay cả khối: chỉ đổi cách cầm, không viên nào đổi chỗ.')),
        p('Trong bài, “phía trước” là phía gần bạn, “phía sau” là phía xa bạn. “Mặt bên” là bốn mặt xung quanh.'))
  };

  /* ---- 1. Dấu cộng trắng ---- */
  const daisy = apply(S, 'F2 R2 B2 L2');
  const petals = s => show(s, k => is.centre(k) || is.edge(k) && k.p[1] === 1);
  const only = (s, ...places) => show(s, k => is.centre(k) || at(...places)(k));
  const FIND_EDGE = [
    { id: 'giua-truoc', short: 'Trắng ở mặt trước', title: 'Ở tầng giữa, ô trắng ở mặt trước (F)', s: apply(S, 'R'), at: P.slot, m: 'R', why: 'Viên này nằm trong cột phải, nên đẩy cột phải là nó đi lên theo.' },
    { id: 'giua-phai', short: 'Trắng ở mặt phải', title: 'Ở tầng giữa, ô trắng ở mặt phải (R)', s: apply(S, "F'"), at: P.slot, m: "F'", why: 'Lần này phải dùng mặt trước. Đẩy cột phải thì ô trắng lên tới nơi lại nằm ở mặt bên.' },
    { id: 'day', short: 'Trắng ở đáy', title: 'Ở tầng dưới, ô trắng nằm ở đáy', s: S, at: P.bottomFront, m: 'F2', hold: 'Để viên đó ở phía trước. Hình bắt đầu nhìn từ dưới lên cho bạn thấy ô trắng.', view: BELOW, endView: [.65, .48], why: 'Xoay nửa vòng thì viên đi thẳng từ đáy lên đỉnh, ô trắng cũng từ mặt dưới lên mặt trên.' },
    { id: 'tren-truoc', title: 'Ở tầng trên, ô trắng ở mặt trước (F)', s: apply(S, "R F'"), at: P.topFront, m: 'F R', why: 'F đưa nó xuống tầng giữa, thành trường hợp đầu tiên. Rồi R đưa nó lên.' },
    { id: 'duoi-truoc', short: 'Trắng ở mặt trước', title: 'Ở tầng dưới, ô trắng ở mặt trước (F)', s: apply(S, 'R F'), at: P.bottomFront, m: "F' R", why: 'F′ đưa nó lên tầng giữa, cũng thành trường hợp đầu tiên.' }
  ];
  const busy = apply(S, 'R B2 U');
  const edgeItem = id => { const c = FIND_EDGE.find(x => x.id === id); return { id, title: c.title, short: c.short, text: `Viên cạnh ${c.title[0].toLowerCase()}${c.title.slice(1)}.${c.hold ? ' ' + c.hold : ''}`, moves: c.m, spoken: true, start: only(c.s, c.at), follow: [c.at], view: c.view, endView: c.endView, why: c.why }; };
  const dauCongTrang = {
    id: 'dau-cong-trang', step: 1, name: 'Dấu cộng trắng', short: 'Làm bông hoa trước, rồi thành dấu cộng',
    board: {
      goal: 'Bước này đưa 4 viên cạnh trắng về nằm quanh ô tâm trắng, thành hình dấu cộng.', picture: () => goal('dau-cong-trang'),
      how: 'Cầm ô tâm vàng ở trên. Tìm một viên cạnh trắng, xem nó ở tầng nào, xoay cả khối cho giống hình. Trên đỉnh mặt sắp xoay đã có cánh hoa thì xem mục Bị vướng.',
      groups: [
        { name: 'Tầng giữa', items: ['giua-truoc', 'giua-phai'].map(edgeItem) }, { name: 'Tầng dưới', items: ['day', 'duoi-truoc'].map(edgeItem) }, { name: 'Tầng trên', items: ['tren-truoc'].map(edgeItem) },
        { name: 'Bị vướng', items: [{ id: 'vuong-canh-hoa', title: 'Trên đỉnh mặt sắp xoay đã có cánh hoa', text: 'Xoay tầng trên (U) cho cánh hoa đó né đi, rồi mới xoay mặt đó.', moves: 'U R', spoken: true, start: only(busy, P.topRight, P.slot), follow: [P.topRight], why: 'Xoay một mặt là mọi viên trên mặt đó chạy theo. Cánh hoa nằm trên đỉnh sẽ rời khỏi bông hoa.' }] }],
      before: () => part('Đi đường vòng cho dễ: làm bông hoa trước',
        p('Gom 4 ô trắng quanh ô tâm vàng, giống một bông hoa. Xong thì đưa từng cánh xuống.'),
        figs(fig(cube({ state: petals(daisy) }), 'Làm trước: bông hoa quanh ô tâm vàng'), fig(goal('dau-cong-trang'), 'Làm sau: dấu cộng trắng, nhìn từ dưới lên')))
    },
    body: () => part('Đủ 4 cánh thì đưa từng cánh xuống',
        p('Mỗi cánh hoa còn một màu nữa ở mặt bên. Xoay tầng trên (U) tới khi màu đó nằm ngay trên ô tâm cùng màu.'),
        figs(fig(cube({ state: petals(apply(daisy, "U'")), same: [[P.topRight, P.right], [P.right, P.right]] }), 'Xanh lá nằm trên ô tâm đỏ. Xoay tiếp.', 'no'), fig(cube({ state: petals(daisy), same: [[P.topFront, P.front], [P.front, P.front]] }), 'Xanh lá nằm trên ô tâm xanh lá. Được rồi.', 'yes')),
        demo({ start: petals(apply(daisy, "U'")), follow: [P.topRight], endView: BELOW, rows: [['U', 'Gạt tầng trên cho xanh lá tới đúng mặt xanh lá.'], ['F2', 'Xoay mặt trước (F) 2 lần. Cánh hoa xuống đáy, nằm cạnh ô tâm trắng.']] }),
        p('<strong>Vì sao phải khớp màu trước?</strong> Lúc đi xuống, viên cạnh không rời mặt bên của nó. Ở trên khớp thì xuống dưới vẫn khớp.'),
        p('Làm vậy với cả 4 cánh, lần nào cũng khớp màu trước.'))
      + done(p('Nghiêng khối lên nhìn mặt dưới: có dấu cộng trắng. Nhìn bốn mặt bên: ô giữa hàng dưới cùng màu với ô tâm.'),
        figs(fig(goal('dau-cong-trang'), 'Đúng rồi.', 'yes'), fig(cube({ state: show(apply(S, 'D'), k => is.centre(k) || is.edge(k) && k.p[1] === -1), view: BELOW, same: [[P.bottomFront, P.front], [P.front, P.front]] }), 'Có dấu cộng nhưng mặt bên lệch màu.', 'no')),
        p('Mặt nào lệch thì xoay mặt đó 2 lần cho cánh hoa lên lại, khớp màu rồi đưa xuống lần nữa.'))
  };

  /* ---- 2. Tầng 1 ---- */
  const cornerView = (s, ...places) => show(s, k => is.centre(k) || is.edge(k) && k.p[1] === -1 || at(...places)(k));
  const c1 = start('white-corners', 'corner-1'), c3 = start('white-corners', 'corner-3'), c5 = start('white-corners', 'corner-5'), stuckCorner = apply(whiteCornerGoal, times(SEXY, 2));
  const CORNERS = [
    { id: 'trang-ben-phai', title: 'Ô trắng ở mặt phải (R)', s: c1, n: 1, tab: 'Phải (R)' }, { id: 'trang-tren-dinh', title: 'Ô trắng ở mặt trên (U)', s: c3, n: 3, tab: 'Trên (U)' }, { id: 'trang-phia-truoc', title: 'Ô trắng ở mặt trước (F)', s: c5, n: 5, tab: 'Trước (F)' }
  ];
  const tang1 = {
    id: 'tang-1', step: 2, name: 'Tầng 1', short: 'Lắp 4 viên góc trắng',
    board: {
      goal: 'Bước này lắp 4 viên góc trắng vào cạnh dấu cộng, giống viên viền hồng. Xong là tầng 1 hoàn chỉnh. Từ giờ cầm mặt trắng ở dưới.', picture: () => cube({ state: show(S, k => is.centre(k) || k.p[1] === -1), ring: [P.home] }, 'Tầng 1 đã xong'),
      how: 'Ô trắng của góc đang ở mặt nào? Cứ lặp Sexy Move tới khi góc vào đúng màu, lần nào cũng làm đủ 4 nước.',
      groups: [...CORNERS.map(c => ({ name: c.tab, items: [{ id: c.id, title: c.title, text: `Làm ${c.n} lần.`, moves: SEXY, times: c.n, spoken: true, start: cornerView(c.s, P.corner), follow: [P.corner] }] })),
        { name: 'Góc kẹt', items: [{ id: 'goc-ket', title: 'Tầng trên hết góc trắng mà tầng 1 chưa xong', text: 'Có góc trắng đang kẹt ở tầng dưới (D), sai chỗ hoặc sai màu. Để nó ở phía trước, bên phải, làm Sexy Move 1 lần. Góc lên tầng trên rồi thì lắp lại như bình thường.', moves: SEXY, spoken: true, start: cornerView(stuckCorner, P.home), follow: [P.home] }] }],
      before: () => part('Đưa góc tới ngay trên chỗ của nó',
        p('Tìm một góc trắng ở tầng trên (U). Góc trong hình có xanh lá và đỏ, nên chỗ của nó nằm giữa mặt xanh lá và mặt đỏ. Cầm hai mặt đó ở phía trước và bên phải.'),
        demo({ start: cornerView(apply(c1, "U'"), P.cornerBack), follow: [P.cornerBack], rows: [['U', 'Gạt tầng trên cho góc tới phía trước, bên phải. Chỗ của nó ở ngay bên dưới.']] }))
    },
    body: () => done(p('Mặt dưới trắng kín. Ở bốn mặt bên, nguyên hàng dưới cùng màu với ô tâm.'), figs(fig(goal('tang-1'), 'Nhìn từ trên', 'yes'), fig(cube({ ...GOALS['tang-1'], view: BELOW }), 'Nhìn từ dưới lên', 'yes')))
      + part(['ly-do', 'Vì sao lặp hoài mà được?'],
        use({ name: 'Sexy Move', moves: SEXY, pic: figs(fig(cube({ state: touched(SEXY) }, 'Các viên bị Sexy Move đổi còn màu, các viên nằm yên màu xám'), 'Có màu: bị đổi. Xám: nằm yên.')),
          de: 'Đổi góc ở dưới với góc ở ngay trên nó, vừa đổi vừa xoay. Nhờ vậy đưa được góc trắng xuống đúng chỗ.',
          doi: 'Góc trên và góc dưới ở phía trước, bên phải đổi chỗ cho nhau. Vài viên ở tầng 2 và tầng trên cũng bị kéo theo, nhưng lúc này chưa cần tới chúng.',
          giu: 'Phần còn lại của tầng 1: dấu cộng trắng và ba góc kia.' }),
        p('Mỗi lần làm Sexy Move, viên góc chạy giữa tầng trên và tầng dưới, vừa chạy vừa xoay. Sau 1, 3 hoặc 5 lần nó nằm ở dưới, và một trong ba lần đó là đúng màu. Các viên khác của tầng 1 thì lần nào cũng nằm yên.'))
  };

  /* ---- 3. Tầng 2 ---- */
  const low = (s, ...places) => show(s, k => is.centre(k) || k.p[1] === -1 || at(...places)(k));
  const mr = start('middle', 'right'), ml = start('middle', 'left'), off = apply(mr, "U'"), stuckEdge = apply(start('middle', 'eject'), 'U2');
  const tang2 = {
    id: 'tang-2', step: 3, name: 'Tầng 2', short: 'Lắp 4 viên cạnh không có vàng',
    board: {
      goal: 'Tầng 2 chỉ thiếu 4 viên cạnh, giống viên viền hồng. Bốn viên này không có màu vàng.', picture: () => cube({ state: show(S, k => is.centre(k) || k.p[1] < 1), ring: [P.slot] }, 'Hai tầng dưới đã xong'),
      how: 'Viên cạnh đang ở phía trước, đã khớp màu. Ô ở mặt trên (U) của nó giống mặt nào?',
      groups: [
        { name: 'Mặt phải (R)', items: [{ id: 'giong-phai', title: 'Giống mặt phải (R)', text: 'Đưa nó vào bên phải.', moves: "U R U' R' U' F' U F", spoken: true, start: low(mr, P.topFront), follow: [P.topFront] }] },
        { name: 'Mặt trái (L)', items: [{ id: 'giong-trai', title: 'Giống mặt trái (L)', text: 'Đưa nó vào bên trái. Hình nhìn từ bên trái.', moves: "U' L' U L U F U' F'", spoken: true, start: low(ml, P.topFront), follow: [P.topFront], view: LEFT }] },
        { name: 'Viên bị kẹt', items: [{ id: 'canh-ket', title: 'Viên cạnh nào ở tầng trên cũng có vàng', text: 'Viên cần tìm đang kẹt ở tầng 2, sai chỗ hoặc ngược màu. Để nó ở phía trước, bên phải, làm công thức bên phải 1 lần. Viên đó lên tầng trên rồi thì lắp lại.', moves: "U R U' R' U' F' U F", spoken: true, start: show(stuckEdge, k => is.centre(k) || k.p[1] === -1 || at(P.slot)(k)), follow: [P.slot] }] }],
      before: () => part('Tìm viên và khớp màu',
        p('Ở tầng trên (U), tìm một viên cạnh không có màu vàng.'),
        figs(fig(cube({ state: low(off, P.topFront), ring: [P.topFront] }), 'Có vàng, bỏ qua.', 'no'), fig(cube({ state: low(off, P.topRight), ring: [P.topRight] }), 'Không có vàng, lấy viên này.', 'yes')),
        demo({ start: low(off, P.topRight), follow: [P.topRight], rows: [['U', 'Gạt tầng trên tới khi màu ở mặt bên của nó nằm trên ô tâm cùng màu. Rồi cầm mặt đó ra phía trước.']] }))
    },
    body: () => done(p('Ở bốn mặt bên, hai hàng dưới cùng màu với ô tâm. Được hai phần ba khối rồi.'), figs(fig(goal('tang-2'), '', 'yes')))
      + part(['ly-do', 'Vì sao công thức này không phá tầng 1?'],
        use({ name: 'Lắp cạnh sang phải', moves: "U R U' R' U' F' U F", pic: figs(fig(cube({ state: low(mr, P.topFront), ring: [P.topFront] }, 'Viên cạnh đang ở tầng trên'), 'Trước'), fig(cube({ state: low(apply(mr, "U R U' R' U' F' U F"), P.slot), ring: [P.slot] }, 'Viên cạnh đã vào chỗ'), 'Sau')),
          de: 'Đưa viên cạnh từ tầng trên xuống chỗ trống bên phải.', doi: 'Viên cạnh viền hồng vào tầng 2, viên cũ ở chỗ đó lên tầng trên. Vài viên khác ở tầng trên cũng đổi chỗ.', giu: 'Cả tầng 1 và ba viên cạnh còn lại của tầng 2.' }),
        demo({ start: low(mr, P.topFront), follow: [P.topFront, P.home], rows: [["U R U' R'", 'Nửa đầu: kéo góc trắng ở phía trước, bên phải lên tầng trên. Nó dính vào viên cạnh thành một cặp.'], ["U' F' U F", 'Nửa sau: đưa cả cặp xuống. Góc trắng về lại chỗ cũ và kéo theo viên cạnh vào tầng 2.']] }),
        p('Công thức bên trái là công thức bên phải soi gương: đổi R thành L, nước nào cũng xoay ngược chiều.'))
  };

  /* ---- 4. Dấu cộng vàng ---- */
  const CROSS = "F R U R' U' F'";
  const dot0 = start('yellow-cross', 'dot'), el0 = start('yellow-cross', 'L'), line0 = start('yellow-cross', 'line'), ye = s => cube({ state: LAST.cross(s), view: HIGH }, '');
  // Both lessons about the yellow cross show the same three cases.
  const crossGroups = ([line, el, dot], spoken) => [
    [line, 'Đường thẳng', line0, CROSS, 1, 'Để đường thẳng nằm ngang. Làm 1 lần.'],
    [el, 'Chữ L', el0, CROSS, 2, 'Để chữ L nằm phía sau, bên trái. Làm 2 lần liền, giữ nguyên cách cầm.'],
    [dot, 'Chỉ có chấm giữa', dot0, `${CROSS} U2 ${CROSS} ${CROSS}`, 1, 'Cầm sao cũng được. Làm 1 lần để ra chữ L, xoay U2 đưa chữ L về phía sau, bên trái, rồi làm 2 lần nữa.']
  ].map(([id, title, state, moves, times, text]) => ({ name: title, items: [{ id, title, text, moves, times, print: CROSS, start: LAST.cross(state), view: HIGH, spoken: spoken && id !== dot }] }));
  const crossView = k => is.centre(k) || k.p[1] < 1 || is.edge(k) && k.c === 'Y';
  const dauCongVang = {
    id: 'dau-cong-vang', step: 4, name: 'Dấu cộng vàng', short: 'Một công thức, làm 1 tới 3 lần',
    board: {
      goal: 'Hai tầng dưới xong rồi. Bước này làm hiện dấu cộng vàng ở mặt trên. Cả bước chỉ có một công thức.', picture: () => goal('dau-cong-vang'),
      how: 'Chỉ nhìn 4 ô sát ô tâm vàng, ô xám thì bỏ qua. Xoay tầng trên (U) cho giống hình rồi làm. Có sẵn dấu cộng thì qua bước sau.',
      groups: crossGroups(['duong-thang', 'chu-l', 'cham-giua'], true)
    },
    body: () => done(p('Mặt trên có dấu cộng vàng. Mấy ô ở góc và mặt bên còn lộn xộn là bình thường.'), figs(fig(goal('dau-cong-vang'), '', 'yes')),
        p('<strong>Đếm được 1 hoặc 3 ô vàng?</strong> Khối từng bị tháo ra và lắp sai một viên cạnh, xoay kiểu gì cũng không giải được. Tháo một viên cạnh ra, lắp ngược lại rồi làm tiếp.'))
      + part(['ly-do', 'Vì sao phải có F ở đầu?'],
        use({ name: 'F, Sexy Move, F′', moves: CROSS, pic: figs(fig(ye(line0), 'Trước'), fig(ye(apply(line0, CROSS)), 'Sau')),
          de: 'Lật các viên cạnh cho ô vàng lên mặt trên, thành dấu cộng.', doi: 'Chỉ các viên ở tầng trên.', giu: 'Cả hai tầng dưới.' }),
        demo({ start: show(line0, crossView), rows: [['F', 'Mở: xoay mặt trước (F) theo chiều kim đồng hồ.'], [SEXY, 'Làm Sexy Move, cụm bốn nước quen thuộc.'], ["F'", 'Đóng: trả mặt trước về. Hai tầng dưới y như cũ.']] }),
        p('Cụm R U R′ U′ luôn đụng vào hai viên ở phía trước, bên phải của hai tầng dưới. F đưa hai viên của tầng trên vào đúng hai chỗ đó. Nhờ vậy cụm chỉ xáo tầng trên, còn F′ trả hai tầng dưới về nguyên vẹn.'),
        p('Chữ L làm lần 1 thì thành đường thẳng nằm ngang sẵn, nên làm tiếp lần 2 luôn được.'))
  };

  /* ---- 5. Khớp cạnh vàng ---- */
  const SUNE = "R U R' U R U2 R'", near = start('yellow-edges', 'adjacent'), far = start('yellow-edges', 'opposite');
  const se = (s, rings = []) => top(s, 'side-edges', rings, { centres: true });
  const edgeView = k => is.centre(k) || k.p[1] < 1 || is.edge(k), edges3 = s => cube({ state: show(s, edgeView), view: HIGH }, '');
  const khopCanh = {
    id: 'khop-canh', step: 5, name: 'Khớp cạnh vàng', short: 'Cho bốn mặt bên khớp màu',
    board: {
      goal: 'Có dấu cộng vàng rồi, giờ làm cho nó khớp cả bốn mặt bên. Khớp là ô giữa hàng trên cùng màu với ô tâm ngay dưới nó.', picture: () => goal('khop-canh'),
      how: 'Hai mặt khớp nằm thế nào? Cả bốn mặt cùng khớp thì xong rồi, qua bước sau.',
      groups: [
        { name: 'Nằm cạnh nhau', items: [{ id: 'canh-nhau', title: 'Hai mặt khớp nằm cạnh nhau', text: 'Cầm cho một mặt khớp ở phía sau (B), một mặt khớp ở bên phải (R). Làm 1 lần là xong.', moves: SUNE + ' U', spoken: true, start: show(near, edgeView), view: HIGH, raw: near, flat: x => se(x) }] },
        { name: 'Nằm đối diện nhau', items: [{ id: 'doi-dien', title: 'Hai mặt khớp nằm đối diện nhau', text: 'Cầm cho hai mặt khớp ở phía trước (F) và phía sau (B). Làm 1 lần, rồi xoay tầng trên và đếm lại.', moves: SUNE + ' U', spoken: true, start: show(far, edgeView), view: HIGH, raw: far, flat: x => se(x) }] }],
      before: () => part('Xoay tầng trên tới khi có 2 mặt khớp',
        p('Xoay tầng trên (U) từng nước, mỗi nước đếm xem mấy mặt khớp. Có 2 mặt khớp thì dừng.'),
        figs(fig(cube({ state: show(near, edgeView), same: [[P.topFront, P.front], [P.front, P.front]] }), 'Hai ô khác màu, chưa khớp.', 'no'), fig(cube({ state: show(near, edgeView), same: [[P.topRight, P.right], [P.right, P.right]] }), 'Hai ô cùng màu, khớp rồi.', 'yes')))
    },
    body: () => done(p('Ở bốn mặt bên, ô giữa hàng trên cùng màu với ô tâm.'), figs(fig(goal('khop-canh'), '', 'yes')))
      + part(['ly-do', 'Vì sao hai tầng dưới không hư?'],
        use({ name: 'Sune và nước U', moves: SUNE + ' U', pic: figs(fig(arrows(SUNE + ' U', p => !(p[0] && p[2])), 'Hai viên cạnh đổi chỗ cho nhau.')),
          de: 'Đổi chỗ hai viên cạnh đang lệch, cho dấu cộng khớp mặt bên.',
          doi: 'Viên cạnh ở phía trước đổi với viên cạnh bên trái. Bốn góc ở tầng trên cũng bị xáo, nhưng lúc này chưa cần tới góc.',
          giu: 'Hai tầng dưới, dấu cộng vàng, viên cạnh ở phía sau và viên cạnh bên phải.' }),
        p('Bảy nước đầu có tên là <strong>Sune</strong>. Cặp viền hồng là viên góc trắng và viên cạnh bạn đã lắp ở hai tầng dưới.'),
        demo({ start: show(near, edgeView), follow: [P.slot, P.home], rows: [["R U R'", 'Cặp viền hồng lên tầng trên, rồi được để lại đó.'], ['U', 'Gạt tầng trên, cặp đi theo.'], ["R U2 R'", 'Đi nốt cho đủ một vòng, rồi về đúng chỗ cũ.'], ['U', 'Nước cuối, xoay tầng trên cho khớp màu.']] }),
        p('Cặp viền hồng chỉ đi nhờ. U, U rồi U2 cộng lại đúng một vòng, nên R′ thả nó xuống đúng chỗ cũ. Còn ở tầng trên, xong cả nước U cuối thì hai viên cạnh ở phía trước và bên trái đổi chỗ cho nhau.'),
        p('Hai mặt khớp nằm đối diện nhau thì làm 1 lần chưa đủ, nhưng nó đổi thành kiểu nằm cạnh nhau. Làm tiếp theo kiểu đó là xong.'))
  };

  /* ---- 6. Đưa góc về chỗ ---- */
  const NIKLAS = "U R U' L' U R' U' L";
  const one = start('yellow-corners', 'one'), none = start('yellow-corners', 'none');
  const cornerOnly = (s, ...places) => show(s, k => is.centre(k) || k.p[1] < 1 || is.edge(k) || at(...places)(k));
  const duaGoc = {
    id: 'dua-goc', step: 6, name: 'Đưa góc về chỗ', short: 'Mỗi viên góc nằm đúng chỗ của nó',
    board: {
      goal: 'Đưa 4 góc ở tầng trên về đúng chỗ. Ô vàng chưa ở mặt trên cũng kệ, bước sau mới xoay.', picture: () => goal('dua-goc'),
      how: 'Có mấy góc đúng chỗ? Chỉ có thể là 0, 1 hoặc 4. Đủ 4 góc thì qua bước cuối.',
      groups: [
        { name: 'Có 1 góc đúng', items: [{ id: 'mot-goc', title: 'Có 1 góc đúng chỗ', text: 'Cầm cho góc đó ở phía trước, bên phải. Làm 1 lần rồi xem lại, chưa đúng hết thì làm thêm 1 lần, vẫn cầm như cũ.', moves: NIKLAS, spoken: true, start: one, follow: [P.corner] }] },
        { name: 'Không góc nào đúng', items: [{ id: 'khong-goc', title: 'Không có góc nào đúng chỗ', text: 'Cầm sao cũng được, miễn vàng ở trên. Làm 1 lần là sẽ có 1 góc đúng, rồi làm theo mục Có 1 góc đúng.', moves: NIKLAS, spoken: true, start: none }] }],
      before: () => part('Đúng chỗ khác với đúng màu',
        p('So ba màu của góc với ba ô tâm quanh nó. Trùng cả ba là đúng chỗ, lật kiểu nào cũng được.'),
        figs(fig(cube({ state: cornerOnly(one, P.corner), ring: [P.corner] }), 'Góc có vàng, xanh lá, đỏ. Ba ô tâm quanh nó cũng vậy. Đúng chỗ.', 'yes'), fig(cube({ state: cornerOnly(none, P.corner), ring: [P.corner] }), 'Góc có xanh dương, mà không ô tâm nào ở đây màu xanh dương. Sai chỗ.', 'no')),
        p('Muốn xem góc khác thì xoay cả khối, đừng xoay riêng tầng trên.'))
    },
    body: () => done(p('Góc nào cũng có đủ ba màu của ba mặt quanh nó. Còn ô vàng nằm ở mặt bên là bình thường.'), figs(fig(goal('dua-goc'), '', 'yes')))
      + part(['ly-do', 'Vì sao chỉ có 3 góc đổi chỗ?'],
        use({ name: 'Công thức đưa góc', moves: NIKLAS, pic: figs(fig(arrows(NIKLAS), 'Ba góc chạy một vòng.')),
          de: 'Đưa các góc về đúng chỗ.', doi: 'Ba góc ở tầng trên chạy một vòng. Ô vàng của chúng cũng xoay, bước sau mới lo.',
          giu: 'Góc ở phía trước, bên phải, bốn viên cạnh ở tầng trên và cả hai tầng dưới.' }),
        demo({ start: one, follow: [P.corner], rows: [["U R U'", 'Việc thứ nhất, gồm 3 nước.'], ["L'", 'Việc thứ hai, chỉ 1 nước.'], ["U R' U'", 'Trả việc thứ nhất. Chỉ khác ở giữa: R đổi thành R′.'], ['L', 'Trả việc thứ hai. Góc viền hồng về đúng chỗ cũ.']] }),
        p('Trả đúng thứ tự thì phải trả việc thứ hai trước. Ở đây trả việc thứ nhất trước, nên khối không về y như cũ. Mọi viên đều về chỗ, trừ 3 góc nằm đúng chỗ hai việc đó chạm nhau.'),
        p('Ba góc chạy vòng tròn, nên làm 1 hoặc 2 lần là cả ba về đúng chỗ.'))
  };

  /* ---- 7. Xoay góc vàng ---- */
  const TWIST = "R' D' R D", fin = start('finish', 'finish'), finNext = run(fin, times(TWIST, 2) + ' U');
  const topCorner = s => show(s, k => is.centre(k) || k.p[1] === 1 && is.corner(k));
  // The second way holds the cube upside down, yellow at the bottom, so Sexy Move does the same job.
  const over = S.map(k => ({ ...k, p: [-k.p[0], -k.p[1], k.p[2]], n: [-k.n[0], -k.n[1], k.n[2]] })), LOW = [1, -1, 1], UNDER = [.65, -.42];
  const WHOLE2 = `${times(SEXY, 2)} D ${times(SEXY, 4)} D'`, low2 = run(over, inverse(WHOLE2).join(' ')), low4 = run(low2, times(SEXY, 2) + ' D');
  const lowCorner = s => show(s, k => is.centre(k) || k.p[1] === -1 && is.corner(k));
  const xoayGoc = {
    id: 'xoay-goc', step: 7, name: 'Xoay góc vàng', short: 'Hai cách, chọn một',
    board: {
      goal: 'Bước cuối cùng. Các góc đã đúng chỗ, chỉ còn xoay cho mặt vàng kín. Có 2 cách, chọn một cách rồi làm tới xong. Đọc hết trang này một lần rồi hãy làm.', picture: () => goal('xoay-goc'),
      how: '<strong>Cách 1</strong> để vàng ở trên, học thêm bốn nước mới. <strong>Cách 2</strong> lật khối cho vàng xuống đáy, dùng lại Sexy Move. Chọn cách rồi nhìn góc viền hồng: ô vàng của nó ở mặt nào?',
      groups: [
        { name: 'Cách 1: vàng ở trên', items: [
          { id: 'vang-phai', short: 'Vàng ở mặt phải', title: 'Cách 1, ô vàng ở mặt phải (R)', text: '<strong>Vàng ở trên.</strong> Làm cụm này <strong>2 lần</strong>, rồi <strong>xoay U</strong> đưa góc sai khác tới.', moves: `${times(TWIST, 2)} U`, start: topCorner(fin), follow: [P.corner] },
          { id: 'vang-truoc', short: 'Vàng ở mặt trước', title: 'Cách 1, ô vàng ở mặt trước (F)', text: '<strong>Vàng ở trên.</strong> Làm cụm này <strong>4 lần</strong>, rồi <strong>xoay U</strong> đưa góc sai khác tới.', moves: `${times(TWIST, 4)} U`, start: topCorner(finNext), follow: [P.corner] },
          { id: 'vi-du', example: true, short: 'Ví dụ cả khối', title: 'Cách 1, ví dụ cả khối', text: 'Hai góc sai. Bấm từng nút tới khi xong cả khối.', moves: `${times(TWIST, 2)} U ${times(TWIST, 4)} U'`, start: fin, follow: [P.corner, [1, 1, -1]] }] },
        { name: 'Cách 2: Sexy Move', items: [
          { id: 'day-phai', short: 'Vàng ở mặt phải', title: 'Cách 2, ô vàng ở mặt phải (R)', text: '<strong>Vàng ở đáy.</strong> Làm Sexy Move <strong>2 lần</strong>, rồi <strong>xoay D</strong> đưa góc sai khác tới. Hình nhìn từ dưới lên.', moves: `${times(SEXY, 2)} D`, start: lowCorner(low2), view: UNDER, follow: [LOW] },
          { id: 'day-truoc', short: 'Vàng ở mặt trước', title: 'Cách 2, ô vàng ở mặt trước (F)', text: '<strong>Vàng ở đáy.</strong> Làm Sexy Move <strong>4 lần</strong>, rồi <strong>xoay D</strong> đưa góc sai khác tới. Hình nhìn từ dưới lên.', moves: `${times(SEXY, 4)} D`, start: lowCorner(low4), view: UNDER, follow: [LOW] },
          { id: 'vi-du-2', example: true, short: 'Ví dụ cả khối', title: 'Cách 2, ví dụ cả khối', text: 'Hai góc sai. Hình nhìn từ dưới lên.', moves: WHOLE2, start: low2, view: UNDER, follow: [LOW, [-1, -1, 1]] }] }],
      before: () => part('Ba điều phải giữ', '<ul class="rules"><li>Lần nào cũng làm đủ 4 nước rồi mới dừng.</li><li>Xong một góc thì chỉ xoay tầng vàng để đưa góc khác tới: Cách 1 xoay U, Cách 2 xoay D. Bỏ nước này là hỏng khối.</li><li>Từ đầu tới cuối giữ nguyên cách cầm, không xoay cả khối, không đổi cách.</li></ul>',
        p('Giữa chừng hai tầng kia sẽ rối tung lên. Đừng sửa, cứ làm tiếp. Hết góc sai thì xoay tầng vàng cho khớp màu là xong.'))
        + part('Đếm góc trước',
        p('Đếm các góc của tầng vàng có ô vàng còn nằm ở mặt bên. Có từ 2 góc trở lên là bình thường. Không còn góc nào thì khối đã xong.'),
        p('<strong>Chỉ có đúng 1 góc?</strong> Đừng làm công thức. Viên góc đó từng bị vặn lệch, thường là do rớt khối, vì công thức nào cũng xoay từ hai góc trở lên. Cầm chắc khối, vặn riêng viên góc đó cho ô vàng về mặt vàng.'),
        p('Đếm xong, cầm khối cho một góc sai ở phía trước, bên phải. Cách 1 thì góc đó ở tầng trên, Cách 2 thì ở tầng dưới.'))
    },
    body: () => done(p('Cả 6 mặt đều một màu. Chúc mừng, bạn vừa giải xong một khối Rubik!'), figs(fig(goal('xoay-goc'), '', 'yes')),
        p('Xáo lên và làm lại từ đầu. Lần thứ ba, thứ tư là bạn bắt đầu nhớ mà không cần mở bài.'))
      + part(['ly-do', 'Vì sao rối vậy mà khối tự về?'],
        use({ name: 'Cụm xoay góc', moves: TWIST, pic: figs(fig(cube({ state: touched(TWIST) }, 'Các viên bị đổi còn màu, các viên nằm yên màu xám'), 'Có màu: bị đổi. Xám: nằm yên.')),
          de: 'Xoay một góc tại chỗ cho ô vàng lên mặt trên. Phải làm 2 hoặc 4 lần.',
          doi: 'Ở tầng trên, chỉ góc ở phía trước, bên phải. Hai tầng dưới thì có vài viên bị xáo.',
          giu: 'Các viên khác ở tầng trên. Hai tầng dưới bị rối tạm, làm đủ các góc thì tự về.' }),
        p('Cách 2 cũng y như vậy, chỉ là khối bị lật ngược. Sexy Move chỉ đụng một góc của tầng dưới, nên vàng ở đáy thì nó xoay góc vàng.'),
        demo({ start: topCorner(fin), follow: [P.corner], rows: [["R'", 'Kéo cột phải xuống.'], ["D'", 'Gạt tầng dưới (D) qua trái.'], ['R', 'Đẩy cột phải lên.'], ['D', 'Gạt tầng dưới qua phải. Góc đang ở tầng dưới, làm thêm lần nữa nó mới lên lại.']] }),
        p('Cụm này chỉ lấy đúng một viên góc của tầng trên xuống, xoay nó, rồi đưa lên lại. Các viên khác ở tầng trên nằm yên.'),
        p('Mỗi góc cần 2 hoặc 4 lần. Cộng tất cả các góc lại luôn ra 6 hoặc 12 lần, mà cứ đủ 6 lần thì mọi thứ về như cũ. Xong góc cuối cùng cũng là lúc phần bị rối vừa về đủ vòng.'),
        p('Nước U hay D ở giữa để làm gì? Để góc vừa xong đi chỗ khác, góc sai tới thế chỗ. Không xoay mà làm tiếp thì góc vừa xong lại bị xoay hỏng.'))
  };

  globalThis.YELLOW_CROSS = { moves: CROSS, start: line0, keep: crossView, groups: crossGroups(['cong-thang', 'cong-l', 'cong-cham']) };
  globalThis.LESSON_GOALS = GOALS;
  globalThis.BASIC_LESSONS = [lamQuen, dauCongTrang, tang1, tang2, dauCongVang, khopCanh, duaGoc, xoayGoc];
})();
