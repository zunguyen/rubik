/* Lesson layout and navigation (v1.20), following Zu's design:
   - Header: wordmark and a menu button. The menu holds the method switch, the steps and the tools.
   - Case tabs with underline; tabs that do not fit go under "Xem thêm".
   - Cube on a soft card, with Play and Back-to-start as icon buttons in its corner.
   - Formula on the right, with lesson navigation below, and a link to the full guide.
   The original #steps list and the original buttons stay the source of truth: this file only moves and restyles them. */
(function () {
  const $ = id => document.getElementById(id);
  const select = $('method');
  const steps = $('steps');
  const nav = document.querySelector('.site-menu-content');
  const menu = $('siteMenu');
  const header = document.querySelector('.shell .header');
  const reference = $('openReference');
  const footer = document.querySelector('.shell .footer');
  const caption = document.querySelector('.shell .brand .caption');
  if (!select || !steps || !nav || !menu || !header) return;

  const methods = typeof METHODS !== 'undefined' ? METHODS : [];
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* Header: wordmark only */
  const title = header.querySelector('h1');
  if (title) title.textContent = 'RUBIK';
  const version = ((caption && caption.textContent.match(/v[\d.]+/)) || [''])[0];
  if (footer && version) footer.insertAdjacentHTML('beforeend', ` <span class="footer-version">· ${version}</span>`);

  /* Menu: method switch, steps, tools */
  const sheetHeading = nav.querySelector('h3');
  if (sheetHeading) sheetHeading.textContent = 'Cách giải';
  const switcher = el('div', 'segmented');
  switcher.setAttribute('role', 'group');
  switcher.setAttribute('aria-label', 'Cách giải');
  [...select.options].forEach((option, i) => {
    const name = (methods[i] && methods[i].shortName) || option.textContent;
    const sub = (option.textContent.split('·')[1] || '').trim();
    const b = el('button', 'segment', `<span class="segment-name">${esc(name)}</span><span class="segment-sub">${esc(sub)}</span>`);
    b.type = 'button';
    b.dataset.value = option.value;
    b.addEventListener('click', () => {
      if (select.value !== option.value) { select.value = option.value; select.dispatchEvent(new Event('change')); }
      sync();
    });
    switcher.append(b);
  });
  select.classList.add('method-select-hidden');
  select.setAttribute('tabindex', '-1');
  select.setAttribute('aria-hidden', 'true');
  select.before(switcher);

  function openPractice() {
    location.href = 'practice.html';
  }
  const tools = el('div', 'nav-tools');
  tools.append(el('div', 'step-group', 'Công cụ'));
  const practiceRow = el('button', 'nav-tool', '<strong>Tự luyện tập</strong><span>Khối 3D: kéo để xoay, xáo trộn, bấm giờ</span>');
  practiceRow.type = 'button';
  practiceRow.addEventListener('click', openPractice);
  tools.append(practiceRow);
  if (reference) {
    reference.className = 'nav-tool';
    reference.replaceChildren(el('strong', null, 'Tra cứu nhanh'), el('span', null, 'Công thức theo bước và ký hiệu xoay'));
    reference.removeAttribute('aria-labelledby');
    reference.removeAttribute('aria-describedby');
    tools.append(reference);
  }
  nav.append(tools);

  function sync() {
    switcher.querySelectorAll('.segment').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.value === select.value)));
    practiceRow.classList.toggle('active', !steps.querySelector('.step.active'));
  }
  new MutationObserver(sync).observe(steps, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  sync();

  /* Cube card: Play and Back-to-start move into its corner as icon buttons */
  const stage = document.querySelector('.practice-board .viewer .stage');
  const play = $('play');
  const restart = $('restart');
  if (stage && play && restart) {
    const actions = el('div', 'stage-actions');
    actions.append(play, restart);
    stage.append(actions);
    restart.setAttribute('aria-label', 'Về đầu công thức');
    restart.title = 'Về đầu công thức';
    const label = () => {
      const text = (play.querySelector('.playback-text-stack > span') || play).textContent.trim();
      play.dataset.state = text === 'Tạm dừng' ? 'pause' : (text === 'Xem lại' ? 'again' : 'play');
      play.setAttribute('aria-label', text || 'Tự chạy');
      play.title = text || 'Tự chạy';
    };
    new MutationObserver(label).observe(play, { childList: true, subtree: true, characterData: true });
    label();
  }

  /* Close buttons in dialogs: X icon, label kept for screen readers */
  document.querySelectorAll('dialog form[method="dialog"] button').forEach(b => {
    if (!b.getAttribute('aria-label')) b.setAttribute('aria-label', b.textContent.trim() || 'Đóng');
    b.title = 'Đóng';
    b.classList.add('icon-close');
  });

  /* Full guide becomes a text link at the end of the formula column */
  const guide = $('openGuide');
  const controls = document.querySelector('.practice-board .board-controls');
  if (guide && controls) {
    guide.textContent = 'Xem thêm hướng dẫn';
    guide.classList.add('guide-link');
    controls.append(guide);

    // Reuse the lesson buttons so method transitions and focus still work.
    const pager = $('lessonNavigation');
    if (pager) {
      controls.append(pager);
      const updatePager = () => {
        const next = pager.querySelector('.lesson-next[data-lesson-target]:not([data-lesson-target="0"]) .lesson-end-label');
        if (next && next.textContent !== 'Bài tiếp theo') next.textContent = 'Bài tiếp theo';
      };
      new MutationObserver(updatePager).observe(pager, { childList: true });
      updatePager();
    }
  }

  const top = $('lessonTop');
  if (top) {
    const updateHeading = () => {
      const crumb = top.querySelector('.lesson-crumb');
      const title = top.querySelector('h2');
      if (!crumb || !title || !crumb.querySelector('.crumb-here')) return;
      const methodName = crumb.firstChild.textContent.trim();
      const step = crumb.querySelector('.crumb-here').textContent.split('/')[0];
      const separator = crumb.querySelector('.crumb-sep');
      crumb.replaceChildren(document.createTextNode(methodName), separator,
        el('span', 'crumb-here step-name', esc(step)),
        el('span', 'crumb-here compact-title', esc(title.textContent)));
      crumb.lastChild.setAttribute('aria-hidden', 'true');
    };
    new MutationObserver(updateHeading).observe(top, { childList: true });
    updateHeading();
  }

  /* Case tabs: show what fits, put the rest under "Xem thêm" */
  const cases = $('cases');
  const toolbar = cases && cases.closest('.case-toolbar');
  if (cases && toolbar) {
    const more = el('div', 'tab-more');
    const moreButton = el('button', 'tab-more-button', 'Xem thêm');
    moreButton.type = 'button';
    moreButton.setAttribute('aria-haspopup', 'true');
    moreButton.setAttribute('aria-expanded', 'false');
    const list = el('div', 'tab-more-list');
    list.hidden = true;
    more.append(moreButton, list);
    cases.after(more);

    const close = () => { list.hidden = true; moreButton.setAttribute('aria-expanded', 'false'); };
    moreButton.addEventListener('click', e => {
      e.stopPropagation();
      list.hidden = !list.hidden;
      moreButton.setAttribute('aria-expanded', String(!list.hidden));
    });
    document.addEventListener('click', e => { if (!more.contains(e.target)) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

    let fitting = false;
    const narrow = matchMedia('(max-width: 860px)');
    function fit() {
      if (fitting) return;
      fitting = true;
      const tabs = [...cases.children];
      tabs.forEach(t => t.classList.remove('is-overflow'));
      more.hidden = true;
      list.replaceChildren();
      if (narrow.matches) {
        /* Phones: every tab stays in one row that scrolls sideways */
        const active = cases.querySelector('.active');
        if (active) cases.scrollTo({ left: Math.max(0, active.offsetLeft - 24), behavior: 'auto' });
      } else if (tabs.length > 1) {
        const gap = 4;
        const widths = tabs.map(t => t.getBoundingClientRect().width);
        const total = widths.reduce((a, b) => a + b + gap, 0);
        const room = toolbar.getBoundingClientRect().width;
        if (total > room) {
          more.hidden = false;
          const budget = room - more.getBoundingClientRect().width - 8;
          const activeIndex = Math.max(0, tabs.findIndex(t => t.classList.contains('active')));
          let used = widths[activeIndex] + gap;
          const keep = new Set([activeIndex]);
          tabs.forEach((t, i) => {
            if (i === activeIndex) return;
            if (used + widths[i] + gap <= budget) { keep.add(i); used += widths[i] + gap; }
          });
          tabs.forEach((t, i) => {
            if (keep.has(i)) return;
            t.classList.add('is-overflow');
            const item = el('button', 'tab-more-item', esc(t.textContent));
            item.type = 'button';
            item.addEventListener('click', () => { close(); t.click(); });
            list.append(item);
          });
        }
      }
      fitting = false;
    }
    new MutationObserver(() => requestAnimationFrame(fit)).observe(cases, { childList: true });
    window.addEventListener('resize', () => requestAnimationFrame(fit));
    narrow.addEventListener('change', () => requestAnimationFrame(fit));
    requestAnimationFrame(fit);
  }
})();
