/* Pages of the lesson site: home, and one page per lesson. #oll opens a lesson, #oll/ten-the opens it at that card. */
(() => {
  const { TURNERS, frame, inside, formula, cube, words, step } = Kit;
  const LESSONS = [...BASIC_LESSONS, ...CFOP_LESSONS], byId = id => LESSONS.find(l => l.id === id), STEPS = LESSONS.filter(l => l.step), CFOP = LESSONS.filter(l => l.group === 'cfop');
  const app = document.getElementById('app'), bar = document.getElementById('bar');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const memory = { get() { try { return localStorage.getItem('rubik-lesson'); } catch { return null; } }, set(v) { try { localStorage.setItem('rubik-lesson', v); } catch { /* private window */ } } };
  const picture = id => cube(LESSON_GOALS[id], '');

  /* ---- cubes that turn ---- */
  let playing = null;
  const svgOf = button => (button.closest('.demo') || button).querySelector('svg');
  const wait = ms => new Promise(ok => setTimeout(ok, ms));
  function stop(reset = true) {
    if (!playing) return;
    const { button, t, label } = playing;
    playing = null;
    button.classList.remove('on');
    if (label) label.textContent = 'Play';
    button.closest('.demo')?.querySelectorAll('.now').forEach(r => r.classList.remove('now'));
    if (reset) { t.now = 0; t.look = t.view; svgOf(button).innerHTML = frame(t); }
  }
  const ease = u => u * u * (3 - 2 * u);
  const lookAt = (t, n) => t.view.map((v, i) => v + (t.endView[i] - v) * n / t.list.length);
  // One turn of one layer, or of the whole cube (y).
  function animate(svg, t, me, ms) {
    const m = t.list[t.now], from = t.now;
    return new Promise(ok => {
      const began = performance.now();
      const draw = time => {
        if (playing !== me) return ok(false);
        const u = calm.matches ? 1 : Math.min(1, Math.max(0, time - began) / ms), e = ease(u);
        t.look = lookAt(t, from + e);
        if (u === 1) { t.now = from + 1; svg.innerHTML = frame(t); return ok(true); }
        if (m[0] === 'y') svg.innerHTML = frame(t, null, (m === 'y' ? 1 : -1) * e * Math.PI / 2);
        else { const { axis, sign, angle } = params(m); svg.innerHTML = frame(t, { axis, sign, angle, progress: e }); }
        requestAnimationFrame(draw);
      };
      requestAnimationFrame(draw);
    });
  }
  async function play(button, t, from = 0, to = t.list.length) {
    const demo = button.closest('.demo'), rows = demo ? [...demo.querySelectorAll('.demo-r button')] : [], whole = from === 0 && to === t.list.length;
    stop(false);
    const me = playing = { button, t, label: whole ? button.querySelector('span') : null }, svg = svgOf(button);
    if (!button.classList.contains('play')) me.label = null;
    // Playing one sentence marks that sentence only; the Play button stays free to run the whole thing.
    if (whole) button.classList.add('on');
    if (me.label) me.label.textContent = 'Dừng';
    t.now = from; t.look = lookAt(t, from); svg.innerHTML = frame(t);
    const quick = to - from > 9 ? 300 : 520;
    for (let i = from; i < to; i++) {
      rows.forEach(r => r.classList.toggle('now', i >= +r.dataset.from && i < +r.dataset.to));
      await wait(calm.matches ? 500 : i === from ? 180 : rows.some(r => +r.dataset.from === i) ? 520 : 110);
      if (playing !== me || !await animate(svg, t, me, t.list[i].includes('2') ? quick * 1.5 : quick)) return;
    }
    await wait(1400);
    if (playing !== me) return;
    // A picture goes back to the case it shows; a demo keeps the result, so the last sentence can be read next to it.
    stop(!demo);
  }

  /* ---- letters pad ---- */
  const FACES = { R: 'R', L: 'L', U: 'U', D: 'D', F: 'F', B: 'B' };
  function pad(box) {
    const t = { list: [], states: [solved()], ids: [], view: [.65, .48], endView: [.65, .48], look: [.65, .48], now: 0, bold: 5 };
    const still = () => inside({ state: t.states[t.now], labels: FACES });
    const names = ['R', 'L', 'U', 'D', 'F', 'B'];
    box.className = 'pad';
    box.innerHTML = `<svg class="cube" viewBox="54 16 232 248" role="img" aria-label="Khối Rubik">${still()}</svg><p aria-live="polite">Bấm một chữ</p><div class="pad-k">${[...names, ...names.map(n => n + "'")].map(m => `<button type="button" data-m="${m}">${m.replace("'", '′')}</button>`).join('')}</div>`;
    const svg = box.querySelector('svg'), say = box.querySelector('p');
    box.addEventListener('click', async event => {
      const key = event.target.closest('[data-m]');
      if (!key) return;
      stop();
      const m = key.dataset.m, me = playing = { button: key, t: { ...t, view: t.view }, label: null };
      box.querySelectorAll('.now').forEach(k => k.classList.remove('now'));
      key.classList.add('now');
      say.innerHTML = `<b>${m.replace("'", '′')}</b> ${words(m)}`;
      t.list[t.now] = m; t.states[t.now + 1] = step(t.states[t.now], m);
      const { axis, sign, angle } = params(m), began = performance.now(), base = t.states[t.now];
      t.now++;
      // The back and the bottom are out of sight, so tip the cube while they turn.
      const lean = m[0] === 'B' ? [2.3, 0] : m[0] === 'D' ? [0, -.95] : m[0] === 'L' ? [-1.3, 0] : [0, 0];
      await new Promise(ok => {
        const long = lean.some(Boolean) ? 1500 : 620;
        const draw = time => {
          const u = calm.matches ? 1 : Math.min(1, Math.max(0, time - began) / long);
          const tip = !lean.some(Boolean) ? 0 : u < .3 ? ease(u / .3) : u > .75 ? ease((1 - u) / .25) : 1, spin = lean.some(Boolean) ? Math.min(1, Math.max(0, (u - .3) / .4)) : u;
          if (u === 1 || playing !== me) { svg.innerHTML = still(); return ok(); }
          svg.innerHTML = inside({ state: base, view: [.65 + lean[0] * tip, .48 + lean[1] * tip], anim: { axis, sign, angle, progress: ease(spin) }, labels: FACES });
          requestAnimationFrame(draw);
        };
        requestAnimationFrame(draw);
      });
      if (playing === me) playing = null;
    });
  }

  /* ---- quiz ---- */
  function quiz(box, q) {
    let item = null;
    const pic = box.querySelector('.quiz-p'), out = box.querySelector('.quiz-a');
    const ask = () => {
      const last = item, others = q.items.filter(i => i !== last);
      item = others[Math.floor(Math.random() * others.length)] || last;
      pic.innerHTML = item.pic ? item.pic(Math.floor(Math.random() * (item.spin || 1))) : `<b>${item.big}</b>`;
      out.innerHTML = '';
    };
    box.querySelector('[data-q=show]').addEventListener('click', () => { out.innerHTML = `<p>${item.answer}</p>${item.moves ? formula(item.moves) : ''}`; });
    box.querySelector('[data-q=next]').addEventListener('click', ask);
    ask();
  }

  /* ---- pages ---- */
  // Home shows one group at a time, by how far the reader is, so a new method never adds a tab. The address (#nhom/giai-nhanh) lets Back and a shared link open the same group.
  const GROUPS = [
    { id: 'lam-quen', name: 'Làm quen', note: 'Đọc một lần trước khi vào 7 bước. Đã biết các chữ R, U, F nghĩa là gì thì bỏ qua.', rows: () => byId('lam-quen').parts().map(x => ({ ...x, id: 'lam-quen/' + x.id })) },
    { id: 'co-ban', name: '7 bước cơ bản', note: 'Đang làm dở? Bấm vào hình đầu tiên mà khối của bạn chưa giống.', rows: () => STEPS.map(l => ({ ...l, picture: picture(l.id) })) },
    { id: 'giai-nhanh', name: 'Giải nhanh', note: 'Cách CFOP, học khi bạn đã tự giải được khối. Bấm vào hình đầu tiên mà khối của bạn chưa giống.', rows: () => [{ ...byId('dau-cong-trang'), short: 'Giống bước 1 của cách cơ bản' }, ...CFOP].map(l => ({ ...l, picture: picture(l.id) })) }
  ];
  const groupOf = l => GROUPS.find(g => g.id === (!l || l.id === 'lam-quen' ? 'lam-quen' : l.group ? 'giai-nhanh' : 'co-ban'));
  const panel = g => `<p>${g.note}</p><ol class="list">${g.rows().map((x, i) => `<li><a href="#${x.id}">${x.picture}<div><b>${g.id === 'lam-quen' ? '' : i + 1 + '. '}${x.name}</b>${x.short ? `<span>${x.short}</span>` : ''}</div></a></li>`).join('')}</ol>`;
  const tabs = g => GROUPS.map(x => `<a role="tab" href="#nhom/${x.id}" aria-selected="${x === g}">${x.name}</a>`).join('');
  function home(spot) {
    const last = byId(memory.get()), g = GROUPS.find(x => x.id === spot) || groupOf(last);
    return `<div class="home"><h1>Học giải khối Rubik</h1>
      <p>Chưa biết gì cũng học được. Bước nào cũng có hình để so với khối trên tay.</p>
      ${last ? `<a class="go" href="#${last.id}">Học tiếp: ${last.name}</a>` : '<a class="go" href="#lam-quen">Bắt đầu học</a>'}
      <div class="tabs" role="tablist" aria-label="Chọn phần muốn học">${tabs(g)}</div><div id="nhom" role="tabpanel">${panel(g)}</div></div>`;
  }
  // Where the reader is, and a way to anywhere else: which group, then which lesson. The phone opens its own picker.
  const PATHS = [{ name: 'Làm quen', list: [byId('lam-quen')] }, { name: '7 bước cơ bản', list: STEPS }, { name: 'CFOP', list: [byId('dau-cong-trang'), ...CFOP] }];
  const pathOf = l => PATHS.find(x => x === PATHS[2] ? CFOP.includes(l) : x.list.includes(l)), title = x => x.crumb || x.name;
  const pick = (label, now, options) => `<label class="sel"><span aria-hidden="true">${now}</span><select aria-label="${label}">${options}</select></label>`;
  const option = (value, name, on) => `<option value="${value}"${on ? ' selected' : ''}>${name}</option>`;
  function crumb(l) {
    const path = pathOf(l), first = x => x === PATHS[2] ? 'f2l' : x.list[0].id;
    return `<nav class="crumb" aria-label="Chọn bài">${pick('Chọn phần', path.name, PATHS.map(x => option(x === path ? l.id : first(x), x.name, x === path)).join(''))}${path.list.length > 1 ? `<i aria-hidden="true"></i>${pick('Chọn bài', `${path.list.indexOf(l) + 1}. ${title(l)}`, path.list.map((x, k) => option(x.id, `${k + 1}. ${title(x)}`, x === l)).join(''))}` : ''}</nav>`;
  }
  const menu = document.getElementById('menu');
  function fillMenu(l) {
    const path = l && pathOf(l);
    menu.querySelector('.menu-p').innerHTML = PATHS.map(x => x.list.length === 1 ? `<a href="#${x.list[0].id}"${x === path ? ' aria-current="page"' : ''}>${x.name}</a>`
      : `<details name="nhom"${x === path ? ' open' : ''}><summary>${x.name}</summary><ol>${x.list.map((y, k) => `<li><a href="#${y.id}"${y === l && x === path ? ' aria-current="page"' : ''}>${k + 1}. ${title(y)}</a></li>`).join('')}</ol></details>`).join('')
      + '<a href="cong-thuc.html">Công thức</a><a href="practice.html">Luyện tập</a>';
  }
  function lesson(l) {
    const next = LESSONS.filter(x => x.group === l.group)[LESSONS.filter(x => x.group === l.group).indexOf(l) + 1];
    return `${crumb(l)}<h1 id="hieu">${l.name}</h1>${l.board ? `${Board.html(l.board)}<div class="theory" id="ly-thuyet"><h2 class="big">Lý thuyết</h2>` : ''}${l.body()}
      <section class="part" id="kiem-tra"><h2>Tự kiểm tra</h2><p>${l.quiz.ask} Nghĩ xong rồi hãy xem đáp án.</p>
        <div class="quiz"><div class="quiz-p"></div><div class="quiz-k"><button type="button" class="btn main" data-q="show">Xem đáp án</button>${l.quiz.items.length > 1 || l.quiz.items[0].spin ? `<button type="button" class="btn" data-q="next">${l.quiz.items[0].big ? 'Chữ khác' : 'Hình khác'}</button>` : ''}</div></div>
        <div class="quiz-a" aria-live="polite"></div>
        ${l.practice ? `<a class="btn" href="practice.html?case=${l.practice}">Tập trên khối 3D</a>` : ''}</section>${l.board ? '</div>' : ''}
      ${next ? `<a class="next" href="#${next.id}">${picture(next.id)}<div><small>Học tiếp</small><b>${next.name}</b></div></a>` : l.id === 'xoay-goc' ? '<a class="next" href="#f2l">' + picture('f2l') + '<div><small>Muốn giải nhanh hơn</small><b>Học CFOP, bắt đầu từ F2L</b></div></a>' : '<a class="next" href="practice.html">' + picture('pll-canh') + '<div><small>Học hết rồi</small><b>Xáo khối và luyện tập</b></div></a>'}`;
  }

  /* ---- moving around: Back always returns to where the reader was ---- */
  let current = null, board = null;
  const parse = () => { const [id, spot] = decodeURIComponent(location.hash.slice(1)).split('/'); return { id: byId(id) ? id : '', spot }; };
  const smooth = () => calm.matches ? 'auto' : 'smooth';
  function open({ y = null, jump = false } = {}) {
    const { id, spot } = parse(), fresh = id !== current;
    if (fresh) {
      stop(false); board?.stop(); board = null; TURNERS.length = 0; current = id;
      const l = byId(id);
      app.innerHTML = l ? lesson(l) : home(spot);
      document.title = (l ? l.name + ' · ' : '') + 'Học giải khối Rubik 3×3';
      // A lesson with a board follows the wireframe: no bar, the tabs of the board do that job.
      document.body.classList.toggle('in-lesson', !!l && !l.board);
      document.body.classList.toggle('paper', !!l?.board);
      bar.hidden = !l || !!l.board;
      fillMenu(l);
      if (l) {
        memory.set(id);
        bar.innerHTML = [['hieu', 'Giải thích'], ['tim', 'Các trường hợp'], ['kiem-tra', 'Tự kiểm tra']].filter(([a]) => document.getElementById(a)).map(([a, name]) => `<a href="#${id}/${a}">${name}</a>`).join('');
        app.querySelectorAll('[data-pad]').forEach(pad);
        quiz(app.querySelector('#kiem-tra'), l.quiz);
        if (l.board) board = Board.mount(app, l.board, x => { history.replaceState({ y: scrollY }, '', `#${id}/${x}`); });
      }
      if (jump) app.focus({ preventScroll: true });
    }
    menu.open = false;
    if (board) board.show(spot);
    const target = current && spot && document.getElementById(board?.has(spot) ? 'tim' : spot);
    if (y !== null) scrollTo(0, y);
    else if (!target || spot === 'hieu') scrollTo({ top: 0, behavior: fresh ? 'auto' : smooth() });
    else {
      target.scrollIntoView({ behavior: fresh ? 'auto' : smooth(), block: 'start' });
      if (target.matches('.card, .group')) { target.classList.remove('hit'); void target.offsetWidth; target.classList.add('hit'); target.tabIndex = -1; target.focus({ preventScroll: true }); }
    }
    where();
  }
  const keep = () => history.replaceState({ y: scrollY }, '');
  history.scrollRestoration = 'manual';
  addEventListener('popstate', event => open({ y: event.state?.y ?? null }));
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]'), tab = event.target.closest('.tabs a');
    if (tab) { // same page, other group: nothing jumps, and Back does not walk through the tabs
      event.preventDefault();
      history.replaceState(history.state, '', tab.hash);
      const g = GROUPS.find(x => x.id === tab.hash.split('/')[1]);
      document.getElementById('nhom').innerHTML = panel(g);
      return app.querySelectorAll('.tabs a').forEach(a => a.setAttribute('aria-selected', a === tab));
    }
    if (link && !event.metaKey && !event.ctrlKey && !event.shiftKey && link.origin === location.origin && link.pathname === location.pathname && link.hash !== undefined && (link.getAttribute('href')[0] === '#' || link.closest('.top-brand'))) {
      event.preventDefault();
      keep(); history.pushState(null, '', link.hash || location.pathname);
      return open({ jump: true });
    }
    if (menu.open && !menu.contains(event.target)) menu.open = false;
    const line = event.target.closest('.demo-r button'), button = event.target.closest('[data-turn]');
    if (line?.classList.contains('now')) return stop();
    if (line) { const box = line.closest('.demo'); return play(box.querySelector('.play'), TURNERS[box.dataset.demo], +line.dataset.from, +line.dataset.to); }
    if (button) { if (playing?.button === button && button.classList.contains('on')) stop(); else { stop(); play(button, TURNERS[button.dataset.turn]); } }
  });

  app.addEventListener('change', event => {
    if (!event.target.matches('.sel select')) return;
    keep(); history.pushState(null, '', '#' + event.target.value);
    open({ jump: true });
  });
  addEventListener('keydown', event => { if (event.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });

  // Which part of the lesson is on screen.
  function where() {
    if (bar.hidden) return;
    const links = [...bar.children], line = scrollY + innerHeight * .4, end = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
    let now = 0;
    links.forEach((a, i) => { const el = document.getElementById(a.hash.split('/')[1]); if (el.getBoundingClientRect().top + scrollY <= line) now = i; });
    if (end) now = links.length - 1;
    links.forEach((a, i) => i === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  }
  // The place is kept after every scroll, so a reload opens at the same spot.
  let resting = 0;
  addEventListener('scroll', () => { where(); clearTimeout(resting); resting = setTimeout(keep, 200); }, { passive: true });
  addEventListener('resize', where);

  open({ y: history.state?.y ?? null });
})();
