/* Site navigation: method buttons instead of a dropdown, a fixed side menu on wide screens,
   and the current method shown under the site title. */
(function () {
  const select = document.getElementById('method');
  const steps = document.getElementById('steps');
  const nav = document.querySelector('.site-menu-content');
  const menu = document.getElementById('siteMenu');
  const shell = document.querySelector('.shell');
  const main = document.getElementById('main');
  const caption = document.querySelector('.shell .brand .caption');
  if (!select || !steps || !nav || !menu || !shell || !main) return;

  const version = ((caption && caption.textContent.match(/v[\d.]+/)) || [''])[0];
  const heading = nav.querySelector('h3');
  if (heading) heading.textContent = 'Cách giải';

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

  function sync() {
    tabs.querySelectorAll('.method-tab').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.value === select.value));
    });
    const option = select.options[select.selectedIndex];
    if (caption && option) caption.textContent = option.textContent + (version ? ' · ' + version : '');
  }
  new MutationObserver(sync).observe(steps, { childList: true });
  sync();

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
})();
