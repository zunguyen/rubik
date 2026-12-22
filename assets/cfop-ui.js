function renderF2LCheckpoints(container, step, example, onJump) {
  container.replaceChildren();
  if (step.id !== 'f2l') return;

  const checkpoints = [
    [0, 'Ban đầu'],
    ...(example.readyAt ? [[example.readyAt, 'Trước khi ghép']] : []),
    ...(example.target ? [[2, 'Chọn chiều xoay']] : []),
    [example.pairedAt, 'Đã ghép'],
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
  return `<div class="cfop-match"><div><strong>Mặt trên</strong><div class="cfop-tiles">${top}</div><small>Cạnh dưới hình là mặt trước.</small></div>
    <div><strong>Bốn mặt bên</strong><div class="cfop-side-rows">${sides}</div><small>Ô dưới mỗi hàng là màu ô giữa.</small></div></div>`;
}

const f2lReadingLinks = `<p>Đọc thêm <a href="https://kubixel.com/en/academy/speedcuber/intuitive-f2l" target="_blank" rel="noopener">F2L trực giác có hình minh họa</a> hoặc xem <a href="https://www.youtube.com/watch?v=Ar_Zit1VLG0" target="_blank" rel="noopener">F2L trong 6 phút của J Perm</a>.</p>`;

function f2lHeading(sample) {
  const direction = { right: 'Trắng sang phải', front: 'Trắng ra trước', up: 'Trắng ngửa' };
  const compare = { different: 'khác màu', same: 'cùng màu' };
  return [direction[sample.facing], compare[sample.pattern], sample.label].filter(Boolean).join(' · ');
}

function f2lDiagram(step, sample, state, turn, only = '') {
  const marks = focusFor(step, sample, state, turn);
  const tiles = only ? state.map(tile => {
    const kind = marks.get(tile.p.join(','));
    return kind && (!only || only === kind) ? tile : { ...tile, c: 'muted' };
  }) : state;
  const destination = only ? new Map() : marks;
  if (sample.target && turn === 2) destination.set(sample.target.join(','), 'destination');
  const yaw = sample.slot === 'left' ? -.65 : .65;
  return `<svg class="f2l-diagram" viewBox="50 13 240 254" aria-hidden="true">${cubeMarkup(tiles, yaw, .79, null, destination)}</svg>`;
}

function f2lGuideIntro(step, sample) {
  const frames = sample.target
    ? [[2, 'Đã cất một viên'], [3, 'Ngay trước khi trả lại']]
    : [[sample.readyAt || 0, 'Trước khi ghép'], [sample.pairedAt, 'Hai màu đã khớp']];
  const comparison = frames.map(([n, label]) => {
    const state = apply(sample.start, sample.moves.slice(0, n));
    return `<figure>${f2lDiagram(step, sample, state, n)}<figcaption>${label}</figcaption></figure>`;
  }).join('');
  const why = {
    same: sample.facing === 'right'
      ? 'Góc trở lên ở trước–trái. Đặt cạnh ở mép trái để nó đứng yên lúc xoay F.'
      : 'Góc trở lên ở sau–phải. Đặt cạnh ở mép sau để nó đứng yên lúc xoay R′.',
    different: sample.facing === 'right'
      ? 'R đưa ô phía trước lên trên và đẩy góc ra sau. Vì vậy cạnh cần chờ ở mép sau.'
      : 'F′ đưa ô bên phải lên trên và đẩy góc sang trái. Vì vậy cạnh cần chờ ở mép trái.',
    up: 'Khi góc ở ngay trên cạnh, nhìn dọc hai ô bên hông. Nếu cùng màu, xoay mặt vừa mở trở lại sẽ đưa cả hai lên cùng nhau.',
    prepare: 'Sau khi tách, ô trắng nhìn sang phải. Hai ô trên khác màu. Dùng R để đưa ô xanh lá lên sát cạnh ở sau.',
    left: 'L′ đưa góc ra sau ở bên trái. Cạnh nằm ngoài mặt trái nên đứng yên.'
  };
  return `<section class="f2l-explain">
    <h3>Nhận diện và cầm đúng hướng</h3><p>${emphasizeCubeDirections(sample.setup, esc)}</p><h3>${F2L_PATTERNS[sample.pattern].title}</h3>
    <p>${F2L_PATTERNS[sample.pattern].rule}</p>
    <div class="f2l-compare">${comparison}</div>
    <p>${why[sample.pattern]}</p>
  </section>`;
}

function f2lPrinciples(step) {
  const corner = step.cases.find(c => c.id === 'f2l-front-direct');
  const edge = step.cases.find(c => c.id === 'f2l-up-left');
  const pair = step.cases.find(c => c.id === 'f2l-side');
  function row(sample, only, choices) {
    return `<div class="f2l-compare">${choices.map(([moves, label]) => {
      const state = apply(sample.start, moves);
      return `<figure>${f2lDiagram(step, sample, state, 0, only)}<figcaption>${label}</figcaption></figure>`;
    }).join('')}</div>`;
  }
  return `<details class="f2l-principles"><summary>Ô màu đi đâu khi xoay?</summary>
    <p>Ô nằm trên mặt bạn xoay vẫn nhìn về hướng cũ. Các ô khác trên cùng viên sẽ đổi hướng.</p>
    <h3>Góc có ba màu</h3>
    ${row(corner, 'target', [['', 'Trắng ở trước'], ['R', 'R · Lên trên'], ["U'", 'U′ · Sang phải']])}
    <p>Thử từng nước từ hình đầu. Góc đến cùng một chỗ ở sau–phải, nhưng ô trắng quay về hai hướng khác nhau.</p>
    <h3>Cạnh có hai màu</h3>
    ${row(edge, 'neutral', [["U'", 'Đỏ ở trên'], ["U' F", 'F · Đỏ sang phải'], ["U' F R", 'R · Xanh lên trên']])}
    <p>Chỉ xoay tầng trên thì đỏ vẫn ngửa. Đưa cạnh qua mặt phải bằng F, rồi dùng R đưa ô xanh lên.</p>
    <h3>Làm sao để hai ô xanh gặp nhau?</h3>
    ${row(pair, '', [['', 'Ban đầu'], ['U', 'U · Cả hai đi'], ['R', 'R · Góc đi']])}
    <p>Ở hình đầu, hai viên cùng nằm trên tầng trên. U kéo cả hai đi cùng nhau. R chỉ kéo góc vì cạnh ở ngoài mặt phải.</p>
  </details>`;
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
      const side = example.slot === 'left' ? 'cam' : 'đỏ';
      pair.innerHTML = `<p><strong>★ Góc</strong> trắng, xanh lá, ${side}<br><strong>● Cạnh</strong> xanh lá, ${side}</p>`;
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
        const instruction = facing === 'right' || facing === 'front'
          ? '<p>So hai ô ngửa lên của góc ★ và cạnh ●. Chọn hình có cạnh ở đúng mép.</p>' : '';
        return `<div data-section="${facing}">${instruction}${groups}</div>`;
      }).join('');
      filter(example.facing);
    },
    markTargets(marks, turn, example) {
      if (example.target && turn === 2) marks.set(example.target.join(','), 'destination');
      if (example.pairedAt !== undefined && turn >= example.pairedAt) {
        marks.set('0,0,1', 'ok');
        marks.set(example.slot === 'left' ? '-1,0,0' : '1,0,0', 'ok');
      }
      return marks;
    }
  };
}
