/* Site navigation (v1.19)
   Wide screens (900px and up):
     header  = logo, method switch, quick reference, practice
     stepper = every step of the chosen method in one row, grouped by stage
   Narrow screens:
     header  = logo and a "where am I" button that opens the menu sheet
     sheet   = method switch, grouped steps, tools
   The original #steps list stays the single source: the stepper mirrors it and clicks it. */
(function () {
  const select = document.getElementById('method');
  const steps = document.getElementById('steps');
  const nav = document.querySelector('.site-menu-content');
  const menu = document.getElementById('siteMenu');
  const shell = document.querySelector('.shell');
  const main = document.getElementById('main');
  const header = document.querySelector('.shell .header');
  const trigger = document.getElementById('menuTrigger');
  const caption = document.querySelector('.shell .brand .caption');
  const reference = document.getElementById('openReference');
  const footer = document.querySelector('.shell .footer');
  if (!select || !steps || !nav || !menu || !shell || !main || !header) return;

  const methods = typeof METHODS !== 'undefined' ? METHODS : [];
  const version = ((caption && caption.textContent.match(/v[\d.]+/)) || [''])[0];
  if (footer && version) footer.insertAdjacentHTML('beforeend', ` <span class="footer-version">· ${version}</span>`);
  const sheetHeading = nav.querySelector('h3');
  if (sheetHeading) sheetHeading.textContent = 'Cách giải';

  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const methodName = i => (methods[i] && methods[i].shortName) || select.options[i].textContent;
  const methodLong = i => (select.options[i].textContent.split('·')[1] || '').trim();

  function chooseMethod(value) {
    if (select.value !== String(value)) {
      select.value = String(value);
      select.dispatchEvent(new Event('change'));
    }
    sync();
  }

  /* Segmented method switch: one in the header, one in the sheet */
  function segmented(cls) {
    const group = el('div', 'segmented ' + cls);
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', 'Cách giải');
    [...select.options].forEach((option, i) => {
      const b = el('button', 'segment', `<span class="segment-name">${esc(methodName(i))}</span><span class="segment-sub">${esc(methodLong(i))}</span>`);
      b.type = 'button';
      b.dataset.value = option.value;
      b.addEventListener('click', () => chooseMethod(option.value));
      group.append(b);
    });
    return group;
  }
  const headerSwitch = segmented('segmented--header');
  const sheetSwitch = segmented('segmented--sheet');
  select.classList.add('method-select-hidden');
  select.setAttribute('tabindex', '-1');
  select.setAttribute('aria-hidden', 'true');
  select.before(sheetSwitch);

  /* Practice */
  function openPractice() {
    if (menu.open) menu.close();
    if (typeof setMode === 'function') setMode('practice');
    if (typeof renderNav === 'function') renderNav();
    sync();
    window.scrollTo({ top: 0 });
  }

  /* Tools in the sheet */
  const tools = el('div', 'nav-tools');
  tools.append(el('div', 'step-group', 'Công cụ'));
  const practiceRow = el('button', 'nav-tool', '<strong>Luyện tập tự do</strong><span>Tự xoay, xáo trộn, hoàn tác</span>');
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

  /* Header: method switch and tools (wide), where-am-I button (narrow) */
  const headerTools = el('div', 'header-tools');
  const refButton = el('button', 'btn btn-ghost', 'Tra cứu nhanh');
  refButton.type = 'button';
  refButton.addEventListener('click', () => reference && reference.click());
  const practiceButton = el('button', 'btn btn-ghost', 'Luyện tập');
  practiceButton.type = 'button';
  practiceButton.addEventListener('click', openPractice);
  headerTools.append(refButton, practiceButton);

  const where = el('button', 'where-button', '<span class="where-text"><span class="where-meta"></span><span class="where-name"></span></span><span class="where-chevron" aria-hidden="true"></span>');
  where.type = 'button';
  where.setAttribute('aria-haspopup', 'dialog');
  where.setAttribute('aria-controls', 'siteMenu');
  where.addEventListener('click', () => trigger ? trigger.click() : menu.showModal());

  const brand = header.querySelector('.brand');
  if (brand) brand.after(headerSwitch);
  if (trigger) trigger.before(headerTools, where);
  else header.append(headerTools, where);
  header.classList.add('has-where');

  /* Stepper: all steps in one row, grouped by stage */
  const stepper = el('nav', 'course-steps');
  stepper.setAttribute('aria-label', 'Các bước');
  main.before(stepper);

  function renderStepper(method, activeIndex) {
    if (!method) { stepper.replaceChildren(); return; }
    const seen = new Set([...steps.querySelectorAll('.step.seen')].map(b => +b.dataset.step));
    const groups = [];
    method.steps.forEach((s, i) => {
      const last = groups[groups.length - 1];
      if (last && last.stage === s.stage) last.items.push(i);
      else groups.push({ stage: s.stage, items: [i] });
    });
    stepper.innerHTML = groups.map(g => `<div class="cs-group" style="--n:${g.items.length}"><div class="cs-label">${esc(g.stage || '')}</div><div class="cs-row">${g.items.map(i => {
      const s = method.steps[i];
      const cur = i === activeIndex;
      const done = seen.has(i) && !cur;
      return `<button type="button" class="cs-step${cur ? ' is-current' : ''}${done ? ' is-seen' : ''}" data-step="${i}"${cur ? ' aria-current="step"' : ''}><span class="cs-num" aria-hidden="true">${done ? '✓' : (i === 0 ? 'i' : i)}</span><span class="cs-name">${esc(s.short)}</span></button>`;
    }).join('')}</div></div>`).join('');
    stepper.querySelectorAll('.cs-step').forEach(b => b.addEventListener('click', () => {
      const target = steps.querySelector(`.step[data-step="${b.dataset.step}"]`);
      if (target) target.click();
    }));
  }

  function sync() {
    const value = select.value;
    [headerSwitch, sheetSwitch].forEach(g => g.querySelectorAll('.segment').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.value === value))));
    const method = methods[+value];
    const active = steps.querySelector('.step.active');
    const index = active ? +active.dataset.step : -1;
    const inPractice = index < 0;
    practiceButton.setAttribute('aria-pressed', String(inPractice));
    practiceRow.classList.toggle('active', inPractice);
    renderStepper(method, index);

    const meta = where.querySelector('.where-meta');
    const name = where.querySelector('.where-name');
    if (inPractice) {
      meta.textContent = 'Công cụ';
      name.textContent = 'Luyện tập tự do';
    } else {
      const step = method && method.steps[index];
      const total = method ? method.steps.length - 1 : 0;
      meta.textContent = `${methodName(+value)} · ${step ? step.stage : ''}`;
      name.textContent = index === 0 ? (step ? step.short : '') : `${index}/${total} · ${step ? step.short : ''}`;
    }
    where.setAttribute('aria-label', `Mở menu. Đang học: ${meta.textContent}, ${name.textContent}`);
  }
  new MutationObserver(sync).observe(steps, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  sync();

  /* Case count, for the phone layout */
  const cases = document.getElementById('cases');
  const toolbar = cases && cases.closest('.case-toolbar');
  if (cases && toolbar) {
    const count = () => {
      const n = cases.children.length;
      toolbar.dataset.caseCount = n > 1 ? `Tình huống · ${n} mẫu, vuốt ngang để xem hết` : '';
      toolbar.classList.toggle('has-many-cases', n > 3);
    };
    new MutationObserver(count).observe(cases, { childList: true });
    count();
  }
})();
