// All variants share a grid cell so wrapping uses the current font and panel width.
function reservePlaybackText(host, alternatives, markup = false) {
  const stack = document.createElement('span');
  stack.className = 'playback-text-stack';
  const live = document.createElement('span');
  stack.append(live);
  for (const text of new Set(alternatives)) {
    const sample = document.createElement('span');
    sample.setAttribute('aria-hidden', 'true');
    if (markup) sample.innerHTML = text;
    else sample.textContent = text;
    stack.append(sample);
  }
  host.replaceChildren(stack);
  return live;
}
