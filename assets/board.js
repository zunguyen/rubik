/* One case at a time: tabs for the groups, a cube to play with, and the formula as keys (Figma: General UI › Rubik › Wireframe - 1).
   The data comes from the lesson. Kit.still() prints the same cases as plain cards for guide.html and the tests. */
(() => {
  const { inside, nice, words, times } = Kit;
  const icon = d => `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d.map(x => `<path d="${x}"/>`).join('')}</svg>`;
  const ICON = {
    play: icon(['M6 3l14 9-14 9z']), pause: icon(['M9 5v14', 'M15 5v14']),
    again: icon(['m17 2 4 4-4 4', 'M3 11v-1a4 4 0 0 1 4-4h14', 'm7 22-4-4 4-4', 'M21 13v1a4 4 0 0 1-4 4H3']),
    look: icon(['M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2', 'm15.194 13.707 3.814 1.86-1.86 3.814', 'M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4'])
  };
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), ease = u => u * u * (3 - 2 * u), wait = ms => new Promise(ok => setTimeout(ok, ms));
  const html = board => `<section class="goal"><div><h2>Mục tiêu</h2><p>${board.goal}</p></div>${board.picture()}</section>
    ${board.before ? `<div class="prep">${board.before()}</div>` : ''}
    <section id="tim"><h2 class="big">Các trường hợp</h2>${board.how ? `<p class="how">${board.how}</p>` : ''}
      <i id="tab-truong-hop"></i><div class="pin"><div class="seg" role="tablist" aria-label="Các trường hợp">${board.groups.map((g, i) => `<button type="button" role="tab" data-g="${i}">${g.name}</button>`).join('')}</div>${board.pick ? `
        <div class="drop"><button type="button" class="drop-b" aria-expanded="false" aria-controls="chon-hinh"><i aria-hidden="true"></i><span></span></button><div class="drop-p" id="chon-hinh" hidden></div></div>` : '<div class="pics" role="group" aria-label="Các trường hợp trong nhóm" hidden></div>'}</div>
      <div class="board"><div class="stage"><svg class="cube" viewBox="54 16 232 248" role="img" aria-label="Khối Rubik, kéo ngang để đổi góc nhìn"></svg><div class="top-view" hidden></div>
          <div class="ctl"><button type="button" data-do="play" aria-label="Chạy công thức">${ICON.play}</button><button type="button" data-do="again" aria-label="Về đầu">${ICON.again}</button><button type="button" data-do="look" aria-label="Về góc nhìn ban đầu">${ICON.look}</button></div></div>
        <div class="info"><h3 class="info-t" aria-live="polite"></h3><p class="say"></p>
          <h3 class="fm-t">Công thức<span></span></h3><div class="keys"></div><p class="wd"></p><p class="because"></p></div></div></section>`;

  function mount(app, board, changed) {
    const root = app.querySelector('#tim'), drop = root.querySelector('.drop-b'), panel = root.querySelector('.drop-p'), small = (c, label = '') => Kit.cube({ state: c.start, ring: c.follow, view: c.view, bold: 8 }, label);
    const box = app.querySelector('.board'), svg = box.querySelector('svg.cube'), tabs = [...app.querySelectorAll('[data-g]')], keys = box.querySelector('.keys');
    const act = name => box.querySelector(`[data-do="${name}"]`);
    const flat = box.querySelector('.top-view'), pics = root.querySelector('.pics');
    let g = 0, i = 0, c, list, states, ids = [], raw = null, size = 0, at = 0, view, run = 0, busy = false;
    const paint = anim => { svg.innerHTML = inside({ state: states[at], view, ring: ids.map(k => states[at][k].p), same: at || anim ? [] : c.same, anim, bold: 5 }); };
    // A formula done several times shows its keys once; the line above them counts the rounds.
    const round = () => Math.min(Math.floor(at / size), c.times - 1);
    const sync = () => {
      const now = at - round() * size;
      keys.querySelectorAll('button').forEach((k, n) => { k.classList.toggle('due', n === now); k.classList.toggle('done', n < now); });
      box.querySelector('.fm-t span').textContent = c.times < 2 ? '' : at ? `Đang làm lần ${round() + 1} trong ${c.times}` : `Làm ${c.times} lần`;
      if (raw) flat.innerHTML = c.flat(raw[at], !at);
      act('play').innerHTML = busy ? ICON.pause : ICON.play;
      act('play').setAttribute('aria-label', busy ? 'Dừng' : 'Chạy công thức');
    };
    const halt = () => { run++; busy = false; };
    // Some cases start seen from below and end seen from above.
    const look = n => c.endView ? c.view.map((v, k) => v + (c.endView[k] - v) * n / list.length) : [...c.view];
    function step(id) {
      const { axis, sign, angle } = params(list[at]), began = performance.now(), ms = list[at].includes('2') ? 620 : 420;
      return new Promise(ok => {
        const draw = time => {
          if (id !== run) return ok(false);
          const u = calm.matches ? 1 : Math.min(1, Math.max(0, time - began) / ms);
          if (c.endView) view = look(at + ease(u));
          if (u === 1) { at++; paint(); sync(); return ok(true); }
          paint({ axis, sign, angle, progress: ease(u) });
          requestAnimationFrame(draw);
        };
        requestAnimationFrame(draw);
      });
    }
    async function to(target) {
      halt();
      const id = run;
      if (target < at) { at = target; if (c.endView) view = look(at); paint(); return sync(); }
      busy = true; sync();
      while (at < target) { if (!await step(id)) return; if (at < target) await wait(calm.matches ? 400 : 90); if (id !== run) return; }
      busy = false; sync();
    }
    function show(group, item) {
      halt();
      g = group; i = item; c = { ...board.groups[g].items[i] }; c.times ||= 1; c.view ||= [.65, .48]; c.same ||= []; size = split(c.moves).length; list = split(times(c.moves, c.times)); at = 0; view = [...c.view];
      const follow = from => list.reduce((all, m) => [...all, turn(all.at(-1), m)], [from]);
      states = follow(c.start); raw = c.flat ? follow(c.raw) : null; flat.hidden = !raw;
      ids = (c.follow || []).map(p => c.start.findIndex(k => Kit.same3(k.p, p)));
      const n = board.groups[g].items.length;
      tabs.forEach((t, k) => t.setAttribute('aria-selected', k === g));
      // A tab with one case shows its title here. With more, the chosen picture above is the title.
      box.querySelector('.info-t').textContent = c.title; box.querySelector('.info-t').hidden = n > 1;
      // Two or three cases stand side by side with their pictures, so none of them can be missed.
      if (pics) {
        pics.hidden = n < 2; box.classList.toggle('with-pics', n > 1);
        if (pics.dataset.g !== String(g)) { pics.dataset.g = g; pics.innerHTML = n < 2 ? '' : board.groups[g].items.map((x, k) => `<button type="button" data-i="${k}">${small(x)}<span>${x.short}</span></button>`).join(''); }
        [...pics.children].forEach((b, k) => b.setAttribute('aria-pressed', k === i));
      }
      box.querySelector('.say').innerHTML = Kit.loud(c);
      box.querySelector('.because').innerHTML = c.why ? `<strong>${c.say || 'Vì sao?'}</strong> ${c.why}` : '';
      if (drop) { drop.firstElementChild.innerHTML = small(c); drop.querySelector('span').innerHTML = `${c.sec} <small>kiểu ${i + 1} trong ${n}</small>`; drop.setAttribute('aria-label', `${c.sec}, kiểu ${i + 1} trong ${n}. Đổi hình khác`); }
      box.querySelector('.wd').textContent = c.spoken ? words(c.moves) : '';
// Eight keys fill a row. A cluster stays together and carries its name; one longer than a row goes on in the next.
      let k = 0;
      const key = m => `<button type="button" data-k="${k}" aria-label="Xoay tới nước ${++k}: ${nice(m)}">${nice(m)}</button>`;
      const blocks = formulaChunks(c.moves, !!c.end).flatMap(chunkParts).flatMap(x => { const rows = []; for (let n = 0; n < x.moves.length; n += 8) rows.push({ ...x, moves: x.moves.slice(n, n + 8), label: n ? '' : x.label }); return rows; });
      // The name of U-perm's last beat goes on its right, where it costs no height. If another key stands there, the colour alone keeps the beat together.
      const beside = x => x.tone === 'uperm' && x.moves.length === 3;
      blocks.forEach((x, n) => { if (beside(x) && blocks[n + 1]) x.label = ''; });
      keys.innerHTML = blocks.map(x => `${x.row ? '<i></i>' : ''}<div class="blk${x.tone ? ' k-' + x.tone : ''}${x.shade ? ' deep' : ''}${beside(x) ? ' beside' : ''}" style="--n:${x.moves.length}"${x.label ? ` role="group" aria-label="${x.label}"` : ''}>${x.label ? `<small>${x.label}</small>` : ''}${x.moves.map(key).join('')}</div>`).join('');
      keys.classList.toggle('many', size > 13);
      keys.classList.toggle('most', size > 24);
      paint(); sync();
    }
    // On a phone the tabs stay at the top. If the cube has slipped under them, bring it back so the new case is seen whole.
    const pin = app.querySelector('.pin');
    // The patch above the tabs is there only while they are pinned. Before that it would cover the text above.
    new IntersectionObserver(([e]) => pin.classList.toggle('pinned', !e.isIntersecting && e.boundingClientRect.top < 0), { rootMargin: '0px 0px 100000px' }).observe(root.querySelector('#tab-truong-hop'));
    const reveal = () => {
      if (getComputedStyle(pin).position !== 'sticky') return;
      const gap = box.getBoundingClientRect().top - pin.getBoundingClientRect().bottom;
      if (gap < 0) scrollBy({ top: gap, behavior: calm.matches ? 'auto' : 'smooth' });
    };
    const move = (group, item) => { show(group, item); reveal(); changed(c.id); };
    /* The list of pictures drops down from the tabs, under a heading for each kind. It covers the case while the reader picks. */
    function pick(on) {
      if (!drop || panel.hidden === !on && !on) return;
      panel.hidden = !on; drop.setAttribute('aria-expanded', on);
      if (!on) return;
      const items = board.groups[g].items, secs = [...new Set(items.map(x => x.sec))];
      panel.innerHTML = `<p>${board.pick}</p>${secs.map(sec => `<h3>${sec}</h3><div class="drop-g">${items.map((x, n) => x.sec === sec ? `<button type="button" data-i="${n}"${n === i ? ' aria-current="true"' : ''} aria-label="Trường hợp ${n + 1}. ${x.text}">${small(x)}<span>${n + 1}</span></button>` : '').join('')}</div>`).join('')}${board.foot ? `<p>${board.foot}</p>` : ''}`;
      panel.scrollTop = 0;
      const over = panel.getBoundingClientRect().bottom + 12 - innerHeight + (document.getElementById('bar')?.offsetHeight || 0), room = pin.getBoundingClientRect().top;
      if (over > 0 && room > 0) scrollBy({ top: Math.min(over, room), behavior: calm.matches ? 'auto' : 'smooth' });
    }
    app.onclick = event => { if (drop && !panel.hidden && !event.target.closest('.pin')) pick(false); };
    root.addEventListener('keydown', event => { if (drop && event.key === 'Escape' && !panel.hidden) { pick(false); drop.focus(); } });
    // The listeners sit on this lesson's own section, so they leave with it.
    root.addEventListener('click', event => {
      const small = event.target.closest('[data-i]');
      if (event.target.closest('.drop-b')) return pick(panel.hidden);
      if (small) { if (drop) { pick(false); drop.focus({ preventScroll: true }); } return move(g, +small.dataset.i); }
      const tab = event.target.closest('[data-g]'), key = event.target.closest('[data-k]'), name = event.target.closest('[data-do]')?.dataset.do;
      if (tab && drop) { const same = +tab.dataset.g === g; if (!same) { show(+tab.dataset.g, 0); changed(c.id); } return pick(!same || panel.hidden); }
      if (tab) return move(+tab.dataset.g, 0);
      if (key) return to(round() * size + +key.dataset.k + 1);
      if (name === 'play') { if (busy) { halt(); paint(); return sync(); } if (at === list.length) at = 0; return to(list.length); }
      if (name === 'again') return to(0);
      if (name === 'look') { view = look(at); if (!busy) paint(); }
    });
    // Dragging sideways turns the view; dragging up or down with a finger still scrolls the page.
    let grab = null;
    svg.addEventListener('pointerdown', e => { grab = { x: e.clientX, y: e.clientY, view: [...view] }; svg.setPointerCapture(e.pointerId); });
    svg.addEventListener('pointermove', e => { if (!grab) return; view = [grab.view[0] - (e.clientX - grab.x) * .011, Math.max(-1.2, Math.min(1.2, grab.view[1] + (e.pointerType === 'mouse' ? (e.clientY - grab.y) * .009 : 0)))]; if (!busy) paint(); });
    ['pointerup', 'pointercancel'].forEach(n => svg.addEventListener(n, () => { grab = null; }));
    const find = id => { for (const [a, x] of board.groups.entries()) { const b = x.items.findIndex(y => y.id === id || y.group === id); if (b >= 0) return [a, b]; } return null; };
    show(0, 0);
    // Where an address lands: a case under its tabs, the section itself at its heading when there is something to read first.
    const place = id => id === 'tim' && board.how || getComputedStyle(pin).position !== 'sticky' ? root : root.querySelector('#tab-truong-hop');
    return { place, has: id => !!find(id), show: id => show(...(find(id) || [0, 0])), stop: halt };
  }
  globalThis.Board = { html, mount };
})();
