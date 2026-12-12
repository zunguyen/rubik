function renderF2LCheckpoints(container, step, example, onJump) {
  container.replaceChildren();
  if (step.id !== 'f2l') return;

  const checkpoints = [
    [0, example.pairedAt === 0 ? 'Lắp cặp vào khe' : 'Ghép hai viên'],
    ...(example.readyAt ? [[example.readyAt, 'Về thế cơ bản']] : []),
    ...(example.pairedAt > 0 ? [[example.pairedAt, 'Lắp cặp vào khe']] : []),
    [example.moves.length, 'Kiểm tra sau khi lắp']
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

function setupF2LBoard({ trigger, dialog, list, pair, onChoose, escape }) {
  trigger.onclick = () => dialog.showModal();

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
      const front = COLORS_VN[example.displayColors?.G || 'G'];
      const sideFace = example.slot === 'left' ? 'O' : 'R';
      const side = COLORS_VN[example.displayColors?.[sideFace] || sideFace];
      pair.innerHTML = `<p><strong>★ Góc</strong> Trắng, ${front}, ${side}<br>
        <strong>● Cạnh</strong> ${front}, ${side}</p>`;
      trigger.querySelector('#f2lPickerValue').textContent = example.label;
      const sections = [
        { title: '1. Đã ghép đúng', intro: 'Hai viên chạm nhau và khớp cả hai màu. Lắp cả cặp.', ids: ['f2l-basic-right', 'f2l-basic-left', 'f2l-paired'] },
        { title: '2. Trắng ở bên · hai ô trên cùng màu', intro: 'Giấu góc, dời cạnh tới chỗ góc sẽ trở lên, rồi trả góc.', ids: ['f2l-side-same-back', 'f2l-front-back', 'f2l-front-left'] },
        { title: '3. Trắng ở bên · hai ô trên khác màu', intro: 'Tìm vị trí để góc gặp cạnh khi mở khe. Hai mẫu đầu đã ở thế ghép một nước.', ids: ['f2l-side', 'f2l-basic-join-left', 'f2l-side-different-left', 'f2l-different'] },
        { title: '4. Trắng ngửa lên', intro: 'Cất cạnh xuống tầng giữa rồi đưa góc tới ngay trên cạnh.', ids: ['f2l-up', 'f2l-front-turn'] },
        { title: 'Viên mắc ở dưới hoặc hai viên dính sai', intro: 'Đưa viên mắc lên hoặc tách hai viên ra. Sau đó căn lại về thế đã học.', ids: ['f2l-trapped', 'f2l-split'] }
      ];
      const nextAction = {
        'f2l-paired': 'Căn cặp rồi mở khe',
        'f2l-up': 'Căn màu cạnh với tâm, cất cạnh',
        'f2l-front-turn': 'Cất cạnh bằng F′, ghép bằng F',
        'f2l-side-same-back': 'Giấu góc bằng F′ · dời cạnh nửa vòng',
        'f2l-front-back': 'Hai ô trên cùng màu · ghép bằng U',
        'f2l-front-left': 'Hai ô trên cùng màu · ghép bằng U2',
        'f2l-different': 'Cất cạnh để dời góc',
        'f2l-trapped': 'Mở khe để lấy cạnh ra',
        'f2l-split': 'Cất cạnh, dời góc để tách'
      };
      list.innerHTML = sections.map(({ title, intro, ids }) => `<section class="f2l-example-section">
        <h3>${escape(title)}</h3><p>${escape(intro)}</p><div class="f2l-examples">
        ${ids.map(id => {
          const index = step.cases.findIndex(candidate => candidate.id === id);
          const sample = step.cases[index];
          const colors = sample.displayColors;
          const shown = colors ? sample.start.map(tile => ({ ...tile, c: colors[tile.c] || tile.c })) : sample.start;
          const yaw = sample.slot === 'left' ? -.64 : .64;
          const drawing = cubeMarkup(shown, yaw, .95, null, focusFor(step, sample, sample.start, 0));
          return `<button type="button" data-sample="${index}" aria-current="${sample === example}">
            <svg viewBox="51 21 238 238" aria-hidden="true">${drawing}</svg>
            <span>${escape(sample.label)}</span>
            <code>${escape(displayTurn(sample.moves.join(' ')))}</code>
            ${nextAction[id] ? `<small>${escape(nextAction[id])}</small>` : ''}</button>`;
        }).join('')}</div></section>`).join('');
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

const f2lGuideIntro = `<section class="lesson-principles">
  <h3>Tìm, ghép, lắp cặp</h3>
  <ol>
    <li><strong>Tìm.</strong> Chọn một góc trắng và cạnh có cùng hai màu bên hông.</li>
    <li><strong>Ghép.</strong> Đưa hai ô cùng màu kề nhau. Khi cần dời riêng một viên, cất viên kia rồi xoay tầng trên.</li>
    <li><strong>Lắp cặp.</strong> Đưa cả hai vào khe giữa hai tâm cùng màu. Góc trắng về đáy, cạnh vào tầng giữa.</li>
  </ol>
</section>`;
