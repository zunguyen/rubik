/* Front page: a map of the stages, then one screen at a time. The address (#tang-2/side) is the screen, so Back works. */
(() => {
  const app = document.getElementById('app');
  const esc = value => String(value).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const PINK = '#ff2d87';
  const WORDS = { R: 'Phải lên', "R'": 'Phải xuống', R2: 'Phải 2 cái', L: 'Trái xuống', "L'": 'Trái lên', U: 'Trên qua trái', "U'": 'Trên qua phải', U2: 'Trên 2 cái', F: 'Mặt trước, xoay qua phải', "F'": 'Mặt trước, xoay qua trái', F2: 'Mặt trước 2 cái' };
  let loop = 0;

  /* ---- drawing ---- */
  function lens(yaw, pitch) { // the same camera as cubeMarkup
    const eye = [Math.cos(pitch) * Math.sin(yaw), Math.sin(pitch), Math.cos(pitch) * Math.cos(yaw)], across = norm(crossV([0, 1, 0], eye)), up = crossV(eye, across);
    return { eye, project: p => [170 + dot(p, across) * 49, 140 - dot(p, up) * 49] };
  }
  const path = points => 'M' + points.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L');
  const line = (d, width, extra = '') => `<path d="${d}" fill="none" stroke="#fff" stroke-width="${width + 5}" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${PINK}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  function head(tip, from, size, colour) {
    const a = Math.atan2(tip[1] - from[1], tip[0] - from[0]), wing = t => [tip[0] - size * Math.cos(a + t), tip[1] - size * Math.sin(a + t)];
    return `<path d="${path([tip, wing(.55), wing(-.55)])}Z" fill="${colour}" stroke="#fff" stroke-width="3" stroke-linejoin="round" paint-order="stroke"/>`;
  }

  function overlay(state, yaw, pitch, marks, anim) {
    const { eye, project } = lens(yaw, pitch);
    const spin = (p, v) => anim && p[anim.axis] === anim.sign ? rotate(v, anim.axis, anim.angle * anim.progress) : v;
    const tile = (p, n, grow = .47) => {
      const axis = n.findIndex(v => v), [a, b] = [0, 1, 2].filter(i => i !== axis);
      if (dot(spin(p, n), eye) < .02) return null;
      return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]) => project(spin(p, add(add(add(p, mul(n, .5)), V(a, s * grow)), V(b, t * grow)))));
    };
    const tiles = p => p.map((v, i) => v ? V(i, v) : null).filter(Boolean).map(n => tile(p, n)).filter(Boolean);
    const middle = points => [0, 1].map(i => points.reduce((sum, p) => sum + p[i], 0) / points.length);
    let out = '';
    (marks.house || []).forEach(p => tiles(p).forEach(t => { out += line(path(t) + 'Z', 4, ' stroke-dasharray="7 8"'); }));
    [...(marks.ring || []), ...(marks.point || [])].forEach(p => tiles(p).forEach(t => { out += line(path(t) + 'Z', 5); }));
    (marks.tiles || []).forEach(([p, n]) => { const t = tile(p, n); if (t) out += line(path(t) + 'Z', 5); });
    if (marks.face) {
      const n = marks.face, axis = n.findIndex(v => v), [a, b] = [0, 1, 2].filter(i => i !== axis);
      out += line(path([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, t]) => project(add(add(mul(n, 1.5), V(a, s * 1.5)), V(b, t * 1.5))))) + 'Z', 6);
    }
    if (marks.same) {
      const shown = marks.same.map(([p, n]) => tile(p, n)).filter(Boolean), spots = shown.map(middle);
      shown.forEach(t => { out += line(path(t) + 'Z', 5); });
      const last = spots.at(-1);
      // Join tiles that are apart; the line stops at the rings so it never covers a colour.
      spots.slice(0, -1).forEach(s => {
        const gap = Math.hypot(last[0] - s[0], last[1] - s[1]), cut = 24 / gap, between = t => [s[0] + (last[0] - s[0]) * t, s[1] + (last[1] - s[1]) * t];
        if (gap > 66) out = line(path([between(cut), between(1 - cut)]), 4) + out;
      });
    }
    (marks.point || []).forEach(p => {
      const seen = tiles(p); if (!seen.length || anim) return;
      const [x, y] = middle(seen.flat());
      let away = [x - 170, y - 140]; const far = Math.hypot(...away);
      away = far < 45 ? [.78, -.62] : away.map(v => v / far);
      if (p[1] === 1 && away[1] > -.5) away = [away[0] * .6, -.9];
      if (p[1] === -1) away = [p[0] ? .88 : -.88, .48];
      const reach = far < 45 ? 26 : 34, tip = [x + away[0] * reach, y + away[1] * reach], tail = [x + away[0] * (reach + 42), y + away[1] * (reach + 42)];
      out += `<g class="nudge" style="--dx:${(away[0] * 7).toFixed(1)}px;--dy:${(away[1] * 7).toFixed(1)}px">${line(path([tail, [tip[0] + away[0] * 10, tip[1] + away[1] * 10]]), 8)}${head(tip, tail, 24, PINK)}</g>`;
    });
    return out;
  }

  // Big black arrow on the layer that has to turn.
  function turnArrow(move, yaw, pitch) {
    const { project } = lens(yaw, pitch), back = move.includes("'"), z = 1.56;
    let points;
    if (move[0] === 'F') points = Array.from({ length: 25 }, (_, i) => { const a = (215 - i * 10.4) * Math.PI / 180; return [Math.cos(a), Math.sin(a), z]; });
    else if (move[0] === 'U') points = [[1.25, 1, z], [-1.25, 1, z]];
    else if (move[0] === 'R') points = [[1, -1.25, z], [1, 1.25, z]];
    else points = [[-1, 1.25, z], [-1, -1.25, z]];
    if (back) points.reverse();
    const flat = points.map(project), tip = flat.at(-1), from = flat.at(-2), length = Math.hypot(tip[0] - from[0], tip[1] - from[1]);
    const stop = length > 30 ? [tip[0] - (tip[0] - from[0]) / length * 16, tip[1] - (tip[1] - from[1]) / length * 16] : flat.at(-2), d = path([...flat.slice(0, -1), stop]);
    return `<path d="${d}" fill="none" stroke="#fff" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#111" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>${head(tip, from, 30, '#111')}`;
  }

  const draw = (pic, anim, extra = '') => {
    const yaw = pic.yaw ?? .65, pitch = pic.pitch ?? .48;
    return cubeMarkup(pic.state, yaw, pitch, anim) + overlay(pic.state, yaw, pitch, pic, anim) + extra;
  };
  const picture = (pic, name = '') => `<svg class="cube" viewBox="44 8 252 264" role="img" aria-label="${esc(name || pic.cap || 'Khối Rubik')}">${draw(pic)}</svg>`;

  /* ---- screens ---- */
  const go = (stage, screen) => { location.hash = stage ? stage + (screen && screen !== 'start' ? '/' + screen : '') : ''; };
  const remember = id => { try { localStorage.setItem('rubik-learn', id); } catch (e) { /* private window */ } };
  const remembered = () => { try { return localStorage.getItem('rubik-learn'); } catch (e) { return null; } };

  function home() {
    const last = LEARN.find(s => s.id === remembered());
    app.innerHTML = `<header class="top"><strong>RUBIK</strong></header>
      <h1>Giải Rubik từ dưới lên</h1>
      <button class="big" type="button" data-stage="${last ? last.id : LEARN[0].id}">${last ? 'Học tiếp: ' + last.name : 'Bắt đầu'}</button>
      <p class="say">Đang chơi dở? Bấm hình đầu tiên mà khối của bạn <b>chưa giống</b>.</p>
      <ol class="map">${LEARN.map((stage, i) => `<li><button type="button" data-stage="${stage.id}">${picture(stage.goal, stage.name)}<span><b>${i ? i + '. ' : ''}${stage.name}</b>${stage.how}${stage.flipped ? '. Hình lật mặt trắng lên' : ''}</span></button></li>`).join('')}</ol>
      <h2>Khi đã giải được</h2>
      <nav class="more"><a href="cong-thuc.html">Công thức cần thuộc</a><a href="practice.html">Tự xoay trên khối 3D</a><a href="chi-tiet.html">F2L và các bài chi tiết</a></nav>`;
  }

  function screenPage(stage, key) {
    const screen = stage.screens[key], number = LEARN.indexOf(stage), next = LEARN[number + 1];
    remember(screen.kind === 'end' && next ? next.id : stage.id);
    const bar = `<header class="top"><button type="button" class="back" data-back aria-label="Quay lại"></button><strong>${stage.name}</strong><button type="button" class="aim" data-home aria-label="Đích của chặng này. Bấm để về trang đầu">${picture(stage.goal, 'Đích')}<span>Đích</span></button></header>
      <div class="bar" aria-hidden="true">${LEARN.map((_, i) => `<i${i <= number ? ' class="on"' : ''}></i>`).join('')}</div>`;
    const words = screen.text ? `<p class="say">${esc(screen.text)}</p>` : '';
    const pics = (screen.pics || []).map(pic => `<figure${pic.tag ? ` class="${pic.tag}"` : ''}>${picture(pic)}${pic.cap ? `<figcaption>${pic.tag ? `<i aria-hidden="true">${pic.tag === 'ok' ? '✓' : '✗'}</i> ` : ''}${esc(pic.cap)}</figcaption>` : ''}</figure>`);
    let body = '';
    if (screen.kind === 'look') body = `<div class="pics n${pics.length}">${pics.join(screen.arrow ? '<span class="then" aria-hidden="true">→</span>' : '')}</div>${words}<footer><button class="big" type="button" data-to="${screen.next}">${screen.button || 'Tiếp'}</button></footer>`;
    if (screen.kind === 'choose') body = `${words}<div class="options">${screen.options.map(o => `<button type="button" data-to="${o.to}">${o.pic ? picture(o.pic, o.label) : ''}<b>${esc(o.label)}</b>${o.note ? `<small>${esc(o.note)}</small>` : ''}</button>`).join('')}</div>`;
    if (screen.kind === 'end') body = `<div class="pics n1${screen.win ? ' win' : ''}">${picture(stage.goal, stage.name)}</div>${words}<footer>${next ? `<button class="big" type="button" data-stage="${next.id}">Qua ${esc(next.name)}</button>` : '<a class="big" href="practice.html">Xáo trộn rồi giải lại</a>'}<button class="plain" type="button" data-home>Về trang đầu</button></footer>`;
    if (screen.kind === 'play') body = `<div class="pics n1"><svg class="cube" viewBox="44 8 252 264" role="img" aria-label="Khối Rubik xoay từng nước"></svg></div>
      <p class="move" aria-live="polite"></p>${words}
      <footer><div class="strip" aria-hidden="true">${split(screen.moves).map(m => `<i>${m.replace("'", '′')}</i>`).join('')}</div><div class="pair"><button class="plain" type="button" data-undo>Lùi</button><button class="big" type="button" data-turn></button></div></footer>`;
    app.innerHTML = `${bar}<h1 tabindex="-1">${esc(screen.title)}</h1>${body}`;
    if (screen.kind === 'play') player(stage, screen);
  }

  // The picture keeps showing the next turn again and again until the learner has done it and taps the button.
  function player(stage, screen) {
    const moves = split(screen.moves), svg = app.querySelector('.pics svg'), label = app.querySelector('.move'), turnButton = app.querySelector('[data-turn]'), undo = app.querySelector('[data-undo]'), chips = [...app.querySelectorAll('.strip i')];
    const first = screen.start.map((k, i) => ({ ...k, i })), states = moves.reduce((all, m) => [...all, turn(all.at(-1), m)], [first]);
    const watched = screen.follow ? first.filter(k => k.p.join() === screen.follow.join()).map(k => k.i) : [];
    const view = { yaw: screen.yaw ?? .65, pitch: .48 };
    const pic = state => ({ state, ...view, ring: watched.length ? [state.find(k => k.i === watched[0]).p] : [] });
    let at = 0;
    const show = () => {
      const id = ++loop, move = moves[at], done = at === moves.length;
      chips.forEach((chip, i) => { chip.className = i < at ? 'done' : i === at ? 'now' : ''; });
      undo.disabled = !at;
      label.innerHTML = done ? 'Xong rồi!' : `<b>${WORDS[move]}</b><span>${at + 1}/${moves.length}</span>`;
      turnButton.textContent = done ? 'Tiếp' : 'Tui xoay rồi';
      const still = () => { svg.innerHTML = draw(pic(states[at]), null, done ? '' : turnArrow(move, view.yaw, view.pitch)); };
      still();
      if (done || calm.matches) return;
      const { axis, sign, angle } = params(move), began = performance.now(), WAIT = 900, TURN = 650, REST = 700, ALL = WAIT + TURN + REST;
      let phase = 'wait';
      const frame = now => {
        if (id !== loop) return;
        const t = Math.max(0, now - began) % ALL;
        if (t < WAIT) { if (phase !== 'wait') { phase = 'wait'; still(); } }
        else {
          const p = Math.min(1, (t - WAIT) / TURN);
          if (p < 1 || phase !== 'rest') svg.innerHTML = draw(pic(states[at]), { axis, sign, angle, progress: p < .5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2 }, turnArrow(move, view.yaw, view.pitch));
          phase = p < 1 ? 'turn' : 'rest';
        }
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    };
    turnButton.addEventListener('click', () => { if (at === moves.length) go(stage.id, screen.next); else { at++; show(); } });
    undo.addEventListener('click', () => { if (at) { at--; show(); } });
    show();
  }

  function render() {
    loop++;
    const [id, key = 'start'] = location.hash.slice(1).split('/'), stage = LEARN.find(s => s.id === id);
    document.title = stage ? stage.name + ' · Rubik' : 'Giải Rubik từ dưới lên';
    if (stage) screenPage(stage, stage.screens[key] ? key : 'start'); else home();
    scrollTo(0, 0);
  }
  app.addEventListener('click', event => {
    const button = event.target.closest('button'); if (!button) return;
    const { stage, to } = button.dataset, now = location.hash.slice(1).split('/')[0];
    if (stage) go(stage);
    else if (to) { const same = location.hash; go(now, to); if (location.hash === same) render(); }
    else if ('home' in button.dataset) go('');
    else if ('back' in button.dataset) history.length > 1 ? history.back() : go('');
  });
  addEventListener('hashchange', render);
  render();
})();
