/* The guided lessons on the front page. One screen = one picture, one short sentence, one thing to do.
   Every state and formula comes from lesson-data.js, so nothing here can drift from the tested lessons. */
const LEARN = (() => {
  const basic = id => METHODS[0].steps.find(s => s.id === id);
  const one = (step, id) => basic(step).cases.find(c => c.id === id);
  const upper = id => METHODS[1].steps.flatMap(s => s.cases).find(c => c.id === id);
  const SEXY = "R U R' U'", CROSS = "F R U R' U' F'";
  const SUNE = upper('sune').moves.join(' '), TPERM = upper('pll-adjacent').moves.join(' '), UPERM = upper('pll-ua').moves.join(' ');

  // Which tiles keep their colour. The rest turn grey before any move, so a followed piece stays coloured while it travels.
  const zeros = k => k.p.filter(v => v === 0).length;
  const centre = k => zeros(k) === 2, edge = k => zeros(k) === 1, corner = k => zeros(k) === 0;
  const at = (k, p) => k.p.join() === p.join();
  const show = (state, keep) => state.map(k => keep(k) ? k : { ...k, c: 'muted' });
  const whiteEdge = state => { const set = new Set(state.filter(k => k.c === 'W' && edge(k)).map(k => k.p.join())); return k => set.has(k.p.join()); };
  const flip = state => state.map(k => ({ ...k, p: [k.p[0], -k.p[1], -k.p[2]], n: [k.n[0], -k.n[1], -k.n[2]] }));
  const S = solved();
  // Tip the cube sideways: the bottom comes up and the front stays in front.
  const tip = state => state.map(k => ({ ...k, p: [-k.p[0], -k.p[1], k.p[2]], n: [-k.n[0], -k.n[1], k.n[2]] }));
  const LEFT = -.65;

  // Goals, bottom to top
  const g = {
    cross: { state: flip(show(S, k => centre(k) || (edge(k) && k.p[1] === -1))) },
    first: { state: show(S, k => centre(k) || k.p[1] === -1) },
    second: { state: show(S, k => centre(k) || k.p[1] < 1) },
    yellowCross: { state: show(S, k => k.p[1] < 1 || (k.n[1] === 1 && !corner(k))) },
    yellowFace: { state: show(S, k => k.p[1] < 1 || k.n[1] === 1) },
    corners: { state: show(S, k => k.p[1] < 1 || k.n[1] === 1 || corner(k)) },
    all: { state: S }
  };

  // 1. Flower and white cross
  const flower = apply(one('white-cross', 'daisy').start, 'R');
  const petals = show(flower, k => centre(k) || whiteEdge(flower)(k));
  const twoPetals = show(flower, k => centre(k) || at(k, [1, 1, 0]) || at(k, [0, 1, -1]) || at(k, [-1, 1, 0]));
  const threePetals = show(flower, k => centre(k) || (k.p[1] === 1 && edge(k) && !at(k, [1, 1, 0])) || at(k, [1, 1, 0]));
  const frontPetals = show(flower, k => centre(k) || at(k, [0, 1, 1]) || at(k, [0, 1, -1]) || at(k, [-1, 1, 0]));
  const lift = {
    midFront: { start: apply(threePetals, "R'"), moves: 'R' },
    midRight: { start: apply(frontPetals, 'F'), moves: "F'" },
    down: { start: apply(frontPetals, 'F2'), moves: 'F2' },
    topOut: { start: apply(twoPetals, "R' F'"), moves: 'F R' },
    lowOut: { start: apply(twoPetals, "R' F"), moves: "F' R" }
  };
  const drop = one('white-cross', 'transfer').start;
  const dropView = show(drop, k => centre(k) || whiteEdge(drop)(k));
  const blocked = show(flower, k => centre(k) || at(k, [1, 1, 0]));

  // 2. White corners
  const cornerRight = one('white-corners', 'corner-1');
  const cornerUp = one('white-corners', 'corner-3');
  const cornerView = (state, p) => show(state, k => centre(k) || (edge(k) && k.p[1] === -1) || at(k, p));
  const cornerStart = cornerView(cornerRight.start, [1, 1, 1]);
  const cornerStuck = cornerView(apply(cornerUp.start, SEXY), [1, -1, 1]);

  // 3. Middle edges
  const mid = { right: one('middle', 'right'), left: one('middle', 'left'), stuck: one('middle', 'eject') };
  const midView = (state, p) => show(state, k => centre(k) || k.p[1] === -1 || at(k, p));
  const midBefore = apply(mid.right.start, "U'");

  // 4 to 7. Top layer
  const crossView = state => show(state, k => k.p[1] < 1 || (k.c === 'Y' && !corner(k)));
  // Seen from above only: the yellow tiles on the sides do not count here.
  const crossTop = state => show(state, k => k.p[1] < 1 || (k.c === 'Y' && k.n[1] === 1 && !corner(k)));
  const up = (...spots) => spots.map(p => [p, U]);
  const faceView = state => show(state, k => k.p[1] < 1 || k.c === 'Y');
  const pairView = state => show(state, k => k.p[1] < 1 || k.n[1] === 1 || corner(k));
  const y = id => one('yellow-cross', id).start;
  const sune = { one: upper('sune').start, none: apply(upper('oll-h').start, 'U'), two: upper('oll-u').start };
  const tStart = upper('pll-adjacent').start, yStart = upper('pll-diagonal').start, uStart = upper('pll-ua').start, zStart = upper('pll-z').start;
  const frontLeft = [-1, 1, 1], frontRight = [1, 1, 1], home = [1, -1, 1], side = [1, 0, 1];
  const F = [0, 0, 1], R = [1, 0, 0], L = [-1, 0, 0], U = [0, 1, 0], B = [0, 0, -1];
  const topFront = [0, 1, 1], topRight = [1, 1, 0], lowFront = [0, -1, 1];

  /* Marks, so a learner never has to guess which piece the words mean:
     point: ring the piece and aim an arrow at it. ring: ring only. same: ring these tiles and join them, they are being compared.
     house: dashed ring on the place a piece has to reach. face: ring a whole side. */

  /* Screen kinds
     look:   pictures and one button
     choose: tap the picture that looks like the cube in your hands
     play:   turn the cube along with the picture, one move at a time */
  return [
    {
      id: 'lam-quen', name: 'Làm quen', goal: { state: show(S, centre) }, how: 'Cách cầm và cách xoay',
      screens: {
        start: { kind: 'look', title: 'Ô chính giữa đứng yên', pics: [{ state: show(S, centre), point: [F] }], text: 'Xoay kiểu gì ô chính giữa cũng không đổi chỗ. Nó tên là ô tâm. Ô tâm màu gì, mặt đó sẽ là màu đó.', next: 'pieces' },
        pieces: { kind: 'look', title: 'Có 2 loại viên cần nhớ', pics: [{ state: show(S, k => at(k, topFront)), point: [topFront], cap: 'Viên cạnh: 2 màu' }, { state: show(S, k => at(k, frontRight)), point: [frontRight], cap: 'Viên góc: 3 màu' }], next: 'hold' },
        hold: { kind: 'look', title: 'Cầm vàng ở trên', pics: [{ state: show(S, k => centre(k) && k.n[1] === 1) }], text: 'Trắng nằm ở dưới đáy. Hầu hết các bài đều cầm như vậy.', next: 'turn' },
        turn: { kind: 'play', title: 'Xoay thử 4 cái', start: S, moves: SEXY, next: 'done', text: 'Bốn cái này tên là Sexy Move. Bạn sẽ dùng nó hoài.' },
        done: { kind: 'end', title: 'Biết xoay rồi đó!', text: 'Làm 4 cái đó đủ 6 lần, khối sẽ trở lại y như lúc đầu. Thử đi.' }
      }
    },
    {
      id: 'dau-cong-trang', name: 'Dấu cộng trắng', goal: g.cross, how: 'Làm bông hoa trước', flipped: true,
      screens: {
        start: { kind: 'look', title: 'Làm bông hoa trước', pics: [{ state: petals }], text: 'Vàng ở giữa, 4 cánh trắng xung quanh. Mấy ô màu xám chưa cần nhìn.', next: 'where' },
        where: {
          kind: 'choose', title: 'Tìm một viên cạnh trắng. Nó giống hình nào?', options: [
            { pic: { state: lift.midFront.start, point: [side] }, label: 'Ở giữa, trắng quay ra trước', to: 'room1' },
            { pic: { state: lift.midRight.start, point: [side] }, label: 'Ở giữa, trắng quay qua phải', to: 'room2' },
            { pic: { state: tip(lift.down.start), point: [topFront] }, label: 'Ở dưới đáy (hình lật đáy lên)', to: 'room3' },
            { pic: { state: lift.topOut.start, point: [topFront] }, label: 'Ở tầng trên, trắng quay ra trước', to: 'topOut' },
            { pic: { state: lift.lowOut.start, point: [lowFront] }, label: 'Ở tầng dưới, trắng quay ra trước', to: 'lowOut' },
            { pic: { state: petals }, label: 'Đủ 4 cánh rồi', to: 'match' }]
        },
        room1: { kind: 'look', title: 'Chừa chỗ cho cánh hoa', pics: [{ state: blocked, point: [topRight], tag: 'no', cap: 'Có cánh rồi' }, { state: apply(blocked, "U'"), point: [topRight], tag: 'ok', cap: 'Trống' }], text: 'Bên phải có cánh trắng rồi thì xoay tầng trên cho nó né ra.', next: 'midFront' },
        room2: { kind: 'look', title: 'Chừa chỗ cho cánh hoa', pics: [{ state: apply(blocked, 'U'), point: [topFront], tag: 'no', cap: 'Có cánh rồi' }, { state: blocked, point: [topFront], tag: 'ok', cap: 'Trống' }], text: 'Phía trước có cánh trắng rồi thì xoay tầng trên cho nó né ra.', next: 'midRight' },
        room3: { kind: 'look', title: 'Chừa chỗ cho cánh hoa', pics: [{ state: apply(blocked, 'U'), point: [topFront], tag: 'no', cap: 'Có cánh rồi' }, { state: blocked, point: [topFront], tag: 'ok', cap: 'Trống' }], text: 'Phía trước có cánh trắng rồi thì xoay tầng trên cho nó né ra.', next: 'down' },
        midFront: { kind: 'play', title: 'Đưa nó lên', ...lift.midFront, follow: side, next: 'where' },
        midRight: { kind: 'play', title: 'Đưa nó lên', ...lift.midRight, follow: side, next: 'where' },
        down: { kind: 'play', title: 'Đưa nó lên', ...lift.down, follow: lowFront, next: 'where' },
        topOut: { kind: 'play', title: 'Xoay 2 cái', ...lift.topOut, follow: topFront, next: 'where', text: 'Trước cái thứ hai, bên phải có cánh trắng thì xoay tầng trên cho nó né ra.' },
        lowOut: { kind: 'play', title: 'Xoay 2 cái', ...lift.lowOut, follow: lowFront, next: 'where', text: 'Trước cái thứ nhất, phía trước phải trống. Trước cái thứ hai, bên phải phải trống. Có cánh trắng thì xoay tầng trên cho nó né ra.' },
        match: { kind: 'look', title: 'Xoay tầng trên cho giống màu', arrow: true, pics: [{ state: dropView, same: [[topFront, F], [F, F]], tag: 'no', cap: 'Khác màu ô tâm' }, { state: apply(dropView, 'U'), same: [[topFront, F], [F, F]], tag: 'ok', cap: 'Giống màu ô tâm' }], text: 'Nhìn màu ở mặt trước của cánh hoa, so với ô tâm bên dưới.', next: 'drop' },
        drop: { kind: 'play', title: 'Xoay mặt trước 2 cái', start: apply(dropView, 'U'), moves: 'F2', follow: topFront, next: 'more', text: 'Cánh hoa chạy xuống đáy, gặp ô tâm trắng.' },
        more: {
          kind: 'choose', title: 'Giờ khối của bạn ra sao?', options: [
            { pic: { state: apply(dropView, 'U F2'), ring: [topRight] }, label: 'Còn cánh hoa ở trên', to: 'match' },
            { pic: g.cross, label: 'Lật lên thấy dấu cộng trắng, mặt bên khớp màu', to: 'done' },
            { label: 'Có dấu cộng mà mặt bên bị lệch màu', to: 'fix' }]
        },
        fix: { kind: 'play', title: 'Mặt nào lệch thì xoay mặt đó 2 cái', start: apply(dropView, 'F2'), moves: 'F2', follow: lowFront, next: 'match', text: 'Cánh hoa lên lại. Đưa hết cánh lệch lên rồi mới đi tiếp.' },
        done: { kind: 'end', title: 'Có dấu cộng trắng rồi!' }
      }
    },
    {
      id: 'tang-1', name: 'Tầng 1', goal: g.first, how: 'Lắp 4 góc trắng',
      screens: {
        start: { kind: 'look', title: 'Tìm góc có màu trắng ở tầng trên', pics: [{ state: cornerView(cornerRight.start, frontLeft), point: [frontLeft], tag: 'no', cap: 'Không có trắng' }, { state: cornerStart, point: [frontRight], tag: 'ok', cap: 'Có trắng, lấy viên này' }], text: 'Cầm trắng ở dưới đáy. Không thấy góc trắng nào ở trên thì cứ bấm Tiếp.', next: 'which' },
        which: {
          kind: 'choose', title: 'Có góc trắng ở tầng trên không?', options: [
            { pic: { state: cornerStart, point: [frontRight] }, label: 'Có', to: 'home' },
            { pic: { state: cornerStuck, point: [home] }, label: 'Không. Có góc nằm sai ở dưới', to: 'stuck' },
            { pic: g.first, label: 'Không. Tầng 1 kín hết rồi', to: 'done' }]
        },
        home: { kind: 'look', title: 'Đưa góc tới ngay trên nhà của nó', arrow: true, pics: [{ state: apply(cornerStart, 'U'), point: [frontLeft], house: [home], tag: 'no', cap: 'Chưa tới' }, { state: cornerStart, point: [frontRight], house: [home], tag: 'ok', cap: 'Nhà nằm ngay dưới' }], text: 'Góc trắng, xanh lá, đỏ thì nhà nằm giữa mặt xanh lá và mặt đỏ, chỗ vẽ nét đứt. Cầm nhà ở phía trước, bên phải.', next: 'go' },
        go: { kind: 'play', title: 'Làm Sexy Move', start: cornerStart, moves: SEXY, follow: frontRight, next: 'check' },
        check: {
          kind: 'choose', title: 'Góc vô nhà chưa?', options: [
            { pic: { state: apply(cornerStart, SEXY), point: [home] }, label: 'Vô rồi, trắng nằm dưới đáy', to: 'which' },
            { pic: { state: cornerStuck, point: [home] }, label: 'Chưa', to: 'go', note: 'Bình thường. Làm lại, nhiều nhất 5 lần là vô.' }]
        },
        stuck: { kind: 'play', title: 'Kéo góc sai lên trên', start: cornerStuck, moves: SEXY, follow: home, next: 'which', text: 'Cầm góc sai ở phía trước, bên phải rồi làm Sexy Move 1 lần.' },
        done: { kind: 'end', title: 'Xong tầng 1!' }
      }
    },
    {
      id: 'tang-2', name: 'Tầng 2', goal: g.second, how: 'Lắp 4 cạnh không có vàng',
      screens: {
        start: { kind: 'look', title: 'Tìm cạnh không có màu vàng', pics: [{ state: midView(midBefore, topFront), point: [topFront], tag: 'no', cap: 'Có vàng, bỏ qua' }, { state: midView(midBefore, topRight), point: [topRight], tag: 'ok', cap: 'Lấy viên này' }], text: 'Chỉ tìm ở tầng trên.', next: 'which' },
        which: {
          kind: 'choose', title: 'Có viên nào như vậy không?', options: [
            { pic: { state: midView(midBefore, topRight), point: [topRight] }, label: 'Có', to: 'match' },
            { pic: { state: midView(mid.stuck.start, side), point: [side] }, label: 'Không. Có viên nằm sai ở giữa', to: 'stuck' },
            { pic: g.second, label: 'Không. Tầng 2 kín hết rồi', to: 'done' }]
        },
        match: { kind: 'look', title: 'Xoay tầng trên cho giống màu', arrow: true, pics: [{ state: midView(midBefore, topRight), same: [[topRight, R], [R, R]], tag: 'no', cap: 'Xanh lá trên đỏ' }, { state: midView(mid.right.start, topFront), same: [[topFront, F], [F, F]], tag: 'ok', cap: 'Xanh lá trên xanh lá' }], text: 'Khớp rồi thì cầm mặt đó ở phía trước.', next: 'side' },
        side: {
          kind: 'choose', title: 'Màu ở trên đỉnh giống bên nào?', options: [
            { pic: { state: midView(mid.right.start, topFront), same: [[topFront, U], [R, R]] }, label: 'Giống bên phải', to: 'right' },
            { pic: { state: midView(mid.left.start, topFront), same: [[topFront, U], [L, L]], yaw: LEFT }, label: 'Giống bên trái', to: 'left' }]
        },
        right: { kind: 'play', title: 'Đưa cạnh qua phải', start: midView(mid.right.start, [0, 1, 1]), moves: mid.right.moves.join(' '), follow: topFront, next: 'which' },
        left: { kind: 'play', title: 'Đưa cạnh qua trái', start: midView(mid.left.start, [0, 1, 1]), moves: mid.left.moves.join(' '), follow: topFront, yaw: LEFT, next: 'which' },
        stuck: { kind: 'play', title: 'Kéo viên sai lên trên', start: midView(mid.stuck.start, [1, 0, 1]), moves: mid.stuck.moves.join(' '), follow: side, next: 'which', text: 'Cầm viên sai ở phía trước, bên phải. Làm hết 8 cái, nó sẽ lên tầng trên.' },
        done: { kind: 'end', title: 'Xong tầng 2!' }
      }
    },
    {
      id: 'dau-cong-vang', name: 'Dấu cộng vàng', goal: g.yellowCross, how: 'Một công thức, làm tới khi có dấu cộng',
      screens: {
        start: {
          kind: 'choose', title: 'Mặt trên giống hình nào?', text: 'Chỉ nhìn 4 ô sát ô tâm vàng. Bỏ qua 4 góc.', options: [
            { pic: { state: crossTop(y('dot')), tiles: up(U) }, label: 'Chỉ có 1 chấm', to: 'dot' },
            { pic: { state: crossTop(y('L')), tiles: up(U, [0, 1, -1], [-1, 1, 0]) }, label: 'Chữ L', to: 'holdL' },
            { pic: { state: crossTop(y('line')), tiles: up(U, topRight, [-1, 1, 0]) }, label: 'Đường thẳng', to: 'holdLine' },
            { pic: { ...g.yellowCross, tiles: up(U, topRight, topFront, [0, 1, -1], [-1, 1, 0]) }, label: 'Có dấu cộng rồi', to: 'done' }]
        },
        dot: { kind: 'play', title: 'Làm 1 lần', start: crossView(y('dot')), moves: CROSS, next: 'start' },
        holdL: { kind: 'look', title: 'Xoay tầng trên cho giống hình', pics: [{ state: crossTop(y('L')), tiles: up(U, [0, 1, -1], [-1, 1, 0]) }], text: 'Hai ô vàng nằm ở phía sau và bên trái.', button: 'Giống rồi', next: 'playL' },
        playL: { kind: 'play', title: 'Làm 1 lần', start: crossView(y('L')), moves: CROSS, next: 'start' },
        holdLine: { kind: 'look', title: 'Xoay tầng trên cho giống hình', pics: [{ state: crossTop(y('line')), tiles: up(U, topRight, [-1, 1, 0]) }], text: 'Đường vàng nằm ngang, từ trái qua phải.', button: 'Giống rồi', next: 'playLine' },
        playLine: { kind: 'play', title: 'Làm 1 lần', start: crossView(y('line')), moves: CROSS, next: 'start' },
        done: { kind: 'end', title: 'Có dấu cộng vàng rồi!' }
      }
    },
    {
      id: 'mat-vang', name: 'Mặt vàng', goal: g.yellowFace, how: 'Sune',
      screens: {
        start: {
          kind: 'choose', title: 'Mặt trên có mấy góc vàng?', text: 'Chỉ đếm góc có ô vàng nằm trên cùng.', options: [
            { pic: { state: faceView(sune.one), tiles: up(frontLeft) }, label: '1 góc', to: 'holdOne' },
            { pic: { state: faceView(sune.none) }, label: 'Không có góc nào', to: 'holdNone' },
            { pic: { state: faceView(sune.two), tiles: up([-1, 1, -1], [1, 1, -1]) }, label: '2 góc', to: 'holdTwo' },
            { pic: g.yellowFace, label: 'Vàng hết rồi', to: 'done' }]
        },
        holdOne: { kind: 'look', title: 'Xoay tầng trên cho góc được khoanh giống hình', pics: [{ state: faceView(sune.one), point: [frontLeft] }], text: 'Góc vàng nằm phía trước, bên trái.', button: 'Giống rồi', next: 'playOne' },
        holdNone: { kind: 'look', title: 'Xoay tầng trên cho góc được khoanh giống hình', pics: [{ state: faceView(sune.none), point: [frontLeft], yaw: LEFT }], text: 'Góc phía trước, bên trái có ô vàng quay qua trái. Hình này nhìn từ bên trái.', button: 'Giống rồi', next: 'playNone' },
        holdTwo: { kind: 'look', title: 'Xoay tầng trên cho góc được khoanh giống hình', pics: [{ state: faceView(sune.two), point: [frontLeft] }], text: 'Góc phía trước, bên trái có ô vàng quay ra trước.', button: 'Giống rồi', next: 'playTwo' },
        playOne: { kind: 'play', title: 'Làm Sune 1 lần', start: faceView(sune.one), moves: SUNE, next: 'start' },
        playNone: { kind: 'play', title: 'Làm Sune 1 lần', start: faceView(sune.none), moves: SUNE, next: 'start' },
        playTwo: { kind: 'play', title: 'Làm Sune 1 lần', start: faceView(sune.two), moves: SUNE, next: 'start' },
        done: { kind: 'end', title: 'Mặt trên vàng hết rồi!' }
      }
    },
    {
      id: 'xep-goc', name: 'Xếp góc', goal: g.corners, how: 'T-perm',
      screens: {
        start: { kind: 'look', title: 'Nhìn 2 ô ở hai đầu hàng trên', pics: [{ state: pairView(tStart), same: [[frontLeft, L], [[-1, 1, -1], L]], yaw: LEFT, tag: 'ok', cap: 'Mặt bên trái: hai đầu giống nhau' }, { state: pairView(tStart), same: [[frontRight, R], [[1, 1, -1], R]], tag: 'no', cap: 'Mặt bên phải: hai đầu khác nhau' }], text: 'Bỏ qua ô nằm giữa. Xoay khối, xem đủ 4 mặt bên.', next: 'count' },
        count: {
          kind: 'choose', title: 'Mấy mặt có hai đầu giống nhau?', options: [
            { pic: { state: pairView(tStart), same: [[frontLeft, L], [[-1, 1, -1], L]], yaw: LEFT }, label: '1 mặt', to: 'hold' },
            { pic: { state: pairView(yStart), same: [[frontRight, R], [[1, 1, -1], R]] }, label: 'Không mặt nào', to: 'any' },
            { pic: { ...g.corners, tiles: [[frontLeft, F], [frontRight, F], [frontRight, R], [[1, 1, -1], R]] }, label: 'Cả 4 mặt', to: 'done' }]
        },
        hold: { kind: 'look', title: 'Đưa mặt đó qua bên trái', pics: [{ state: pairView(tStart), same: [[frontLeft, L], [[-1, 1, -1], L]], yaw: LEFT }], text: 'Xoay cả khối, vàng vẫn ở trên. Hình này nhìn từ bên trái.', button: 'Cầm xong rồi', next: 'play' },
        play: { kind: 'play', title: 'Làm T-perm 1 lần', start: pairView(tStart), moves: TPERM, next: 'count' },
        any: { kind: 'play', title: 'Cầm sao cũng được, làm T-perm', start: pairView(yStart), moves: TPERM, next: 'count' },
        done: { kind: 'end', title: 'Góc đúng hết rồi!' }
      }
    },
    {
      id: 'xep-canh', name: 'Xếp cạnh', goal: g.all, how: 'U-perm',
      screens: {
        start: { kind: 'look', title: 'Xoay tầng trên cho khớp màu', arrow: true, pics: [{ state: apply(uStart, 'U'), same: [[frontLeft, F], [frontRight, F], [F, F]], tag: 'no', cap: 'Lệch màu' }, { state: uStart, same: [[frontLeft, F], [frontRight, F], [F, F]], tag: 'ok', cap: 'Hai đầu giống ô tâm' }], next: 'count' },
        count: {
          kind: 'choose', title: 'Có mặt bên nào kín một màu chưa?', text: 'Xoay khối, xem đủ 4 mặt bên.', options: [
            { pic: { state: uStart, face: B, yaw: Math.PI + .65 }, label: 'Có 1 mặt', to: 'hold' },
            { pic: { state: zStart }, label: 'Chưa có mặt nào', to: 'any' },
            { pic: g.all, label: 'Kín hết!', to: 'done' }]
        },
        hold: { kind: 'look', title: 'Đưa mặt kín màu ra phía sau', arrow: true, pics: [{ state: uStart, face: B, yaw: Math.PI + .65, cap: 'Mặt kín màu' }, { state: uStart, cap: 'Giờ nó nằm sau lưng' }], text: 'Xoay cả khối, vàng vẫn ở trên.', button: 'Cầm xong rồi', next: 'play' },
        play: { kind: 'play', title: 'Làm U-perm 1 lần', start: uStart, moves: UPERM, next: 'count', text: 'Làm xong mà chưa kín hết thì làm thêm 1 lần nữa.' },
        any: { kind: 'play', title: 'Cầm sao cũng được, làm U-perm', start: zStart, moves: UPERM, next: 'count' },
        done: { kind: 'end', title: 'Bạn giải xong Rubik rồi!', win: true }
      }
    }
  ];
})();
