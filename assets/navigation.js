/* Site navigation
   - Method buttons instead of a dropdown.
   - Wide screens (1100px and up): the menu stays open on the left.
   - Narrower screens: a "where am I" button in the header opens the menu.
   - Practice and quick reference live at the bottom of the menu. */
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
  if (!select || !steps || !nav || !menu || !shell || !main) return;

  const version = ((caption && caption.textContent.match(/v[\d.]+/)) || [''])[0];
  const methods = typeof METHODS !== 'undefined' ? METHODS : [];
  const heading = nav.querySelector('h3');
  if (heading) heading.textContent = 'Cách giải';

  /* Method buttons */
  const tabs = document.createElement('div');
  tabs.className = 'method-tabs';
  tabs.setAttribute('role', 'group');
  tabs.setAttribute('aria-label', 'Cách giải');
  [...select.options].forEach(option => {
    const parts = option.textContent.split('·');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'method-tab';
    button.dataset.value = option.value;
    const num = document.createElement('span');
    num.className = 'method-tab-num';
    num.textContent = parts[0].trim();
    const name = document.createElement('span');
    name.className = 'method-tab-name';
    name.textContent = parts.slice(1).join('·').trim() || option.textContent;
    button.append(num, name);
    button.addEventListener('click', () => {
      if (select.value !== option.value) {
        select.value = option.value;
        select.dispatchEvent(new Event('change'));
      }
      sync();
    });
    tabs.appendChild(button);
  });
  select.classList.add('method-select-hidden');
  select.setAttribute('tabindex', '-1');
  select.setAttribute('aria-hidden', 'true');
  select.before(tabs);

  /* Tools at the bottom of the menu: practice and quick reference */
  const tools = document.createElement('div');
  tools.className = 'nav-tools';
  const toolsTitle = document.createElement('div');
  toolsTitle.className = 'step-group';
  toolsTitle.textContent = 'Công cụ';
  const practice = document.createElement('button');
  practice.type = 'button';
  practice.className = 'nav-tool';
  practice.innerHTML = '<span class="nav-tool-icon" aria-hidden="true">⟳</span><span><strong>Luyện tập tự do</strong><span>Tự xoay, xáo trộn, hoàn tác</span></span>';
  practice.addEventListener('click', () => {
    if (menu.open) menu.close();
    if (typeof setMode === 'function') setMode('practice');
    if (typeof renderNav === 'function') renderNav();
    sync();
    window.scrollTo({ top: 0 });
  });
  tools.append(toolsTitle, practice);
  if (reference) {
    reference.classList.add('nav-tool');
    reference.querySelector('.menu-reference-action')?.remove();
    const icon = document.createElement('span');
    icon.className = 'nav-tool-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '≡';
    const text = document.createElement('span');
    text.append(...reference.querySelectorAll('strong, #menuReferenceDescription'));
    reference.replaceChildren(icon, text);
    tools.append(reference);
  }
  nav.append(tools);

  /* "Where am I" button for screens without the side menu */
  const where = document.createElement('button');
  where.type = 'button';
  where.className = 'where-button';
  where.setAttribute('aria-haspopup', 'dialog');
  where.setAttribute('aria-controls', 'siteMenu');
  where.innerHTML = '<span class="where-text"><span class="where-meta"></span><span class="where-name"></span></span><span class="where-chevron" aria-hidden="true">▾</span>';
  where.addEventListener('click', () => trigger ? trigger.click() : menu.showModal());
  if (trigger) trigger.before(where);

  function sync() {
    tabs.querySelectorAll('.method-tab').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.value === select.value));
    });
    const option = select.options[select.selectedIndex];
    if (caption && option) caption.textContent = option.textContent + (version ? ' · ' + version : '');

    const method = methods[+select.value];
    const active = steps.querySelector('.step.active');
    const inPractice = !active;
    practice.toggleAttribute('aria-current', inPractice);
    practice.classList.toggle('active', inPractice);
    const meta = where.querySelector('.where-meta');
    const name = where.querySelector('.where-name');
    if (inPractice) {
      meta.textContent = 'Công cụ';
      name.textContent = 'Luyện tập tự do';
    } else {
      const index = +active.dataset.step;
      const step = method && method.steps[index];
      const total = method ? method.steps.length - 1 : 0;
      meta.textContent = method ? `${method.shortName} · ${step ? step.stage : ''}` : '';
      name.textContent = index === 0
        ? (step ? step.short : '')
        : `${index}/${total} · ${step ? step.short : ''}`;
    }
    where.setAttribute('aria-label', `Mở menu. Đang học: ${meta.textContent}, ${name.textContent}`);
  }
  new MutationObserver(sync).observe(steps, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  sync();

  /* Side menu on wide screens */
  const aside = document.createElement('aside');
  aside.className = 'side-nav';
  aside.setAttribute('aria-label', 'Điều hướng Rubik');
  const home = nav.parentNode;
  const wide = matchMedia('(min-width: 1100px)');
  function place() {
    if (wide.matches) {
      if (menu.open) menu.close();
      aside.appendChild(nav);
      if (!aside.isConnected) main.before(aside);
      shell.classList.add('has-side');
    } else {
      home.appendChild(nav);
      aside.remove();
      shell.classList.remove('has-side');
    }
  }
  wide.addEventListener('change', place);
  place();
  if (header) header.classList.add('has-where');

  /* Case count, used by the phone layout to say how many cases there are */
  const cases = document.getElementById('cases');
  const toolbar = cases && cases.closest('.case-toolbar');
  if (cases && toolbar) {
    const count = () => {
      const n = cases.children.length;
      toolbar.dataset.caseCount = n > 1 ? `Tình huống · ${n} mẫu, vuốt ngang để xem hết` : '';
      toolbar.classList.toggle('has-many-cases', n > 3);
      const active = cases.querySelector('[aria-pressed="true"]');
      if (active && toolbar.classList.contains('has-many-cases')) active.scrollIntoView({ block: 'nearest', inline: 'center' });
    };
    new MutationObserver(count).observe(cases, { childList: true });
    count();
  }
})();
