function setupRubikMenu() {
  const menu = document.getElementById('siteMenu');
  const trigger = document.getElementById('menuTrigger');
  trigger.addEventListener('click', () => menu.showModal());

  menu.addEventListener('click', event => {
    if (event.target === menu) {
      const bounds = menu.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) menu.close();
    }
  });
  document.getElementById('openReference').addEventListener('click', () => menu.close(), { capture: true });
  return () => menu.close();
}

function bringCurrentTurnIntoView(container, index) {
  const turn = container.querySelector(`[data-i="${index}"]`);
  if (!turn) return;
  const bounds = container.getBoundingClientRect();
  const active = turn.getBoundingClientRect();
  if (active.left < bounds.left) container.scrollLeft += active.left - bounds.left;
  if (active.right > bounds.right) container.scrollLeft += active.right - bounds.right;
}

const turnScrollObserver = new ResizeObserver(entries => {
  for (const { target } of entries) {
    const strip = target.closest('.board-turns');
    if (strip) updateTurnScroll(strip);
  }
});

function updateTurnScroll(strip) {
  const navigation = strip.nextElementSibling;
  const remaining = strip.scrollWidth - strip.clientWidth;
  navigation.hidden = remaining <= 1;
  navigation.children[0].disabled = strip.scrollLeft <= 1;
  navigation.children[1].disabled = remaining - strip.scrollLeft <= 1;
}

function setupTurnScroll(host) {
  const strip = host.querySelector('.board-turns');
  const navigation = strip.nextElementSibling;
  turnScrollObserver.disconnect();
  turnScrollObserver.observe(strip);
  for (const group of strip.children) turnScrollObserver.observe(group);
  strip.addEventListener('scroll', () => updateTurnScroll(strip), { passive: true });
  for (const button of navigation.children) {
    button.addEventListener('click', () => {
      const direction = Number(button.dataset.scrollTurns);
      strip.scrollBy({ left: direction * strip.clientWidth * 0.8 });
    });
  }
  updateTurnScroll(strip);
}
