/* Page "Công thức cần thuộc". Formulas and start states come from the lessons, so they can never differ from them. */
(() => {
  const cases = METHODS.flatMap(method => method.steps).flatMap(step => step.cases);
  const lessonCase = id => cases.find(c => c.id === id);
  const esc = value => String(value).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  const { P, is, at, show, LAST, LAMPS, HIGH, FROM_LEFT } = Kit;

  // These are one block in the shared data; cut them where the hand pauses.
  const CUTS = { sune: [4, 3], antisune: [3, 4], adjacent: [7, 1], one: [3, 1, 3, 1] };
  // Pictures for the lower layers: finished part and the ringed piece in colour, the rest grey.
  const corner = s => Kit.cube({ state: show(s, k => is.centre(k) || is.edge(k) && k.p[1] === -1 || at(P.corner)(k)), ring: [P.corner] }, '');
  const middle = view => s => Kit.cube({ state: show(s, k => is.centre(k) || k.p[1] === -1 || at(P.topFront)(k)), ring: [P.topFront], view }, '');
  const last = s => Kit.cube({ state: show(s, k => is.centre(k) || k.p[1] < 1 || is.edge(k) || at(P.corner)(k)), ring: [P.corner] }, '');
  const flat = (focus, rings = [], options = {}) => s => topDiagram(s, focus, rings, options);
  const cross = s => Kit.cube({ state: LAST.cross(s), view: HIGH }, '');
  const yellow = ring => (s, left) => Kit.cube({ state: LAST.yellowCorners(s), ring: [ring], view: left ? FROM_LEFT : HIGH }, '');
  const lamps = s => Kit.cube({ state: LAST.cornerSides(s), same: LAMPS.L, view: FROM_LEFT }, '');
  const goes = (side, view) => s => Kit.cube({ state: s, same: [[P.topFront, P.front], [side, side]], view }, '');
  /* group: heading above the first card of each group. lesson: where the reason is explained.
     holds: [case, moves before it looks like that, caption, true when seen from the left].
     draw: 3D wherever the sides in view are enough; from above only when all four sides must be compared.
     once: the case repeats a cluster, and the card shows that cluster one time. */
  const CARDS = [
    { group: '7 bước cơ bản',
      id: 'corner-1', name: 'Cụm bốn nước', goal: 'lắp góc trắng', lesson: ['tang-1', 'Tầng 1'],
      holds: [['corner-1', '', 'Ô trắng ở mặt phải: 1 lần'], ['corner-3', '', 'Ô trắng ở mặt trên: 3 lần'], ['corner-5', '', 'Ô trắng ở mặt trước: 5 lần']], draw: corner,
      setup: 'Đưa góc trắng tới phía trước, bên phải của tầng trên (U), ngay trên chỗ của nó. Lặp cụm này tới khi góc vào đúng màu.',
      memory: 'Phải lên, trên qua trái, phải xuống, trên qua phải.',
      after: 'Cụm này còn nằm giữa công thức dấu cộng vàng ở bước 4.'
    },
    {
      id: 'right', name: 'Tầng 2, vào bên phải', goal: 'lắp viên cạnh', lesson: ['tang-2', 'Tầng 2'],
      holds: [['right', '', 'Ô trên đỉnh cùng màu với mặt phải']], draw: middle(),
      setup: 'Viên cạnh ở phía trước, ô ở mặt trước (F) nằm ngay trên ô tâm cùng màu. Ô trên đỉnh của nó giống mặt phải (R).',
      memory: 'Bốn nước đầu ghép góc trắng với viên cạnh thành cặp, bốn nước sau đưa cả cặp xuống.',
      after: 'Hai tầng dưới phải còn nguyên, thêm một viên cạnh vào đúng chỗ.'
    },
    {
      id: 'left', name: 'Tầng 2, vào bên trái', goal: 'lắp viên cạnh', lesson: ['tang-2', 'Tầng 2'],
      holds: [['left', '', 'Ô trên đỉnh cùng màu với mặt trái. Hình nhìn từ bên trái']], draw: middle([-.65, .48]),
      setup: 'Viên cạnh ở phía trước, ô ở mặt trước (F) nằm ngay trên ô tâm cùng màu. Ô trên đỉnh của nó giống mặt trái (L).',
      memory: 'Là công thức bên phải soi gương: đổi R thành L, nước nào cũng xoay ngược chiều.',
      after: 'Hai tầng dưới phải còn nguyên, thêm một viên cạnh vào đúng chỗ.'
    },
    {
      id: 'line', name: 'Dấu cộng vàng', goal: 'cho 4 viên cạnh ở tầng trên', lesson: ['dau-cong-vang', 'Dấu cộng vàng'],
      holds: [['line', '', 'Nằm ngang: 1 lần'], ['L', '', 'Phía sau, bên trái: 2 lần'], ['dot', '', '1 lần, đưa chữ L về hình giữa, rồi 2 lần']], draw: cross,
      setup: 'Chỉ nhìn 4 ô nằm sát ô tâm vàng. Xoay tầng trên (U) cho giống hình, giữ nguyên cách cầm rồi làm.',
      memory: 'F mở ra, cụm bốn nước, F′ đóng lại.',
      after: 'Đếm được 1 hoặc 3 ô vàng thì khối bị lắp sai một viên cạnh, phải tháo ra lắp lại.'
    },
    {
      id: 'adjacent', name: 'Khớp cạnh vàng', goal: 'Sune rồi thêm U', lesson: ['khop-canh', 'Khớp cạnh vàng'],
      holds: [['adjacent', '', 'Mặt sau và mặt phải đã khớp: 1 lần'], ['opposite', '', 'Mặt trước và mặt sau đã khớp: 1 lần, rồi xem lại']], draw: flat('side-edges', [], { centres: true }),
      setup: 'Vạch ngắn là viên cạnh, vạch dài là ô tâm. Xoay tầng trên (U) tới khi có 2 mặt khớp màu, rồi cầm cho giống hình.',
      memory: 'Phải lên, trên qua trái, phải xuống, trên qua trái, phải lên, trên 2 lần, phải xuống. Cuối cùng thêm một nước U.',
      after: 'Cả bốn mặt cùng khớp là xong. Chưa thì xoay tầng trên, đếm lại rồi làm thêm lần nữa.'
    },
    {
      id: 'one', name: 'Đưa góc về chỗ', goal: 'đổi chỗ 3 góc', lesson: ['dua-goc', 'Đưa góc về chỗ'],
      holds: [['one', '', 'Góc viền hồng đã đúng chỗ, để ở phía trước, bên phải']], draw: last,
      setup: 'Tìm góc có đủ ba màu của ba mặt quanh nó, cầm cho góc đó ở phía trước, bên phải. Không có góc nào như vậy thì cầm sao cũng được.',
      memory: 'U R U′, L′, U R′ U′, L. Hai cụm ba nước chỉ khác ở giữa: R rồi R′.',
      after: 'Chưa đúng cả 4 góc thì làm thêm 1 lần, góc đã đúng vẫn ở phía trước, bên phải.'
    },
    {
      id: 'finish', once: true, name: 'Xoay góc vàng', goal: 'bước cuối', lesson: ['xoay-goc', 'Xoay góc vàng'],
      holds: [['finish', '', 'Ô vàng ở mặt phải: 2 lần'], ['finish', "R' D' R D R' D' R D U", 'Ô vàng ở mặt trước: 4 lần']], draw: s => Kit.cube({ state: show(s, k => is.centre(k) || k.p[1] === 1 && is.corner(k)), ring: [P.corner] }, ''),
      setup: 'Cầm mặt vàng ở trên. Để góc chưa xong ở phía trước, bên phải. Lặp cụm này tới khi ô vàng lên mặt trên (U).',
      memory: 'Phải xuống, đáy qua trái, phải lên, đáy qua phải.',
      after: 'Hai tầng dưới rối là bình thường. Chỉ xoay tầng trên để đưa góc khác tới, giữ nguyên cách cầm. Xong hết các góc thì khối tự về.'
    },
    { group: 'CFOP: học trước',
      id: 'sune', name: 'Sune', goal: 'làm kín mặt vàng', lesson: ['oll', 'OLL'],
      holds: [
        ['sune', '', '1 góc vàng'],
        ['oll-h', 'U', 'Không góc vàng, nhìn từ bên trái', true],
        ['oll-u', '', '2 góc vàng']
      ],
      draw: yellow(P.cornerLeft),
      setup: 'Đếm góc vàng ở mặt trên (U), rồi xoay tầng trên cho góc viền hồng giống hình. Có 1 góc vàng: góc đó nằm phía trước, bên trái. Không có góc vàng: ô vàng của góc viền hồng ở mặt trái (L). Có 2 góc vàng: ô vàng của góc viền hồng ở mặt trước (F). Các góc khác không cần giống hình.',
      memory: 'Phải lên, trên qua trái, phải xuống, trên qua trái. Rồi phải lên, trên 2 lần, phải xuống.',
      after: 'Chưa vàng hết thì đếm lại góc vàng, cầm theo hình mới và làm lại. Nhiều nhất 3 lần là xong.'
    },
    {
      id: 'pll-adjacent', name: 'T-perm', goal: 'xếp góc', lesson: ['pll-goc', 'PLL 1'],
      holds: [['pll-adjacent', '', 'Hai đèn pha ở bên trái, hình nhìn từ bên trái']], draw: lamps,
      setup: 'Mặt trên đã vàng hết. Tìm mặt bên có hai đèn pha, tức là 2 ô cùng màu ở hai đầu hàng trên. Xoay cả khối để đưa mặt đó sang bên trái (L).',
      memory: 'Bắt đầu bằng cụm bốn nước đã quen. Chỉ cần học thêm 2 cụm sau.',
      after: 'Không mặt nào có đèn pha? Cứ làm một lần. Sau đó sẽ có một mặt như vậy, đưa nó sang trái rồi làm lần nữa.'
    },
    {
      id: 'pll-ua', name: 'U-perm', goal: 'xếp cạnh', lesson: ['pll-canh', 'PLL 2'],
      holds: [['pll-ua', '', 'Mặt sau đã khớp. Ô ở phía trước giống mặt phải, trong hình là đỏ']], draw: goes(P.right, HIGH),
      setup: 'Xoay tầng trên (U) cho các góc khớp ô tâm. Có mặt bên nào đã kín một màu thì xoay cả khối để đưa mặt đó ra phía sau (B). Ô giữa hàng trên ở mặt trước (F) phải cùng màu với mặt phải (R).',
      memory: 'Tay phải làm gần hết, tay trái chỉ giữ khối. Nước cuối là R2.',
      after: 'Ô giữa hàng trên ở mặt trước (F) lại cùng màu với mặt trái (L)? Làm 2 lần liền, giữ nguyên cách cầm. Chưa mặt nào kín màu thì cứ làm một lần, rồi nhìn lại.'
    },
    { group: 'CFOP: học sau, để làm nhanh hơn',
      id: 'antisune', name: 'Sune ngược', goal: 'kín mặt vàng nhanh hơn', lesson: ['oll', 'OLL'],
      holds: [['antisune', '', '1 góc vàng ở phía sau, bên phải. Góc viền hồng có ô vàng ở mặt phải']], draw: yellow(P.corner),
      setup: 'Còn gọi là Anti Sune. Dùng khi mặt trên (U) có đúng 1 góc vàng, và xoay tầng trên thì được giống hệt hình này. Không giống thì dùng Sune.',
      memory: 'Là Sune làm ngược từ cuối lên đầu, nước nào cũng xoay ngược lại.',
      after: 'Mặt trên phải vàng hết sau 1 lần. Chưa vàng thì lúc đầu cầm chưa giống hình.'
    },
    {
      id: 'pll-ub', name: 'U-perm ngược', goal: 'xếp cạnh, chiều còn lại', lesson: ['pll-canh', 'PLL 2'],
      holds: [['pll-ub', '', 'Mặt sau đã khớp. Ô ở phía trước giống mặt trái, trong hình là cam. Hình nhìn từ bên trái']], draw: goes(P.left, FROM_LEFT),
      setup: 'Cầm giống U-perm: mặt đã kín màu ở phía sau (B). Khác một chỗ: ô giữa hàng trên ở mặt trước (F) cùng màu với mặt trái (L).',
      memory: 'Là U-perm làm ngược từ cuối lên đầu, nên bắt đầu bằng R2.',
      after: 'Chưa thuộc cái này vẫn giải được: làm U-perm 2 lần liền là ra cùng kết quả.'
    },
    {
      id: 'pll-diagonal', name: 'Y-perm', goal: 'xếp góc khi không có đèn pha', lesson: ['pll-goc', 'PLL 1'],
      holds: [['pll-diagonal', '', 'Mặt bên nào cũng có 2 ô khác màu ở hai đầu']], draw: flat('side-corners'),
      setup: 'Mặt trên đã vàng hết. Xem đủ 4 mặt bên, không mặt nào có hai đèn pha. Cầm mặt nào ở phía trước cũng được.',
      memory: 'Hai cụm dễ lẫn: R U′ R′ U′ làm trước, R U R′ U′ làm sau.',
      after: 'Xoay tầng trên cho các góc khớp màu. Các viên cạnh có thể còn sai, làm tiếp U-perm. Chưa thuộc Y-perm thì làm T-perm 2 lần, giữa hai lần nhớ đưa mặt có đèn pha sang trái.'
    }
  ];

  // Same colour for the same named block in every formula.
  const tone = name => ({ 'Sexy Move': 'sexy', 'Inverse Sexy': 'inverse', 'Modified Sexy': 'modified', 'Closing chunk': 'closing', 'Sledgehammer': 'sledge' })[name] || 'other';
  const movesOf = card => card.once ? split(lessonCase(card.id).formula) : lessonCase(card.id).moves;
  const chunksOf = card => {
    const moves = movesOf(card);
    if (!CUTS[card.id]) return formulaChunks(moves.join(' ')).map(c => ({ moves: c.moves, name: c.highlighted && c.label !== 'Mở F' ? c.label : '' }));
    let at = 0;
    return CUTS[card.id].map(size => ({ moves: moves.slice(at, at += size), name: '' }));
  };

  const list = document.getElementById('fmCards'), jump = document.getElementById('fmJump'), hide = document.getElementById('fmHide');
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  // Named blocks first, so a learner sees which ones come back in several formulas.
  document.getElementById('fmNames').innerHTML = [
    ['Sexy Move', "R U R' U'", 'cụm bốn nước, gặp nhiều nhất'],
    ['Inverse Sexy', "U R U' R'", 'Sexy Move làm ngược từ cuối lên đầu'],
    ['Modified Sexy', "R U' R' U'", 'giống Sexy Move, chỉ đổi U thành U′'],
    ['Closing chunk', "R U R' F'", 'giống Sexy Move, chỉ đổi nước cuối thành F′'],
    ['Sledgehammer', "R' F R F'", 'chỉ dùng R và F']
  ].map(([name, moves, why]) => `<li><strong class="tone-${tone(name)}">${name}</strong> <code>${displayTurn(moves)}</code><span>${why}</span></li>`).join('');

  CARDS.forEach(card => {
    const sample = lessonCase(card.id), moves = movesOf(card);
    const states = moves.reduce((all, move) => [...all, turn(all.at(-1), move)], [sample.start]);
    const anchor = document.createElement('a');
    anchor.href = '#' + card.id; anchor.textContent = card.name; jump.append(anchor);

    let index = 0;
    const formula = chunksOf(card).map(chunk => `<span class="fm-chunk${chunk.name ? ' tone-' + tone(chunk.name) : ''}"><span>${chunk.moves.map(move =>
      `<button type="button" class="fm-move" data-at="${index++}" aria-label="Xoay tới nước ${index}: ${esc(move)}">${displayTurn(move)}</button>`).join('')}</span>${chunk.name ? `<small>${esc(chunk.name)}</small>` : ''}</span>`).join('<i aria-hidden="true">·</i>');
    if (card.group) list.insertAdjacentHTML('beforeend', `<h2 class="fm-group">${card.group}</h2>`);
    const section = document.createElement('section');
    section.className = 'fm-card'; section.id = card.id;
    section.innerHTML = `<h3>${card.name}: ${card.goal}</h3>
      <div class="fm-formula">${formula}</div>
      <div class="fm-holds${card.holds.length > 1 ? ' many' : ''}">${card.holds.map(([id, spin, caption, left]) =>
        `<figure>${card.draw(apply(lessonCase(id).start, spin), left)}<figcaption>${esc(caption)}</figcaption></figure>`).join('')}</div>
      <details><summary>Cách cầm và xem từng nước</summary>
        <p>${esc(card.setup)}</p>
        <div class="fm-play"><svg viewBox="50 13 240 254" role="img" aria-label="Khối Rubik xoay theo công thức ${card.name}"></svg>
          <p class="fm-count" aria-live="polite"></p>
          <div><button type="button" class="btn" data-do="reset">Về đầu</button><button type="button" class="btn" data-do="back">Lùi</button><button type="button" class="btn btn-primary" data-do="next">Tiếp</button></div></div>
        <p class="fm-memory"><strong>Mẹo nhớ:</strong> ${esc(card.memory)}</p>
        <p><strong>Làm xong:</strong> ${esc(card.after)}</p>
        <div class="fm-links"><a class="btn" href="index.html#${card.lesson[0]}">Vì sao? Mở bài ${card.lesson[1]}</a><a class="btn" href="practice.html?case=${card.id}">Tự xoay trên khối 3D</a></div></details>`;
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
