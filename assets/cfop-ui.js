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
  return `<div class="cfop-match"><div><strong>Mặt trên</strong><div class="cfop-tiles">${top}</div><small>Mép dưới của hình là mặt trước (F).</small></div>
    <div><strong>Bốn mặt bên</strong><div class="cfop-side-rows">${sides}</div><small>Ô nằm dưới mỗi hàng là ô tâm của mặt đó.</small></div></div>`;
}

const f2lReadingLinks = `<p>Đọc thêm <a href="https://kubixel.com/en/academy/speedcuber/intuitive-f2l" target="_blank" rel="noopener">F2L trực giác có hình minh họa</a> hoặc xem <a href="https://www.youtube.com/watch?v=Ar_Zit1VLG0" target="_blank" rel="noopener">F2L trong 6 phút của J Perm</a>.</p>`;

function f2lHeading(sample) {
  const direction = { right: 'Trắng ở mặt phải', front: 'Trắng ở mặt trước', up: 'Trắng ở mặt trên' };
  const compare = { different: 'khác màu', same: 'cùng màu' };
  return [direction[sample.facing], compare[sample.pattern], sample.label].filter(Boolean).join(' · ');
}

function f2lDiagram(step, sample, state, turn, only = '') {
  const marks = focusFor(step, sample, state, turn);
  // Colour only the pair (and the centres it must match); everything else is grey.
  const tiles = state.map(tile => {
    const kind = marks.get(tile.p.join(','));
    const centre = !only && tile.p.filter(v => v === 0).length === 2;
    return centre || (kind && (!only || only === kind)) ? tile : { ...tile, c: 'muted' };
  });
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
      ? 'Viên góc sẽ trở lên ở góc trước trái. Để viên cạnh chờ ở mép trái, vì xoay F không làm nó di chuyển.'
      : 'Viên góc sẽ trở lên ở góc sau phải. Để viên cạnh chờ ở mép sau, vì xoay R′ không làm nó di chuyển.',
    different: sample.facing === 'right'
      ? 'R đẩy viên góc ra sau và đưa ô ở mặt trước (F) của nó lên mặt trên (U). Vì vậy viên cạnh cần chờ sẵn ở mép sau.'
      : 'F′ đẩy viên góc sang trái và đưa ô ở mặt phải (R) của nó lên mặt trên (U). Vì vậy viên cạnh cần chờ sẵn ở mép trái.',
    up: 'Khi viên góc ở ngay trên viên cạnh, nhìn 2 ô xếp dọc ở mặt bên. Nếu cùng màu, xoay mặt vừa mở trở lại sẽ đưa cả hai lên cùng nhau.',
    prepare: 'Sau khi tách, ô trắng nằm ở mặt phải (R), 2 ô ở mặt trên khác màu. Đây là tình huống dễ nhất: xoay R để đưa ô xanh lá của viên góc lên sát viên cạnh ở mép sau.',
    left: 'L′ đẩy viên góc ra góc sau trái. Viên cạnh không nằm trên mặt trái (L) nên đứng yên chờ.'
  };
  return `<section class="f2l-explain">
    <h3>Nhìn gì và cầm thế nào</h3>${sample.setup.split(/(?= Trong hình:| Khối của bạn)/).map(part=>`<p>${emphasizeCubeDirections(part.trim(), esc)}</p>`).join('')}<h3>${F2L_PATTERNS[sample.pattern].title}</h3>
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
    <p>Khi xoay một mặt, ô nằm trên chính mặt đó vẫn ở mặt đó. Các ô còn lại của cùng viên sẽ sang mặt khác.</p>
    <h3>Góc có ba màu</h3>
    ${row(corner, 'target', [['', 'Trắng ở trước'], ['R', 'R · Lên trên'], ["U'", 'U′ · Sang phải']])}
    <p>Từ hình đầu, thử R hoặc thử U′. Cả hai đều đưa viên góc tới góc sau phải, nhưng ô trắng nằm ở hai mặt khác nhau.</p>
    <h3>Cạnh có hai màu</h3>
    ${row(edge, 'neutral', [["U'", 'Đỏ ở trên'], ["U' F", 'F · Đỏ sang phải'], ["U' F R", 'R · Xanh lá lên trên']])}
    <p>Nếu chỉ xoay tầng trên (U), ô đỏ luôn nằm ở mặt trên. Muốn ô xanh lá lên mặt trên, xoay F để đưa viên cạnh sang phải, rồi xoay R để đưa nó lên.</p>
    <h3>Làm sao để hai ô xanh lá gặp nhau?</h3>
    ${row(pair, '', [['', 'Ban đầu'], ['U', 'U · Cả hai đi'], ['R', 'R · Góc đi']])}
    <p>Ở hình đầu, cả hai viên nằm ở tầng trên (U) nên U làm cả hai cùng đi. Viên cạnh không nằm trên mặt phải (R) nên R chỉ làm viên góc đi.</p>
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
          ? '<p>So 2 ô ở mặt trên (U) của góc ★ và cạnh ●: cùng màu hay khác màu. Rồi chọn hình có cạnh ● nằm đúng mép như trên khối của bạn.</p>' : '';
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
