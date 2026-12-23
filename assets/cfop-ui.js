function renderF2LCheckpoints(container, step, example, onJump) {
  container.replaceChildren();
  if (step.id !== 'f2l') return;

  const checkpoints = [
    [0, 'Ban đầu'],
    ...(example.leadLength ? [[example.leadLength, 'Thành trường hợp dễ']] : []),
    [example.moves.length, 'Đã lắp']
  ];
  for (const [turn, label] of checkpoints) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.turn = String(turn);
    button.textContent = label;
    button.addEventListener('click', () => onJump(turn));
    container.append(button);
  }
}

function cfopMatchMap(state) {
  const rows = [
    ['Trước', [0, 0, 1], [-1, 0, 1]],
    ['Phải', [1, 0, 0], [1, 0, -1]],
    ['Sau', [0, 0, -1], [1, 0, -1]],
    ['Trái', [-1, 0, 0], [-1, 0, 1]]
  ];
  const tile = (state, position, direction) => {
    const color = sticker(state, position, direction);
    return `<span class="cfop-tile" style="--tile:${COL[color]}" role="img" aria-label="${COLORS_VN[color]}"></span>`;
  };

  const top = Array.from({ length: 9 }, (_, index) =>
    tile(state, [index % 3 - 1, 1, Math.floor(index / 3) - 1], [0, 1, 0])).join('');
  const sides = rows.map(([label, face, first]) => {
    const last = [2 * face[0] - first[0], 1, 2 * face[2] - first[2]];
    const upper = [[first[0], 1, first[2]], [face[0], 1, face[2]], last];
    return `<div><strong>${label}</strong><div class="cfop-tiles">${upper.map(p => tile(state, p, face)).join('')}${tile(state, face, face)}</div></div>`;
  }).join('');
  return `<div class="cfop-match"><div><strong>Mặt trên</strong><div class="cfop-tiles">${top}</div><small>Mép dưới của hình là mặt trước (F).</small></div>
    <div><strong>Bốn mặt bên</strong><div class="cfop-side-rows">${sides}</div><small>Ô nằm dưới mỗi hàng là ô tâm của mặt đó.</small></div></div>`;
}

const f2lReadingLinks = `<p>Đọc thêm <a href="https://kubixel.com/en/academy/speedcuber/intuitive-f2l" target="_blank" rel="noopener">F2L trực giác có hình minh họa</a> hoặc xem <a href="https://www.youtube.com/watch?v=Ar_Zit1VLG0" target="_blank" rel="noopener">F2L trong 6 phút của J Perm</a>.</p>`;

function f2lHeading(sample) {
  if (sample.pattern === 'basic') return sample.label;
  return { right: 'Trắng bên phải', front: 'Trắng phía trước', up: 'Trắng trên đỉnh' }[sample.facing] + ' · ' + sample.label[0].toLowerCase() + sample.label.slice(1);
}

function f2lDiagram(step, sample, state, turn, only = '') {
  const marks = focusFor(step, sample, state, turn);
  // Colour only the pair (and the centres it must match); everything else is grey.
  const tiles = state.map(tile => {
    const kind = marks.get(tile.p.join(','));
    const edgeOnly = only === 'edge-centre';
    const centre = (!only || edgeOnly) && tile.p.filter(v => v === 0).length === 2;
    return centre || (kind && (!only || only === kind || (edgeOnly && kind === 'neutral'))) ? tile : { ...tile, c: 'muted' };
  });
  const destination = only ? new Map() : marks;
  const yaw = sample.slot === 'left' ? -.65 : .65;
  return `<svg class="f2l-diagram" viewBox="50 13 240 254" aria-hidden="true">${cubeMarkup(tiles, yaw, .79, null, destination)}</svg>`;
}

// One row per move: picture after the move, the move, one short sentence.
function f2lRows(step, sample) {
  return `<div class="move-rows">${sample.cues.map((line, i) => {
    const turn = i + 1, state = apply(sample.start, sample.moves.slice(0, turn));
    return `<div class="move-row${i === sample.leadLength && i ? ' move-row--next' : ''}">${f2lDiagram(step, sample, state, turn)}<div><code>${esc(displayTurn(sample.moves[i]))}</code><p>${esc(line)}</p></div></div>`;
  }).join('')}</div>`;
}

// Three questions, one answer each, always lead to exactly one of the 24 cases.
function f2lPicker(step, sample) {
  const find = (facing, edge, centre) => step.cases.findIndex(c => c.facing === facing && c.edge === edge && c.centre === centre);
  const group = (title, name, options, now, target, only) => `<fieldset class="f2l-question"><legend>${title}</legend>
    <div class="f2l-options">${options.map(([value, label]) => {
      const index = target(value), option = step.cases[index];
      return `<button type="button" data-f2l-pick="${index}" data-question="${name}" aria-pressed="${value === now}">${f2lDiagram(step, option, option.start, 0, only)}<span>${label}</span></button>`;
    }).join('')}</div></fieldset>`;
  return group('1. Ô trắng của góc nằm ở đâu?', 'facing', Object.entries(F2L_FACING), sample.facing, v => find(v, sample.edge, sample.centre), 'target')
    + group('2. Viên cạnh đi chung với nó nằm ở đâu?', 'edge', Object.entries(F2L_EDGE), sample.edge, v => find(sample.facing, v, sample.centre), 'neutral')
    + group('3. Màu trên đỉnh của viên cạnh giống mặt nào?', 'centre', Object.entries(F2L_CENTRE), sample.centre, v => find(sample.facing, sample.edge, v), 'edge-centre');
}

function f2lStuckState(kind) {
  // Undo R U R' from a state where both pieces are already in the top layer.
  return apply(f2lStuckGoal(kind), inverse("R U R'"));
}

function f2lStuckGoal(kind) {
  const wanted = kind === 'edge' ? s => f2lPieces(s).edge.p.join() === '1,0,1' && f2lPieces(s).corner.p[1] === 1
    : s => f2lPieces(s).corner.p.join() === '1,-1,1' && f2lPieces(s).edge.p[1] === 1;
  const both = METHODS.find(m => m.id === 'cfop').steps.find(s => s.id === 'f2l').cases;
  for (const c of both) for (const u of ['', 'U', 'U2', "U'"]) {
    const top = u ? apply(c.start, u) : c.start;
    if (wanted(apply(top, inverse("R U R'")))) return top;
  }
  return both[0].start;
}

function f2lGuideIntro(step, sample) {
  const text = value => emphasizeCubeDirections(value, esc);
  const first = step.cases.find(c => c.id === 'f2l-basic-1');
  const basics = step.cases.filter(c => c.pattern === 'basic');
  const lead = sample.moves.slice(0, sample.leadLength).join(' '), base = F2L_BASICS[sample.basic].moves;
  return `<section class="f2l-explain"><h2>Tìm hai viên đi chung</h2>
      <p>${text('Cầm mặt trắng ở dưới. Tìm ở tầng trên (U) một góc có màu trắng.')}</p>
      <div class="f2l-find"><figure>${f2lDiagram(step, first, first.start, 0, 'target')}<figcaption>Góc trắng, xanh lá, đỏ</figcaption></figure><figure>${f2lDiagram(step, first, first.start, 0)}<figcaption>Thêm viên cạnh xanh lá, đỏ</figcaption></figure></div>
      <p>Góc trong hình có trắng, xanh lá và đỏ. Vậy nó đi chung với viên cạnh <strong>xanh lá, đỏ</strong>. Khối của bạn có thể là hai màu khác, cách tìm vẫn vậy.</p>
      <p>${text('Xoay cả khối để hai mặt có hai màu đó nằm ở phía trước và bên phải. Cặp sẽ vào chỗ nằm giữa hai mặt này, ở hai tầng dưới.')} Bài này gọi đó là <strong>chỗ trống</strong>, vì cặp đúng chưa nằm ở đó, dù đang có viên khác.</p>
      <p>${text('Cuối cùng, xoay tầng trên (U) để đưa góc về phía trước, bên phải, ngay trên chỗ trống.')}</p></section>
    <section class="f2l-explain" id="f2lFinder"><h2>Nhìn khối trên tay và trả lời</h2>${f2lPicker(step, sample)}</section>
    <section class="f2l-explain" id="f2lResult"><h2>Làm như sau</h2>
      <p>${sample.leadLength ? `Chưa ghép được ngay. Xoay <strong>${sample.leadLength} nước đầu</strong> để thành trường hợp dễ, rồi làm tiếp <strong>${split(base).length} nước</strong>.` : `Đây là một trong bốn trường hợp dễ nhất, chỉ ${sample.moves.length} nước.`}</p>
      <div class="f2l-start">${f2lDiagram(step, sample, sample.start, 0)}<p>Lúc chưa xoay. Hai viên trên khối của bạn phải nằm đúng vị trí như hình, màu có thể khác.</p></div>
      ${f2lRows(step, sample)}
      <p class="f2l-formula">${lead ? `<code>${esc(displayTurn(lead))}</code> <span>rồi</span> ` : ''}<code>${esc(displayTurn(base))}</code></p>
      <button type="button" class="f2l-practice-action" data-f2l-practice>Thực hành trường hợp này →</button></section>
    <section class="f2l-explain" id="f2lBasics"><h2>Bốn trường hợp dễ nhất</h2>
      <p>${F2L_PATTERNS.basic.rule}</p>
      <div class="f2l-basic-grid">${basics.map(c => `<button type="button" data-f2l-go="${step.cases.indexOf(c)}" aria-pressed="${c === sample}">${f2lDiagram(step, c, c.start, 0)}<strong>${F2L_BASICS[c.basic].title}</strong><span>${F2L_BASICS[c.basic].note}</span><code>${esc(displayTurn(F2L_BASICS[c.basic].moves))}</code></button>`).join('')}</div></section>
    <section class="f2l-explain"><h2>Không thấy viên cần tìm ở tầng trên?</h2>
      <p>${text("Nó đang kẹt ở dưới. Xem 4 chỗ ở hai tầng dưới: chỗ nào có viên góc hoặc viên cạnh khác màu với ô tâm là chưa xong. Xoay cả khối để chỗ đó nằm ở phía trước, bên phải. Làm R U R' là nó lên tầng trên. Rồi tìm lại từ đầu.")}</p>
      <div class="f2l-find"><figure>${f2lDiagram(step, first, f2lStuckState('edge'), 0)}<figcaption>Viên cạnh bị kẹt</figcaption></figure><figure>${f2lDiagram(step, first, f2lStuckState('corner'), 0)}<figcaption>Góc bị kẹt</figcaption></figure></div>
      <p>${text("Nếu viên đi chung với nó đang ở tầng trên (U), xem chỗ của viên đó trước. Là góc và nằm ngay trên chỗ kẹt, hoặc là viên cạnh và nằm ở phía sau, thì xoay U một nước rồi mới làm R U R'. Không thì viên này lên, viên kia lại bị đẩy xuống.")}</p></section>`;
}

// 3D samples: colour the pieces of this step and the six centres, grey out everything else.
function focusCube(step, sample, state, turn) {
  if (step.id === 'intro' || isSolved(state)) return state;
  const keep = new Set(focusFor(step, sample, state, turn).keys());
  if (step.id === 'white-cross') [...topEdges, ...bottomEdges].forEach(p => { if (cubie(state, p).some(k => k.c === 'W')) keep.add(p.join()); });
  if (step.id === 'finish' || step.id === 'yellow-corners') topCorners.forEach(p => keep.add(p.join()));
  return state.map(k => keep.has(k.p.join()) || k.p.filter(v => v === 0).length === 2 ? k : { ...k, c: 'muted' });
}

const PICTURE_NOTES = {
  left: 'Hình này nhìn từ bên trái. Mặt trước (F) là mặt xanh lá.',
  'pll-adjacent': 'Hình này nhìn từ bên trái. Mặt trước (F) là mặt xanh lá. Dấu ★ là hai góc có 2 ô cùng màu, trong hình là màu cam.',
  'pll-diagonal': 'Dấu ★ là hai góc cần so ở mặt trước (F). Trong hình, một ô xanh lá, một ô xanh dương, không cùng màu.'
};

// Lessons whose formula also has a card on cong-thuc.html.
const MEMORISE = ['sune', 'antisune', 'pll-adjacent', 'pll-diagonal', 'pll-ua', 'pll-ub'];
const memoriseLink = sample => MEMORISE.includes(sample.id)
  ? `<p class="memorise-link"><a href="cong-thuc.html#${sample.id}">Học thuộc công thức này</a></p>` : '';

function stepPicture(step, sample, turn) {
  const state = apply(sample.start, sample.moves.slice(0, turn));
  if (step.id === 'yellow-cross') return topDiagram(state, 'yellow-edges');
  if (step.id === 'cfop-oll') return topDiagram(state, 'yellow-corners');
  const end = turn === sample.moves.length;
  let marks = new Map(), yaw = .65, pitch = .5, tiles = state;
  if (step.id === 'cfop-pll-corners') {
    pitch = .4;
    if (sample.id === 'pll-adjacent') yaw = -.65;
    if (!turn) (sample.id === 'pll-adjacent' ? [[-1, 1, 1], [-1, 1, -1]] : [[1, 1, 1], [-1, 1, 1]]).forEach(p => marks.set(p.join(), 'target'));
  } else {
    tiles = focusCube(step, sample, state, turn);
    if (step.id === 'yellow-corners') marks = new Map([...focusFor(step, sample, state, turn)].filter(([, kind]) => kind === 'ok'));
    if (step.id === 'middle' && sample.id === 'left') yaw = -.65;
    // Learners flip the cube to check the white side, so the picture is flipped too.
    if (sample.id === 'transfer' && end || sample.id === 'cross-goal') tiles = tiles.map(k => ({ ...k, p: [k.p[0], -k.p[1], -k.p[2]], n: [k.n[0], -k.n[1], -k.n[2]] }));
  }
  return `<svg class="f2l-diagram" viewBox="50 13 240 254" aria-hidden="true">${cubeMarkup(tiles, yaw, pitch, null, marks)}</svg>`;
}

// One-glance table: count yellow corners on top, then check one place.
const OLL_FINDER=[
  ['Mặt trên không có góc vàng nào','Tìm mặt bên có 2 ô vàng ở hai đầu hàng trên. Có mấy mặt như vậy?',[['oll-h','2 mặt, đối diện nhau'],['oll-pi','Chỉ 1 mặt']]],
  ['Mặt trên có 1 góc vàng','Xoay tầng trên (U) để đưa góc đó về gần bạn, bên trái. Rồi nhìn góc có viền: ô vàng nằm ở mặt nào?',[['sune','Ở mặt trước (F)'],['antisune','Ở mặt phải (R)']]],
  ['Mặt trên có 2 góc vàng','Hai góc nằm chéo hay cạnh nhau? Nếu cạnh nhau, xoay tầng trên (U) để đưa cả hai ra phía sau, rồi nhìn 2 góc có viền.',[['oll-diagonal','Nằm chéo nhau'],['oll-u','Cạnh nhau, 2 ô vàng cùng ở mặt trước (F)'],['oll-t','Cạnh nhau, 1 ô vàng ở mặt trái (L), 1 ô ở mặt phải (R)']]]
];
function ollFinder(cases, sample) {
  return '<section class="f2l-explain oll-finder" id="stepFinder"><h2>Mặt trên có mấy góc vàng?</h2><p>Hình nhìn từ trên xuống, mặt trước (F) ở phía dưới hình. Ô vàng vẽ ngoài khung vuông là ô vàng nằm ở mặt bên.</p>'
    +OLL_FINDER.map(([title,ask,items])=>'<div class="oll-finder-group"><h3>'+esc(title)+'</h3><p>'+esc(ask)+'</p><div class="oll-finder-grid">'+items.map(([id,text])=>{const c=cases.find(k=>k.id===id);return '<button type="button" data-f2l-go="'+cases.indexOf(c)+'" aria-pressed="'+(c===sample)+'">'+topDiagram(apply(c.start,c.spot.turn),'yellow-corners',c.spot.look)+'<span>'+esc(text)+'</span></button>'}).join('')+'</div></div>').join('')+'</section>';
}

// The one article shape for every step: Chuẩn bị, question, Làm như sau, Xong chưa.
function stepGuide(step, sample) {
  const text = value => emphasizeCubeDirections(value, esc);
  const total = sample.moves.length, rounds = sample.groups?.length > 1 ? sample.groups : null;
  const note = FORMULA_PATTERNS[sample.formula]?.note;
  const showFormula = total > 0 && sample.id !== 'daisy' && sample.id !== 'transfer';
  const rows = rounds ? `<div class="move-rows">${rounds.map((g, i) => {
    const to = rounds[i + 1]?.at ?? total;
    return `<div class="move-row">${stepPicture(step, sample, to)}<div><code>${esc(displayTurn(sample.moves.slice(g.at, to).join(' ')))}</code><p>${esc(g.label)}</p></div></div>`;
  }).join('')}</div>` : '';
  return `${step.prep?.length ? `<section class="f2l-explain"><h2>Chuẩn bị</h2><ol>${step.prep.map(line => `<li>${text(line)}</li>`).join('')}</ol></section>` : ''}
    ${step.id === 'cfop-oll' ? ollFinder(step.cases, sample) : step.cases.length > 1 ? `<section class="f2l-explain" id="stepFinder"><h2>${esc(step.ask)}</h2><div class="f2l-options f2l-options--wide">${step.cases.map((c, i) =>
      `<button type="button" data-f2l-go="${i}" aria-pressed="${c === sample}">${stepPicture(step, c, 0)}<span>${esc(c.label)}</span></button>`).join('')}</div></section>` : ''}
    <section class="f2l-explain" id="f2lResult"><h2>${total ? 'Làm như sau' : 'Kiểm tra'}</h2>
      ${step.cases.length > 1 ? `<p class="case-name">${esc(sample.label)}</p>` : ''}
      <div class="f2l-start">${stepPicture(step, sample, 0)}<p>${text(sample.setup)}</p></div>${PICTURE_NOTES[sample.id] ? `<p class="picture-note">${text(PICTURE_NOTES[sample.id])}</p>` : ''}
      ${sample.steps.length > 1 ? `<ol>${sample.steps.map(line => `<li>${text(line)}</li>`).join('')}</ol>` : sample.steps.length ? `<p>${text(sample.steps[0])}</p>` : ''}
      ${showFormula ? `<p class="f2l-formula">${formulaPatternHTML(sample.formula, esc, true)}</p>${note ? `<p><strong>Mẹo nhớ:</strong> ${esc(note)}</p>` : ''}${memoriseLink(sample)}` : ''}
      ${rows ? `<h3>Khối sẽ thay đổi như sau</h3>${rows}` : ''}
      ${total ? '<button type="button" class="f2l-practice-action" data-f2l-practice>Thực hành trường hợp này →</button>' : ''}</section>
    ${total ? `<section class="f2l-explain"><h2>Xong chưa?</h2><div class="f2l-start">${stepPicture(step, sample, total)}<p>${text(sample.result)}</p></div>${sample.tip ? `<p>${text(sample.tip)}</p>` : ''}</section>` : ''}`;
}

// Last step: find the finished side, hide it at the back, then read one tile.
const EDGE_FINDER = [
  ['Có 1 mặt bên đã kín một màu', 'Xoay cả khối để đưa mặt đó ra phía sau (B), khuất khỏi mắt bạn. Giờ nhìn ô lạc màu ở mặt trước (F). Nó cùng màu với mặt nào?', [['pll-ua', 'Mặt phải (R)'], ['pll-ub', 'Mặt trái (L)']]],
  ['Chưa mặt bên nào kín một màu', 'Cầm mặt nào ở phía trước cũng được. Nhìn ô lạc màu ở mặt trước (F). Nó cùng màu với mặt nào?', [['pll-h', 'Mặt sau (B)'], ['pll-z', 'Mặt phải (R)']]]
];

function edgeCube(sample, done = false) {
  const state = done ? apply(sample.start, sample.moves) : sample.start;
  const marks = new Map(done ? [] : [['0,1,1', 'target']]);
  // Look from the side whose colour the learner has to compare.
  return `<svg class="f2l-diagram" viewBox="50 13 240 254" aria-hidden="true">${cubeMarkup(state, sample.odd === 'L' ? -.65 : .65, .4, null, marks)}</svg>`;
}

function edgeSwatches(sample) {
  const tile = sticker(sample.start, [0, 1, 1], [0, 0, 1]);
  return `<small class="same-colour"><i style="background:${COL[tile]}"></i> ${COLORS_VN[tile].toLowerCase()}</small>`;
}

function edgeGuide(step, sample) {
  const text = value => emphasizeCubeDirections(value, esc), find = id => step.cases.findIndex(c => c.id === id);
  const repeats = sample.groups?.length > 1;
  const part = (from, to) => `<code>${esc(displayTurn(sample.moves.slice(from, to).join(' ')))}</code>`;
  const done = apply(sample.start, sample.moves);
  return `<section class="f2l-explain"><h2>Chuẩn bị</h2>
      <p>${text('Xoay tầng trên (U) đến khi 2 ô ở hai đầu hàng trên của mỗi mặt bên cùng màu với ô tâm. Xoay hết một vòng vẫn không được thì quay lại bước 5.')}</p>
      <p>${text('Lúc này mỗi mặt bên chỉ còn nhiều nhất một ô sai, nằm ở giữa hàng trên. Bài này gọi nó là ô lạc màu.')}</p>
      <div class="f2l-find"><figure>${edgeCube(step.cases[0])}<figcaption>Dấu ★ là viên cạnh có ô lạc màu ở mặt trước</figcaption></figure><figure><svg class="f2l-diagram" viewBox="50 13 240 254" aria-hidden="true">${cubeMarkup(done, .65, .4)}</svg><figcaption>Không còn ô lạc màu: xong rồi, dừng ở đây</figcaption></figure></div></section>
    <section class="f2l-explain" id="edgeFinder"><h2>Có mặt bên nào đã kín một màu chưa?</h2><p>Xoay khối trên tay, xem đủ cả 4 mặt bên rồi chọn.</p>
      ${EDGE_FINDER.map(([title, ask, items]) => `<div class="oll-finder-group"><h3>${title}</h3><p>${text(ask)}</p><div class="f2l-options f2l-options--wide">${items.map(([id, label]) => {
        const i = find(id), c = step.cases[i];
        return `<button type="button" data-f2l-go="${i}" aria-pressed="${c === sample}">${edgeCube(c)}<span>${label}</span>${edgeSwatches(c)}</button>`;
      }).join('')}</div></div>`).join('')}
      <p>${text('Chưa mặt nào kín, mà ô lạc màu lại giống mặt trái (L)? Xoay cả khối để đưa mặt trái ra phía trước, rồi nhìn lại. Nó sẽ giống mặt phải (R).')}</p></section>
    <section class="f2l-explain" id="f2lResult"><h2>Làm như sau</h2>
      <p class="case-name">${esc(sample.label)}</p>
      <div class="f2l-start">${edgeCube(sample)}<p>${text(sample.steps[1])}${sample.odd === 'L' ? ' Hình này nhìn từ bên trái, mặt trước là mặt xanh lá.' : ''}</p></div>
      ${repeats ? `<ol><li>Làm: ${part(0, 11)}</li><li>Xoay tầng trên một nước: ${part(11, 12)}</li><li>Làm lại y như lần 1: ${part(12, 23)}</li><li>Xoay tầng trên về lại: ${part(23, 24)}</li></ol>`
        : `<p class="f2l-formula">${formulaPatternHTML(sample.moves.join(' '), esc, true)}</p><p>Mặt phía sau giữ nguyên. Ba ô lạc màu ở ba mặt còn lại đổi chỗ cho nhau.</p>${memoriseLink(sample)}`}
      <p>Giữa chừng hai tầng dưới bị lệch là bình thường, làm hết công thức thì chúng tự về lại.</p>
      ${repeats ? '' : '<p>Mới thuộc một trong hai công thức? Cứ làm nó hai lần liền, giữ nguyên cách cầm. Kết quả giống như làm công thức kia một lần.</p>'}
      <button type="button" class="f2l-practice-action" data-f2l-practice>Thực hành trường hợp này →</button></section>
    <section class="f2l-explain"><h2>Xong chưa?</h2><div class="f2l-start">${edgeCube(sample, true)}<p>${sample.result}</p></div>
      <p>${text('Vẫn còn ô lạc màu? Xoay tầng trên (U) cho các góc khớp màu, rồi chọn lại từ phần chuẩn bị.')}</p></section>`;
}

function setupF2LBoard({ trigger, dialog, list, pair, onChoose, escape }) {
  const choices = document.getElementById('f2lFacing');
  function filter(facing) {
    for (const button of choices.querySelectorAll('[data-facing]')) {
      button.setAttribute('aria-pressed', String(button.dataset.facing === facing));
    }
    for (const section of list.querySelectorAll('[data-section]')) {
      section.hidden = section.dataset.section !== facing;
    }
  }
  choices.innerHTML = Object.entries(F2L_FACING).map(([id, label]) =>
    `<button type="button" data-facing="${id}">${label}</button>`).join('');
  choices.addEventListener('click', event => {
    const button = event.target.closest('[data-facing]');
    if (button) filter(button.dataset.facing);
  });
  trigger.onclick = () => {
    filter(trigger.dataset.facing);
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  list.addEventListener('click', event => {
    const button = event.target.closest('[data-sample]');
    if (!button) return;
    dialog.close();
    onChoose(Number(button.dataset.sample));
  });

  return {
    render(step, example) {
      const visible = step?.id === 'f2l';
      trigger.classList.toggle('hidden', !visible);
      pair.classList.toggle('hidden', !visible);
      trigger.closest('.case-toolbar').classList.toggle('with-f2l-picker', visible);
      if (!visible) return;
      pair.innerHTML = `<p><strong>★ Góc</strong> trắng, xanh lá, đỏ<br><strong>● Cạnh</strong> xanh lá, đỏ</p>`;
      trigger.dataset.facing = example.facing;
      trigger.querySelector('#f2lPickerValue').textContent = f2lHeading(example);
      list.innerHTML = Object.keys(F2L_FACING).map(facing => {
        const groups = Object.entries(F2L_PATTERNS).map(([pattern, info]) => {
          const samples = step.cases.filter(c => c.facing === facing && c.pattern === pattern);
          if (!samples.length) return '';
          return `<section class="f2l-example-section">
            <h3>${info.title}</h3><p>${info.rule}</p>
            <div class="f2l-examples">${samples.map(sample =>
              `<button type="button" data-sample="${step.cases.indexOf(sample)}" aria-current="${sample === example}">
                ${f2lDiagram(step, sample, sample.start, 0)}
                <span>${escape(sample.label)}</span>
                <code>${escape(displayTurn(sample.moves.join(' ')))}</code>
              </button>`).join('')}</div></section>`;
        }).join('');
        const instruction = '<p>Giờ nhìn viên cạnh ●: nó nằm ở đâu, và màu trên đỉnh của nó giống mặt trước hay mặt phải? Chọn hình giống khối của bạn.</p>';
        return `<div data-section="${facing}">${instruction}${groups}</div>`;
      }).join('');
      filter(example.facing);
    },
    markTargets(marks, turn, example) {
      if (example.pairedAt !== undefined && turn >= example.pairedAt) {
        marks.set('0,0,1', 'ok');
        marks.set(example.slot === 'left' ? '-1,0,0' : '1,0,0', 'ok');
      }
      return marks;
    }
  };
}
