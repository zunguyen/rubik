/* Page "Công thức cần thuộc". Formulas and start states come from the lessons, so they can never differ from them. */
(() => {
  const cases = METHODS.flatMap(method => method.steps).flatMap(step => step.cases);
  const lessonCase = id => cases.find(c => c.id === id);
  const esc = value => String(value).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  // Sune and Anti-Sune are one block in the lessons; cut them where the hand pauses.
  const CUTS = { sune: [4, 3], antisune: [3, 4] };
  const frontLeft = [[-1, 1, 1]];
  const CARDS = [
    {
      id: 'sune', name: 'Sune', goal: 'làm kín mặt vàng',
      holds: [
        ['sune', '', '1 góc vàng'],
        ['oll-h', 'U', '0 góc vàng'],
        ['oll-u', '', '2 góc vàng']
      ],
      focus: 'yellow-corners', rings: frontLeft,
      setup: 'Đếm góc vàng ở mặt trên (U), rồi xoay tầng trên cho góc có viền giống hình. Có 1 góc vàng: góc đó nằm phía trước, bên trái. Không có góc vàng: ô vàng của góc có viền ở mặt trái (L). Có 2 góc vàng: ô vàng của góc có viền ở mặt trước (F). Các góc khác không cần giống hình.',
      memory: 'Phải lên, trên sang trái, phải xuống, trên sang trái. Rồi phải lên, trên nửa vòng, phải xuống.',
      after: 'Chưa vàng hết thì đếm lại góc vàng, cầm theo hình mới và làm lại. Nhiều nhất 3 lần là xong.'
    },
    {
      id: 'pll-adjacent', name: 'T-perm', goal: 'xếp góc',
      holds: [['pll-adjacent', '', '2 ô cùng màu ở bên trái']], focus: 'side-corners', rings: [[-1, 1, 1], [-1, 1, -1]],
      setup: 'Mặt trên đã vàng hết. Tìm mặt bên có 2 ô cùng màu ở hai đầu hàng trên. Xoay cả khối để đưa mặt đó sang bên trái (L).',
      memory: 'Bắt đầu bằng Sexy Move đã quen. Chỉ cần học thêm 2 cụm sau.',
      after: 'Không mặt nào có 2 ô cùng màu? Cứ làm một lần. Sau đó sẽ có một mặt như vậy, đưa nó sang trái rồi làm lần nữa.'
    },
    {
      id: 'pll-ua', name: 'U-perm', goal: 'xếp cạnh',
      holds: [['pll-ua', '', 'Mặt đã kín màu ở phía sau. Ô có viền giống mặt phải, trong hình là đỏ']], focus: 'side-edges', rings: [[0, 1, 1]],
      setup: 'Xoay tầng trên (U) cho các góc khớp màu với mặt bên. Có mặt bên nào đã kín một màu thì xoay cả khối để đưa mặt đó ra phía sau (B). Ô giữa hàng trên ở mặt trước (F) phải cùng màu với mặt phải (R).',
      memory: 'Tay phải làm gần hết, tay trái chỉ giữ khối. Nước cuối là R2.',
      after: 'Ô giữa hàng trên ở mặt trước (F) lại cùng màu với mặt trái (L)? Làm 2 lần liền, giữ nguyên cách cầm. Chưa mặt nào kín màu thì cứ làm một lần, rồi nhìn lại.'
    },
    {
      id: 'antisune', name: 'Anti-Sune', later: true, goal: 'kín mặt vàng nhanh hơn',
      holds: [['antisune', '', '1 góc vàng ở phía sau, bên phải. Góc có viền: ô vàng ở mặt phải']], focus: 'yellow-corners', rings: [[1, 1, 1]],
      setup: 'Dùng khi mặt trên (U) có đúng 1 góc vàng, và xoay tầng trên thì được giống hệt hình này. Không giống thì dùng Sune.',
      memory: 'Là Sune làm ngược từ cuối lên đầu, nước nào cũng xoay ngược lại.',
      after: 'Mặt trên phải vàng hết sau 1 lần. Chưa vàng thì lúc đầu cầm chưa giống hình.'
    },
    {
      id: 'pll-ub', name: 'U-perm ngược', later: true, goal: 'xếp cạnh, chiều còn lại',
      holds: [['pll-ub', '', 'Mặt đã kín màu ở phía sau. Ô có viền giống mặt trái, trong hình là cam']], focus: 'side-edges', rings: [[0, 1, 1]],
      setup: 'Cầm giống U-perm: mặt đã kín màu ở phía sau (B). Khác một chỗ: ô giữa hàng trên ở mặt trước (F) cùng màu với mặt trái (L).',
      memory: 'Là U-perm làm ngược từ cuối lên đầu, nên bắt đầu bằng R2.',
      after: 'Chưa thuộc cái này vẫn giải được: làm U-perm 2 lần liền là ra cùng kết quả.'
    },
    {
      id: 'pll-diagonal', name: 'Y-perm', later: true, goal: 'xếp góc khi không có cặp',
      holds: [['pll-diagonal', '', 'Mặt bên nào cũng có 2 ô khác màu ở hai đầu']], focus: 'side-corners', rings: [[-1, 1, 1], [1, 1, 1]],
      setup: 'Mặt trên đã vàng hết. Xem đủ 4 mặt bên: không mặt nào có 2 ô cùng màu ở hai đầu hàng trên. Cầm mặt nào ở phía trước cũng được.',
      memory: 'Hai cụm dễ lẫn: R U′ R′ U′ làm trước, R U R′ U′ làm sau.',
      after: 'Xoay tầng trên cho các góc khớp màu. Các cạnh có thể còn sai, làm tiếp U-perm. Chưa thuộc Y-perm thì làm T-perm 2 lần, giữa hai lần nhớ đưa mặt có 2 ô cùng màu sang trái.'
    }
  ];

  // Same colour for the same named block in every formula.
  const tone = name => ({ 'Sexy Move': 'sexy', 'Inverse Sexy': 'inverse', 'Modified Sexy': 'modified', 'Closing chunk': 'closing', 'Sledgehammer': 'sledge' })[name] || 'other';
  const chunksOf = card => {
    const moves = lessonCase(card.id).moves;
    if (!CUTS[card.id]) return formulaChunks(moves.join(' ')).map(c => ({ moves: c.moves, name: c.highlighted && c.label !== 'Mở F' ? c.label : '' }));
    let at = 0;
    return CUTS[card.id].map(size => ({ moves: moves.slice(at, at += size), name: '' }));
  };

  const list = document.getElementById('fmCards'), jump = document.getElementById('fmJump'), hide = document.getElementById('fmHide');
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  // Named blocks first, so a learner sees which ones come back in several formulas.
  document.getElementById('fmNames').innerHTML = [
    ['Sexy Move', "R U R' U'", 'gặp nhiều nhất'],
    ['Inverse Sexy', "U R U' R'", 'Sexy Move làm ngược từ cuối lên đầu'],
    ['Modified Sexy', "R U' R' U'", 'giống Sexy Move, chỉ đổi U thành U′'],
    ['Closing chunk', "R U R' F'", 'giống Sexy Move, chỉ đổi nước cuối thành F′'],
    ['Sledgehammer', "R' F R F'", 'chỉ dùng R và F']
  ].map(([name, moves, why]) => `<li><strong class="tone-${tone(name)}">${name}</strong> <code>${displayTurn(moves)}</code><span>${why}</span></li>`).join('');

  CARDS.forEach((card, position) => {
    const sample = lessonCase(card.id), moves = sample.moves;
    const states = moves.reduce((all, move) => [...all, turn(all.at(-1), move)], [sample.start]);
    const anchor = document.createElement('a');
    anchor.href = '#' + card.id; anchor.textContent = card.name; jump.append(anchor);

    let index = 0;
    const formula = chunksOf(card).map(chunk => `<span class="fm-chunk${chunk.name ? ' tone-' + tone(chunk.name) : ''}"><span>${chunk.moves.map(move =>
      `<button type="button" class="fm-move" data-at="${index++}" aria-label="Xoay tới nước ${index}: ${esc(move)}">${displayTurn(move)}</button>`).join('')}</span>${chunk.name ? `<small>${esc(chunk.name)}</small>` : ''}</span>`).join('<i aria-hidden="true">·</i>');
    if (card.later && !CARDS[position - 1].later) list.insertAdjacentHTML('beforeend', '<h2 class="fm-group">Học sau, để làm nhanh hơn</h2>');
    const section = document.createElement('section');
    section.className = 'fm-card'; section.id = card.id;
    section.innerHTML = `<h3>${position + 1}. ${card.name}: ${card.goal}</h3>
      <div class="fm-formula">${formula}</div>
      <div class="fm-holds${card.holds.length > 1 ? ' many' : ''}">${card.holds.map(([id, spin, caption]) =>
        `<figure>${topDiagram(apply(lessonCase(id).start, spin), card.focus, card.rings)}<figcaption>${esc(caption)}</figcaption></figure>`).join('')}</div>
      <details><summary>Cách cầm và xem từng nước</summary>
        <p>${esc(card.setup)}</p>
        <div class="fm-play"><svg viewBox="50 13 240 254" role="img" aria-label="Khối Rubik xoay theo công thức ${card.name}"></svg>
          <p class="fm-count" aria-live="polite"></p>
          <div><button type="button" class="btn" data-do="reset">Về đầu</button><button type="button" class="btn" data-do="back">Lùi</button><button type="button" class="btn btn-primary" data-do="next">Tiếp</button></div></div>
        <p class="fm-memory"><strong>Mẹo nhớ:</strong> ${esc(card.memory)}</p>
        <p><strong>Làm xong:</strong> ${esc(card.after)}</p>
        <a class="btn fm-try" href="practice.html?case=${card.id}">Tự xoay trên khối 3D</a></details>`;
    list.append(section);

    const svg = section.querySelector('.fm-play svg'), count = section.querySelector('.fm-count');
    const keys = [...section.querySelectorAll('.fm-move')], act = name => section.querySelector(`[data-do="${name}"]`);
    let at = 0, run = 0;
    const draw = (state, anim) => { svg.innerHTML = cubeMarkup(state, .65, .5, anim); };
    const sync = () => {
      keys.forEach((key, i) => {
        key.classList.toggle('done', i < at);
        key.classList.toggle('now', i === at - 1);
      });
      count.textContent = !at ? 'Lúc chưa xoay' : at === moves.length ? 'Xong một lần công thức' : `Nước ${at} trong ${moves.length}`;
      act('back').disabled = act('reset').disabled = !at;
      act('next').disabled = at === moves.length;
    };
    const go = target => {
      const from = at, id = ++run;
      at = target; sync();
      if (Math.abs(target - from) !== 1 || still.matches) return draw(states[at]);
      const base = states[from], move = target > from ? moves[from] : inv(moves[target]);
      const { axis, sign, angle } = params(move), began = performance.now();
      const frame = now => {
        if (id !== run) return;
        const t = Math.min(1, Math.max(0, now - began) / 320);
        if (t === 1) return draw(states[at]);
        draw(base, { axis, sign, angle, progress: 1 - (1 - t) ** 3 });
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    };
    section.addEventListener('click', event => {
      const key = event.target.closest('.fm-move'), button = event.target.closest('[data-do]');
      if (key) { section.querySelector('details').open = true; go(Number(key.dataset.at) + 1); }
      else if (button) go({ reset: 0, back: Math.max(0, at - 1), next: Math.min(moves.length, at + 1) }[button.dataset.do]);
    });
    draw(states[0]); sync();
  });

  // Covered moves show again one by one as the learner presses Tiếp.
  const cover = () => {
    list.classList.toggle('covered', hide.checked);
    try { localStorage.setItem('rubik-hide-formulas', hide.checked ? '1' : ''); } catch (e) { /* private window */ }
  };
  try { hide.checked = localStorage.getItem('rubik-hide-formulas') === '1'; } catch (e) { /* private window */ }
  hide.addEventListener('change', () => {
    cover();
    if (hide.checked) list.querySelectorAll('[data-do="reset"]:not(:disabled)').forEach(button => button.click());
  });
  cover();
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (target) { target.querySelector('details')?.setAttribute('open', ''); target.scrollIntoView(); }
})();
