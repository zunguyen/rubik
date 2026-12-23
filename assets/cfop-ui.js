function renderF2LCheckpoints(container, step, example, onJump) {
  container.replaceChildren();
  if (step.id !== 'f2l') return;

  const checkpoints = [
    [0, 'Ban đầu'],
    ...(example.leadLength ? [[example.leadLength, 'Giống cơ bản ' + example.basic]] : []),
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
  return 'Trắng ' + F2L_FACING[sample.facing].toLowerCase() + ' · ' + sample.label[0].toLowerCase() + sample.label.slice(1);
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

const F2L_STUCK = [
  { id: 'edge', title: 'Viên cạnh bị kẹt trong khe', text: 'Viên góc đã ở tầng trên, còn viên cạnh nằm trong khe.' },
  { id: 'corner', title: 'Viên góc bị kẹt trong khe', text: 'Viên cạnh đã ở tầng trên, còn viên góc nằm ở tầng dưới.' }
];

function f2lStrip(step, sample, frames) {
  return `<div class="f2l-strip">${frames.map(([turn, label, moves], i) => {
    const state = apply(sample.start, sample.moves.slice(0, turn));
    return `${i ? `<div class="f2l-turns"><code>${esc(displayTurn(moves))}</code><span class="f2l-arrow" aria-hidden="true">→</span></div>` : ''}<figure>${f2lDiagram(step, sample, state, turn)}<figcaption>${label}</figcaption></figure>`;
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
  return group('1. Ô trắng của viên góc ở mặt nào?', 'facing', [['right', 'Mặt phải (R)'], ['front', 'Mặt trước (F)'], ['up', 'Mặt trên (U)']], sample.facing, v => find(v, sample.edge, sample.centre), 'target')
    + group('2. Viên cạnh nằm ở mép nào?', 'edge', Object.entries(F2L_EDGE), sample.edge, v => find(sample.facing, v, sample.centre), 'neutral')
    + group('3. Ô ở mặt trên của viên cạnh cùng màu với ô tâm nào?', 'centre', Object.entries(F2L_CENTRE), sample.centre, v => find(sample.facing, sample.edge, v), 'edge-centre');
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
  const lead = sample.moves.slice(0, sample.leadLength).join(' '), base = F2L_BASICS[sample.basic].moves;
  const frames = sample.leadLength
    ? [[0, 'Bây giờ'], [sample.leadLength, 'Giống cơ bản ' + sample.basic, lead], [sample.moves.length, 'Cặp đã vào khe', base]]
    : [[0, 'Bây giờ'], [sample.moves.length, 'Cặp đã vào khe', base]];
  const last = sample.moves[sample.leadLength - 1], next = split(base)[0];
  const merge = last && last[0] === 'U' && next[0] === 'U' ? { 'UU': 'U2', "U'U'": 'U2' }[last + next] : '';
  const basics = step.cases.filter(c => c.pattern === 'basic');
  return `<section class="f2l-explain"><h2>F2L là gì?</h2>
      <p>Mỗi khe ở hai tầng dưới cần một viên góc trắng và một viên cạnh cùng màu với nó. Thay vì lắp từng viên, bạn ghép hai viên thành cặp ở tầng trên, rồi đưa cả cặp vào khe. Làm đủ 4 khe là xong.</p>
      ${f2lStrip(step, first, [[0, 'Hai viên rời'], [1, 'Đã thành cặp', 'R'], [3, 'Đã vào khe', "U R'"]])}
      <p><strong>Thành cặp</strong> nghĩa là hai viên nằm sát nhau, và 2 màu chung của chúng liền nhau trên cùng một mặt.</p></section>
    <section class="f2l-explain"><h2>Chuẩn bị trước khi xoay</h2><ol>
      <li>${text('Cầm mặt trắng ở dưới. Tìm ở tầng trên (U) một viên góc có màu trắng, xem 2 màu còn lại của nó.')}</li>
      <li>Tìm viên cạnh có đúng 2 màu đó.</li>
      <li>${text('Xoay cả khối để 2 ô tâm mang 2 màu đó nằm ở mặt trước (F) và mặt phải (R). Khe cần lắp ở giữa hai ô tâm này.')}</li>
      <li>${text('Xoay tầng trên (U) để đưa viên góc về góc trước phải, ngay trên khe.')}</li></ol>
      <p>Trong các hình, viên góc là trắng, xanh lá, đỏ và viên cạnh là xanh lá, đỏ. Khối của bạn có thể là màu khác, cách làm vẫn vậy.</p></section>
    <section class="f2l-explain" id="f2lBasics"><h2>Bốn tình huống cơ bản</h2>
      <p>Học bốn cái này trước. Mọi tình huống khác đều đưa về một trong bốn cái này. Cơ bản 2 là cơ bản 1 soi gương, cơ bản 4 là cơ bản 3 soi gương.</p>
      <div class="f2l-basic-grid">${basics.map(c => `<button type="button" data-f2l-go="${step.cases.indexOf(c)}" aria-pressed="${c === sample}"><strong>Cơ bản ${c.basic}</strong>${f2lDiagram(step, c, c.start, 0)}<span>${F2L_BASICS[c.basic].title}</span><code>${esc(displayTurn(F2L_BASICS[c.basic].moves))}</code></button>`).join('')}</div></section>
    <section class="f2l-explain" id="f2lFinder"><h2>Bạn đang ở tình huống nào?</h2>
      <p>Trả lời 3 câu theo khối trên tay. Cách làm ở ngay bên dưới sẽ đổi theo.</p>${f2lPicker(step, sample)}</section>
    <section class="f2l-explain" id="f2lResult"><h2>Cách làm</h2>
      <p>${sample.leadLength ? `Đưa về <strong>cơ bản ${sample.basic}</strong> trước, rồi lắp cặp.` : `Đây là <strong>cơ bản ${sample.basic}</strong>, làm luôn.`}</p>
      ${f2lStrip(step, sample, frames)}
      <h3>Từng nước</h3><ol>${sample.cues.map((line, i) => `<li${i === sample.leadLength && i ? ' class="f2l-turn-point"' : ''}>${text(line)}</li>`).join('')}</ol>
      ${merge ? `<p>Khi đã quen, gộp hai nước ${esc(displayTurn(last))} liền nhau thành một nước U2.</p>` : ''}
      <button type="button" class="f2l-practice-action" data-f2l-practice>Thực hành trường hợp này →</button></section>
    <section class="f2l-explain"><h2>Viên bị kẹt ở dưới?</h2>
      <p>${text("Xoay cả khối để khe đang giữ viên đó nằm ở góc trước phải. Làm R U R' để đẩy nó lên tầng trên, rồi chuẩn bị lại từ đầu.")}</p>
      <div class="f2l-compare">${F2L_STUCK.map(({ id, title }) => `<figure>${f2lDiagram(step, first, f2lStuckState(id), 0)}<figcaption>${title}</figcaption></figure>`).join('')}</div>
      <p>${text("Trước khi làm R U R', nhìn viên kia. Nếu viên góc đang ở góc trước phải, hoặc viên cạnh đang ở mép sau, xoay U một nước trước. Nếu không, viên đó sẽ bị đẩy xuống khe.")}</p></section>`;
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
        const instruction = '<p>Nhìn viên cạnh ●: nó nằm ở mép nào, và ô ở mặt trên (U) của nó cùng màu với ô tâm nào. Chọn hình giống khối của bạn.</p>';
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
