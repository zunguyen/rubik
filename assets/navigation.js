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

  /* One curriculum navigation; legacy controls remain the state bridge. */
  const sheetHeading = nav.querySelector('h3');
  if(sheetHeading) sheetHeading.textContent='Học Rubik';
  select.hidden=true; select.classList.add('method-select-hidden');
  steps.hidden=true;
  const accordion=el('div','curriculum-nav');
  nav.insertBefore(accordion,steps);
  const foundationItems=[['pieces','Hiểu khối Rubik'],['notation','Ký hiệu xoay'],['movement','Các cụm nước hay gặp'],['glossary','Thuật ngữ Rubik']];
  const navGroups=[];
  let foundationSection='pieces';
  function sync(){
    navGroups.forEach(g=>{
      const active=g.mi===-1?current.id==='intro':current.id!=='intro'&&methods[g.mi]===method;
      g.buttons.forEach(b=>{
        const on=active&&(g.mi===-1?b.dataset.section===foundationSection:Number(b.dataset.step)===stepIndex);
        b.classList.toggle('active',on);
        if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
      });
    });
  }
  function revealActiveGroup(){
    const g=navGroups.find(g=>g.mi===(current.id==='intro'?-1:methods.indexOf(method)));
    if(g)g.details.open=true;
    sync();
  }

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

  new MutationObserver(sync).observe(steps,{childList:true});
  /* Cube card: Play and Back-to-start move into its corner as icon buttons */
  const stage = document.querySelector('.practice-board .viewer .stage');
  const play = $('play');
  const restart = $('restart');
  if (stage && play && restart) {
    const actions = el('div', 'stage-actions');
    actions.append(play, restart);
    const defaultView=$('defaultView');
    if(defaultView){
      defaultView.classList.add('reset-camera');
      defaultView.title='Về góc nhìn 3D';
      defaultView.setAttribute('aria-label','Về góc nhìn 3D');
      defaultView.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 9 5v8l-9 5-9-5V8z M3 8l9 5 9-5 M12 13v8"/></svg>';
      actions.append(defaultView);
    }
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


  /* Full-screen lesson reader and interactive breadcrumbs. */
  const reader = $('boardNotes');
  const top = $('lessonTop');
  const style = el('style');
  style.textContent = `
    html body #boardNotes {
      position: fixed !important; inset: 0 !important; margin: 0 !important;
      width: 100% !important; max-width: none !important;
      height: 100vh !important; height: 100dvh !important; max-height: none !important;
      border: 0 !important; border-radius: 0 !important; box-shadow: none !important;
      background: var(--paper, #fff) !important; padding: 0 !important;
      overflow-y: auto; overscroll-behavior: contain;
    }
    html body #boardNotes[open] { display: block !important; }
    html body:has(#boardNotes[open]) { overflow: hidden; }
    html body #boardNotes .guide-header {
      position: sticky; top: 0; z-index: 4; display: flex; flex-wrap: wrap;
      align-items: center; justify-content: space-between; gap: 8px 16px;
      padding: max(12px, env(safe-area-inset-top)) clamp(16px, 4vw, 40px) 12px;
      border-bottom: 1px solid var(--line); background: var(--paper, #fff);
    }
    html body #boardNotes .guide-header h2 { font-size: 17px; margin: 0; }
    html body #boardNotes .guide-header .reader-crumb { flex: 1 1 100%; order: -1; }
    html body #boardNotes .guide-body {
      width: 100%; max-width: 800px; margin: 0 auto;
      padding: 28px clamp(16px, 4vw, 32px) 36px;
      font-size: 16px; line-height: 1.7; box-sizing: border-box;
    }
    html body #boardNotes .guide .card p,
    html body #boardNotes .guide .card li,
    html body #boardNotes .lesson-description { font-size: 16px; line-height: 1.7; }
    html body #boardNotes .guide { gap: 20px; }
    .rubik-crumb { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; color: var(--muted); }
    .rubik-crumb select {
      appearance: auto; width: auto; max-width: 100%; min-width: 0; min-height: 32px;
      margin: 0; padding: 4px 8px; border: 1px solid transparent;
      border-radius: 6px; background: transparent; color: var(--ink);
      font: inherit; cursor: pointer;
    }
    .rubik-crumb select:hover, .rubik-crumb select:focus-visible { border-color: var(--line); }
    .reader-pager { display: flex; gap: 12px; justify-content: space-between; align-items: center;
      border-top: 1px solid var(--line); padding-top: 20px; margin-top: 30px; }
    .reader-pager button { flex: 0 1 auto; white-space: normal; max-width: 49%; }
    @media(max-width: 480px) {
      html body #boardNotes .guide-body { padding-top: 20px; }
      .rubik-crumb { font-size: 13px; gap: 2px; }
      .rubik-crumb select { max-width: 170px; padding-inline: 4px; }
    }
  `;
  style.textContent += "\n    #boardNotes .oll-article[hidden] { display:none !important; }\n    #boardNotes.oll-reader #lessonDescription, #boardNotes.oll-reader #guide, #boardNotes.oll-reader #legend { display:none !important; }\n    #boardNotes .oll-article { font: 17px/1.7 system-ui,-apple-system,sans-serif; color:var(--ink); }\n    #boardNotes .oll-article h1 { font-size:clamp(28px,5vw,32px); line-height:1.25; margin:12px 0; letter-spacing:-.3px; font-weight:500; }\n    #boardNotes .oll-article h2 { font-size:26px; line-height:1.25; margin:42px 0 12px; scroll-margin-top:130px; }\n    #boardNotes .oll-article h3 { font-size:20px; margin:0 0 6px; }\n    #boardNotes .oll-article p { margin:0 0 14px; }\n    #boardNotes .oll-article nav { display:flex; flex-wrap:wrap; gap:10px 20px; margin:20px 0 28px; }\n    #boardNotes .oll-article section { border-top:1px solid var(--line); padding:22px 0; }\n    #boardNotes .oll-article .oll-flow { display:flex; align-items:center; justify-content:center; gap:8px; margin:16px 0; }\n    #boardNotes .oll-article .oll-flow svg { width:120px; max-width:32%; height:auto; flex-shrink:1; min-width:0; }\n    #boardNotes .oll-article .oll-arrow { flex:1; min-width:0; text-align:center; display:flex; flex-direction:column; align-items:center; font-size:20px; }\n    #boardNotes .oll-article .oll-arrow code { font-size:13px; }\n    #boardNotes .oll-article code { font:600 15px/1.5 ui-monospace,monospace; background:var(--soft); border-radius:5px; padding:3px 6px; white-space:normal; overflow-wrap:anywhere; }\n    #boardNotes .oll-article table { width:100%; border-collapse:collapse; table-layout:fixed; font-size:15px; }\n    #boardNotes .oll-article th,#boardNotes .oll-article td { text-align:left; padding:10px 6px; border-bottom:1px solid var(--line); overflow-wrap:anywhere; }\n    #boardNotes .oll-article footer { margin-top:32px; font-size:14px; color:var(--muted); }\n    @media(max-width:560px) {\n      #boardNotes .oll-article { font-size:16px; }\n      #boardNotes .oll-article h2 { font-size:23px; }\n      #boardNotes .oll-article .oll-flow svg { width:90px; }\n      #boardNotes .oll-article .oll-flow.oll-long { display:grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr); gap:8px; }\n      #boardNotes .oll-article .oll-flow.oll-long svg { max-width:100%; width:100px; justify-self:center; }\n      #boardNotes .oll-article .oll-flow.oll-long .oll-arrow { justify-self:stretch; }\n    }\n";
  style.textContent += "\n#boardNotes .lesson-article {font:17px/1.7 system-ui,-apple-system,sans-serif;color:var(--ink)}\n#boardNotes .lesson-article h1 {font-size:clamp(28px,5vw,32px);line-height:1.25;margin:12px 0;letter-spacing:-.3px;font-weight:500}\n#boardNotes .lesson-article .lesson-toc {display:flex;flex-wrap:wrap;gap:10px 20px;margin:20px 0 28px}\n#boardNotes .lesson-article .lesson-toc button {border:0;background:transparent;color:var(--accent);padding:0;min-height:32px;text-decoration:underline;text-underline-offset:3px;text-align:left}\n#boardNotes .lesson-article #lessonDescription {font:inherit;color:var(--ink);margin:0 0 24px}\n#boardNotes .lesson-article #guide {display:flex;flex-direction:column;gap:0}\n#boardNotes .lesson-article #guide > .card {display:block;width:100%;min-width:0;padding:22px 0;margin:0;border:0;border-top:1px solid var(--line);border-radius:0;box-shadow:none;background:transparent}\n#boardNotes .lesson-article #guide > .card h3,#boardNotes .lesson-article #lessonDescription h3 {font-size:26px;line-height:1.25;margin:12px 0}\n#boardNotes .lesson-article #guide > .card p,#boardNotes .lesson-article #guide > .card li {font:inherit;color:var(--ink)}\n#boardNotes .lesson-article #guide > .card p {margin:0 0 14px}\n#boardNotes .lesson-article #guide ol,#boardNotes .lesson-article #guide ul {padding-inline-start:24px}\n#boardNotes .lesson-article #guide li {margin-bottom:8px}\n#boardNotes .lesson-article #guide > * {scroll-margin-top:140px;min-width:0;max-width:100%}\n#boardNotes .lesson-article #guide svg,#boardNotes .lesson-article #guide img {max-width:100%;height:auto}\n#boardNotes .lesson-article .lesson-example {border-top:1px solid var(--line);padding:22px 0}\n#boardNotes .lesson-article .lesson-example h2 {font-size:26px;line-height:1.25;margin:0 0 12px}\n#boardNotes .lesson-article .lesson-example h3 {font-size:20px;line-height:1.3;margin:16px 0 8px}\n#boardNotes .lesson-article .lesson-example p {margin:0 0 14px}\n#boardNotes .lesson-article .example-flow {display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:12px;margin:16px 0}\n#boardNotes .lesson-article .example-flow figure {margin:0;min-width:0;text-align:center}\n#boardNotes .lesson-article .example-flow svg {width:100%;max-width:240px;height:auto;display:block;margin:auto}\n#boardNotes .lesson-article .example-flow figcaption {font-size:13px;color:var(--muted)}\n#boardNotes .lesson-article .example-formula {font:600 15px/1.7 ui-monospace,monospace;background:var(--soft);border-radius:5px;padding:10px 12px;overflow-wrap:anywhere}\n#boardNotes .lesson-article .example-formula code {white-space:normal}\n@media(max-width:560px){#boardNotes .lesson-article{font-size:16px}#boardNotes .lesson-article #guide > .card h3,#boardNotes .lesson-article .lesson-example h2{font-size:23px}#boardNotes .lesson-article .example-flow{gap:4px}}\n";
  style.textContent += '#boardNotes .lesson-article[hidden], #boardNotes .lesson-example[hidden] {display:none !important}';
  style.textContent += "\nhtml body .lesson-library select{width:100%;margin:6px 0 10px}\nhtml body .lesson-library-list{display:grid;gap:2px}\nhtml body .lesson-library-list .nav-tool{text-align:left;min-height:38px;padding:8px 10px}\nhtml body #referenceDialog{position:fixed!important;inset:0!important;margin:0!important;width:100%!important;max-width:none!important;height:100vh!important;height:100dvh!important;max-height:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;padding:0!important;background:var(--paper)!important;overflow-y:auto;overscroll-behavior:contain}\nhtml body #referenceDialog[open]{display:block!important}\nhtml body:has(#referenceDialog[open]){overflow:hidden}\nhtml body #referenceDialog .reference-header{position:sticky;top:0;z-index:4;background:var(--paper);padding:max(12px,env(safe-area-inset-top)) clamp(16px,4vw,40px) 0}\nhtml body #referenceDialog .reference-heading h2{font-size:17px}\nhtml body #referenceDialog .reference-body{box-sizing:border-box;width:100%;max-width:800px;margin:0 auto;padding:28px clamp(16px,4vw,32px) 36px;font:17px/1.7 system-ui,-apple-system,sans-serif}\nhtml body #referenceDialog .reference-page-title{font-size:clamp(28px,5vw,32px);line-height:1.25;letter-spacing:-.3px;font-weight:500;margin:12px 0}\nhtml body #referenceDialog .reference-page-intro{margin-bottom:24px}\nhtml body #referenceDialog .reference-stage{font-size:26px;line-height:1.25;margin:32px 0 12px;padding:0}\nhtml body #referenceDialog .reference-row{font-size:inherit;gap:12px;padding:16px 0;border-bottom:1px solid var(--line);background:transparent;border-radius:0;align-items:start;min-width:0}\nhtml body #referenceDialog .reference-formula{min-width:0;overflow-wrap:anywhere}\nhtml body #referenceDialog .reference-formula .pattern-formula{display:inline-flex;flex-wrap:wrap;white-space:normal;font-size:15px;max-width:100%}\nhtml body #referenceDialog .reference-f2l-group{padding:18px 0;border:0;border-top:1px solid var(--line);border-radius:0;background:transparent}\nhtml body #referenceDialog .reference-f2l-group h3{font-size:20px;line-height:1.3;margin-bottom:8px}\nhtml body #referenceDialog .reference-note{font-size:14px;line-height:1.6}\n@media(max-width:640px){html body #referenceDialog .reference-body{font-size:16px}html body #referenceDialog .reference-row:not(.reference-notes .reference-row){grid-template-columns:minmax(0,1fr)}html body #referenceDialog .reference-stage{font-size:23px}}\n";
  style.textContent += "\nhtml body .pll-chunk{display:inline-block;padding:4px 8px;border-radius:5px;white-space:normal;font-family:ui-monospace,monospace;font-weight:600}\nhtml body .pll-sexy{background:#dceee4;color:#205c3b}\nhtml body .pll-middle{background:#dfe8fa;color:#264e91}\nhtml body .pll-closing{background:#fbe9ce;color:#895719}\nhtml body .pll-modified{background:#eadff5;color:#69458f}\nhtml body .pll-sledge{background:#f6dce1;color:#9b344e}\nhtml body .pll-opening{background:#e5e7eb;color:#374151}\n#boardNotes .pll-recognition{border-top:1px solid var(--line);padding:22px 0;scroll-margin-top:140px}\n#boardNotes .pll-recognition h2{font-size:26px;line-height:1.25;margin:0 0 12px}\n#boardNotes .pll-recognition h3{font-size:20px;margin:20px 0 8px}\n#boardNotes .pll-recognition p{margin:0 0 14px}\n#boardNotes .pll-face-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:16px 0}\n#boardNotes .pll-face-grid figure{margin:0;text-align:center;min-width:0}\n#boardNotes .pll-face-grid svg{width:100%;max-width:110px;height:auto;display:block;margin:auto}\n#boardNotes .pll-face-grid figcaption{font-size:13px;line-height:1.4}\n#boardNotes .pll-chunk-list{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}\n#boardNotes .pll-chunk-item{display:flex;flex-direction:column;gap:3px}\n#boardNotes .pll-chunk-item small{font-size:12px}\n@media(max-width:480px){#boardNotes .pll-face-grid{gap:6px}#boardNotes .pll-face-grid figcaption{font-size:11px}}\n";
  style.textContent += '#boardNotes .pll-recognition[hidden]{display:none!important}';
  style.textContent += "\nhtml body #steps[hidden],html body #method[hidden],#boardNotes .foundation-content[hidden]{display:none!important}\n.curriculum-nav{display:grid;gap:4px}.curriculum-group{border-bottom:1px solid var(--line);padding:4px 0}\n.curriculum-group summary{cursor:pointer;font-weight:650;min-height:44px;padding:10px 4px;display:list-item}\n.curriculum-items{display:grid;gap:2px;padding:0 0 8px 12px}\n.curriculum-step{border:0;background:transparent;text-align:left;min-height:40px;padding:8px 10px;white-space:normal}\n.curriculum-step.active{background:var(--accent-soft);color:var(--accent);font-weight:650}\n.lesson-view-switch{display:inline-flex;gap:2px;padding:3px;background:var(--soft);border:1px solid var(--line);border-radius:8px;align-self:flex-start;margin:8px 0}\n.lesson-view-switch button{border:0;min-height:32px;padding:4px 12px;background:transparent}\n.lesson-view-switch button[aria-pressed=true]{background:var(--paper);font-weight:650;box-shadow:0 1px 3px #0001}\n#boardNotes .foundation-content section{border-top:1px solid var(--line);padding:22px 0;scroll-margin-top:180px}\n#boardNotes .foundation-content h2{font-size:26px;line-height:1.25;margin:0 0 12px}\n#boardNotes .foundation-content p{margin:0 0 12px}\n#boardNotes .foundation-content code{font:600 15px/1.6 ui-monospace,monospace;overflow-wrap:anywhere}\n";
  style.textContent += '#boardNotes .rubik-glossary dt{font-weight:650;margin:18px 0 3px} #boardNotes .rubik-glossary dd{margin:0 0 12px}';
  style.textContent += "\n#boardNotes .reader-case-selector{display:grid;gap:6px;max-width:800px;margin:12px auto 24px;scroll-margin-top:180px}\n#boardNotes .reader-case-selector label{font-size:13px;font-weight:650;color:var(--muted)}\n#boardNotes .reader-case-selector select{width:100%;min-width:0;min-height:42px}\n#boardNotes .reader-case-pager{display:flex;justify-content:space-between;gap:8px;margin:24px 0 12px}\n#boardNotes .reader-case-selector[hidden],#boardNotes .reader-case-pager[hidden]{display:none!important}\n#boardNotes [data-reader-case]{scroll-margin-top:180px}\n#boardNotes .selected-reader-case{border-inline-start:3px solid var(--accent);padding-inline-start:12px}\n";
  style.textContent += "\n#boardNotes .lesson-recognition-visual{padding:20px 0;border-top:1px solid var(--line);scroll-margin-top:180px}\n#boardNotes .lesson-recognition-visual[hidden]{display:none!important}\n#boardNotes .lesson-recognition-visual figure{margin:12px auto;max-width:300px}\n#boardNotes .lesson-recognition-visual svg{display:block;width:100%;height:auto}\n#boardNotes .edge-map{max-width:300px;margin:16px auto}\n#boardNotes .reader-case-selector{position:sticky;top:0;z-index:2;background:var(--paper);padding:8px 0}\n#boardNotes .oll-arrow small{display:block;overflow-wrap:anywhere}\n";
  style.textContent += `
    html body #boardNotes .guide-header {flex-wrap:nowrap;justify-content:flex-start;gap:12px;padding:12px 24px;min-height:58px}
    html body #boardNotes .guide-header h2 {position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
    html body #boardNotes .guide-header .reader-crumb {flex:1 1 auto;order:0;min-width:0}
    html body #boardNotes .guide-header .lesson-view-switch {margin:0;order:1;flex-shrink:0}
    html body #boardNotes .guide-header form {order:2;margin:0;flex-shrink:0}
    #boardNotes .reader-sidebar {display:none}
    #boardNotes .reader-case-selector {position:static;max-width:none;margin:0 0 24px;padding:0}
    #boardNotes .reader-case-selector select {width:auto;max-width:100%}
    #boardNotes .reader-case-cards {display:none}
    #boardNotes .reader-case-pager {display:none!important}
    #boardNotes .oll-article .selected-reader-case {border-inline-start:0;padding-inline-start:0}
    #boardNotes .oll-flow-steps {display:grid;gap:12px;margin:18px 0}
    #boardNotes .oll-flow-step {display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr) minmax(0,1fr);gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line)}
    #boardNotes .oll-flow-step figure {margin:0;min-width:0;text-align:center}
    #boardNotes .oll-flow-step svg {width:120px;max-width:100%;height:auto;display:block;margin:auto}
    #boardNotes .oll-flow-step figcaption {font-size:12px;color:var(--muted)}
    #boardNotes .oll-transition {display:flex;flex-direction:column;align-items:center;text-align:center;gap:5px;min-width:0}
    #boardNotes .oll-transition strong {font-size:14px;overflow-wrap:normal;word-break:normal}
    #boardNotes .oll-transition code {font-size:13px;overflow-wrap:normal;word-break:normal;white-space:normal}
    .formula-readable-chunk {display:inline-block;white-space:normal;word-break:normal;overflow-wrap:normal;max-width:100%;padding:3px 6px;border-radius:5px;background:var(--soft)}
    .reader-formula {display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0 16px;font:600 15px/1.6 ui-monospace,monospace}
    .reader-formula i {font-style:normal;color:var(--muted)}
    .pll-sune {background:#dfe8fa;color:#264e91}
    .pll-anti {background:#eadff5;color:#69458f}
    .pll-inverse {background:#e5e7eb;color:#374151}
    @media(min-width:1050px){
      html body #boardNotes[open] {display:grid!important;grid-template-columns:240px minmax(0,1fr);grid-template-rows:auto 1fr;overflow:hidden}
      html body #boardNotes .guide-header {grid-column:1/-1;position:relative;top:auto}
      #boardNotes .reader-sidebar {display:block;min-height:0;overflow:auto;padding:24px 16px;border-right:1px solid var(--line)}
      #boardNotes .reader-sidebar-heading {font-size:12px;color:var(--muted);margin-bottom:12px;font-weight:600}
      html body #boardNotes .guide-body {min-height:0;overflow:auto;max-width:none;padding:32px max(32px,calc((100% - 800px)/2)) 48px;margin:0;scroll-padding-top:20px}
      #boardNotes .reader-case-cards {display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:6px;max-width:100%}
      #boardNotes .reader-case-cards:has(> :nth-child(2):last-child){grid-template-columns:repeat(2,minmax(0,160px))}
      #boardNotes .reader-case-cards:has(> :nth-child(3):last-child){grid-template-columns:repeat(3,minmax(0,160px))}
      #boardNotes .guide-body [data-reader-case],#boardNotes .guide-body .pll-recognition,#boardNotes .guide-body .lesson-recognition-visual,#boardNotes .guide-body .lesson-example,#boardNotes .guide-body .foundation-content section{scroll-margin-top:24px}
      #boardNotes .reader-case-cards button {display:grid;justify-items:center;align-content:start;gap:4px;min-width:0;padding:6px;font-size:12px;line-height:1.3}
      #boardNotes .reader-case-cards svg {width:64px;height:72px;max-width:100%}
      #boardNotes .reader-case-cards button span {overflow-wrap:normal;word-break:normal}
      #boardNotes .reader-case-cards button[aria-pressed=true] {border-color:var(--accent);background:var(--accent-soft)}
      #boardNotes .reader-case-selector:has(.reader-case-cards) select {display:none}
      .practice-board .viewer {display:grid;grid-template-columns:minmax(0,3fr) minmax(320px,2fr);align-items:start}
      .practice-board .viewer .stage {position:sticky;top:16px;min-width:0}
      .practice-board .board-controls {min-width:0}
    }
    @media(max-width:640px){
      html body #boardNotes .guide-header {flex-wrap:wrap;padding:8px 12px;gap:4px}
      html body #boardNotes .guide-header .reader-crumb {flex-basis:100%}
      html body #boardNotes .guide-header .lesson-view-switch {margin-right:auto}
      #boardNotes .oll-flow-step {grid-template-columns:minmax(0,1fr) minmax(0,1.2fr) minmax(0,1fr);gap:6px}
      #boardNotes .oll-transition code {font-size:11px;padding:3px}
    }
  `;
  style.textContent += `
    html body .shell {max-width:846px;padding-inline:24px}
    html body .shell .header {border:0;height:56px;padding:16px 0 10px}
    html body .shell .shared-lesson-bar {display:flex;align-items:center;justify-content:space-between;gap:12px;margin:6px 0 10px}
    .shared-crumb {min-width:0;flex:1;font-size:14px}
    .reading-toggle {flex:none;display:grid;place-items:center;width:38px;height:38px;min-height:38px;border-radius:50%;padding:8px;background:#fff1bc;border:1px solid #d7c88b;color:#39331b}
    .reading-toggle:hover {background:#ffeb9b}
    .reading-toggle svg {width:20px;height:20px}
    html body .practice-board .lesson-top {display:none!important}
    html body .practice-board .viewer {display:flex!important;flex-direction:column!important;gap:10px;position:static!important;overflow:visible!important;border:0!important;background:transparent!important;box-shadow:none!important}
    html body .practice-board .viewer .stage {width:100%;position:relative!important;top:auto!important;min-height:0;background:var(--paper);border:1px solid var(--line);border-radius:16px;padding:8px 12px 12px;overflow:visible}
    html body .practice-board .stage #cube {height:clamp(160px,calc(100dvh - 480px),290px);width:100%}
    html body .practice-board .stage-actions {position:static!important;inset:auto!important;transform:none;display:flex;gap:8px}
    html body .practice-board .board-controls {width:100%;min-width:0;padding:16px 20px;background:#F0F0F0;border-radius:16px;border:0}
    html body .practice-board .case-toolbar {margin-bottom:10px;min-width:0}
    html body .practice-board .case-tabs {min-width:0}
    html body .practice-board #openGuide {display:none!important}
    html body.reading-mode #practiceBoard, html body #practiceBoard[hidden] {display:none!important}
    html body:has(#boardNotes[open]) {overflow:visible!important}
    html body #boardNotes[open] {display:block!important;position:static!important;inset:auto!important;width:100%!important;height:auto!important;max-height:none!important;overflow:visible!important;background:transparent!important;margin:0!important}
    html body #boardNotes .guide-header {display:none!important}
    html body #boardNotes .guide-body {width:100%;max-width:800px;min-height:0;overflow:visible;padding:24px 0 40px;margin:auto;background:transparent}
    html body #boardNotes [data-reader-case],html body #boardNotes .lesson-example,html body #boardNotes .pll-recognition {scroll-margin-top:24px}
    .reader-practice-action {margin:14px 0 0;min-height:36px}
    html body #siteMenu[open] {position:fixed!important;inset:auto!important;top:var(--menu-top,72px)!important;right:var(--menu-right,16px)!important;left:auto!important;bottom:auto!important;margin:0!important;width:min(340px,calc(100vw - 24px))!important;max-height:calc(100dvh - var(--menu-top,72px) - 16px)!important;height:auto!important;overflow:auto!important;background:#eee!important;border:1px solid var(--line)!important;border-radius:18px!important;box-shadow:0 8px 28px #0001!important;z-index:40;padding:14px!important}
    html body #siteMenu .site-menu-header,html body #siteMenu .site-menu-content>h3,html body #siteMenu .nav-tool span,html body #siteMenu .nav-tools .step-group {display:none!important}
    html body #siteMenu .site-menu-content {padding:0!important}
    html body #siteMenu .nav-tool {min-height:38px;padding:8px;text-align:left;background:transparent;border:0}
    @media(max-width:640px){html body .shell{padding-inline:12px}html body .shell .shared-lesson-bar{margin:8px 0 12px;gap:6px}.shared-crumb{font-size:12px}html body #boardNotes .guide-body{padding:16px 0 32px}html body .practice-board .board-controls{padding:12px}html body .practice-board .viewer .stage{padding-inline:4px}}
  `;
  style.textContent += `
    /* Keep the practice task in the first viewport; reading remains naturally scrollable. */
    @media(min-width:641px){
      html body .shell .header{padding:16px 0 10px}
      html body .shell .shared-lesson-bar{margin:6px 0 10px}
      html body .practice-board .viewer{gap:8px}
      html body .practice-board .viewer .stage{padding:8px 12px 12px}
      html body .practice-board .stage #cube{height:clamp(160px,calc(100dvh - 480px),290px)}
      
      html body .practice-board .board-controls{padding:12px 16px}
      html body .practice-board .case-toolbar{margin-bottom:6px}
    }
    @media(min-width:641px) and (max-height:760px){
      html body .practice-board .stage #cube{height:clamp(140px,calc(100dvh - 490px),230px)}
      html body .shell .header{padding:10px 0 6px}
      html body .shell .shared-lesson-bar{margin:4px 0 6px}
      html body .practice-board .board-controls{padding:8px 12px}
    }
  `;
  style.textContent += `

    html body .practice-board .viewer .stage{aspect-ratio:auto;height:auto;max-width:none;gap:6px}
    html body .practice-board .stage #cube{position:static;inset:auto;flex:none}
    html body .practice-board .viewtools{position:static;inset:auto;justify-content:center;flex-wrap:wrap;padding:0;gap:4px}
    html body .practice-board .viewtools button{min-height:30px;padding:0 10px;font-size:12px}
    html body .practice-board .stage-actions button{width:34px;height:34px;min-height:34px;border-radius:50%}
    html body .practice-board .case-toolbar{align-items:center;border:1px solid #D0D0D0;background:#EDEDED;border-radius:10px;padding:3px;gap:4px;margin-bottom:8px}
    html body .practice-board .case-tabs{gap:3px;flex:1 1 auto}
    html body .practice-board .case-tabs button,html body .tab-more-button,html body #chooseF2L{min-height:30px;padding:4px 10px;border-radius:7px;font-size:13px;line-height:20px;box-shadow:none}
    html body .practice-board .case-tabs button.active,html body #chooseF2L{background:var(--paper);box-shadow:0 1px 3px #0001;color:var(--ink)}
    html body .practice-board .case-tabs button.is-overflow{display:none}
    html body .practice-board .board-controls #guidedControls:not(.hidden){display:block}
    html body .practice-board .board-controls #lessonNavigation{padding:0;margin:8px 0 0}
    html body .shell .header{height:56px}
    html body .practice-board{padding-top:0}
    @media(max-width:640px){html body .practice-board .stage #cube{height:clamp(150px,36svh,240px)}html body .practice-board .case-tabs button.is-overflow{display:inline-flex}}
  `;
  style.textContent += `
    html body .shell .footer, html body #lessonNavigation, html body #boardNotes .reader-pager,
    html body #boardNotes .reader-case-pager, html body .practice-board #prev,
    html body .practice-board #next {display:none!important}
  `;
  style.textContent += `
    html body .practice-board .viewtools {display:none!important}
    html body .practice-board .stage-actions .reset-camera {display:inline-flex!important;align-items:center;justify-content:center;padding:0}
    html body .practice-board .stage-actions .reset-camera::before,
    html body .practice-board .stage-actions .reset-camera::after {content:none!important;display:none!important}
    html body .practice-board .stage-actions .reset-camera svg {display:block;width:18px;height:18px;flex:none}
  `;
  style.textContent += `
    html body .shell {width:100%;max-width:846px;box-sizing:border-box}
    html body .practice-board .case-toolbar {max-width:100%;overflow:hidden}
    html body .practice-board .case-tabs {display:flex;flex-wrap:nowrap!important;flex:1 1 0;min-width:0;max-width:100%;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}
    html body .practice-board .case-tabs::-webkit-scrollbar {display:none}
    html body .practice-board .case-tabs button {flex:0 0 auto;white-space:nowrap}
    html body .practice-board .case-tabs button.is-overflow {display:inline-flex}
    html body .case-toolbar .tab-more {display:none!important}
    html body .practice-board .board-controls {background:#F0F0F0}
    @media(max-width:640px){html body .shell{padding-inline:12px}}
  `;
  style.textContent += `
    #boardNotes .lesson-toc{display:none!important}
    #boardNotes .reader-floating-toc{position:fixed;right:max(16px,calc((100vw - 798px)/2 - 96px));top:50%;transform:translateY(-50%);z-index:30}
    #boardNotes .reader-floating-toc[hidden],#boardNotes .reader-toc-panel[hidden]{display:none!important}
    #boardNotes .reader-toc-toggle{display:flex;flex-direction:column;align-items:flex-end;gap:8px;padding:12px 10px;border:0;background:var(--paper);border-radius:8px;min-width:36px;box-shadow:none}
    #boardNotes .reader-toc-marker{display:block;width:18px;height:2px;border-radius:2px;background:#d9d9d9}
    #boardNotes .reader-toc-marker:nth-child(even){width:13px}
    #boardNotes .reader-toc-marker.active{background:var(--ink)}
    #boardNotes .reader-toc-panel{position:absolute;right:calc(100% + 10px);top:50%;transform:translateY(-50%);width:min(300px,calc(100vw - 76px));max-height:65vh;overflow:auto;background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:16px;box-shadow:0 8px 24px #0001}
    #boardNotes .reader-toc-panel strong{display:block;font-size:12px;margin:0 8px 6px;color:var(--muted)}
    #boardNotes .reader-toc-entry{display:block;width:100%;text-align:left;border:0;background:transparent;min-height:34px;padding:8px 10px;font-size:13px;line-height:1.45;white-space:normal}
    #boardNotes .reader-toc-entry[aria-current=location]{background:var(--soft);font-weight:650}
    #boardNotes .lesson-article .oll-flow-steps{display:grid;gap:12px;margin:18px 0}
    #boardNotes .lesson-article .oll-transition code{font:600 13px/1.5 ui-monospace,monospace;background:var(--soft);border-radius:5px;padding:3px 6px}
    @media(max-width:980px){#boardNotes .reader-floating-toc{right:12px;top:auto;bottom:22px;transform:none}#boardNotes .reader-toc-panel{top:auto;bottom:0;transform:none}#boardNotes .reader-toc-toggle{border:1px solid var(--line)}}
  `;
  style.textContent += `
    html body .practice-board .case-tabs {overflow-x:auto!important;overflow-y:hidden!important;flex:1 1 0!important;min-width:0!important;max-width:100%;touch-action:pan-x pan-y;user-select:none}
    html body .practice-board .case-tabs button {flex:0 0 auto!important;max-width:none;white-space:nowrap}
    html body .practice-board .case-tabs.is-dragging,html body .practice-board .case-tabs.is-dragging button {cursor:grabbing}
  `;
  style.textContent += `
    #boardNotes .reader-floating-toc:has(.reader-toc-panel:not([hidden]))::before{content:'';position:absolute;right:100%;top:0;width:10px;height:100%}
  `;
  style.textContent += `
    /* Mask the scroll content, not its border or hit targets. */
    html body .practice-board .case-tabs{--fade-left:0px;--fade-right:0px;mask-image:linear-gradient(to right,transparent 0px,#000 var(--fade-left),#000 calc(100% - var(--fade-right)),transparent 100%);-webkit-mask-image:linear-gradient(to right,transparent 0px,#000 var(--fade-left),#000 calc(100% - var(--fade-right)),transparent 100%)}
    html body .practice-board .case-tabs.has-scroll-left{--fade-left:28px}
    html body .practice-board .case-tabs.has-scroll-right{--fade-right:28px}
    html body .practice-board .case-tabs:not(.has-scroll-left):not(.has-scroll-right){mask-image:none;-webkit-mask-image:none}
  `;
  style.textContent += `
    #boardNotes .edge-decision-table{width:100%;border-collapse:collapse;font-size:14px;line-height:1.5;margin:16px 0}
    #boardNotes .edge-decision-table th,#boardNotes .edge-decision-table td{text-align:left;padding:8px 5px;border-bottom:1px solid var(--line);overflow-wrap:normal}
    #boardNotes .edge-swatch{display:inline-block;width:12px;height:12px;border-radius:2px;vertical-align:baseline}
    @media(max-width:480px){#boardNotes .edge-decision-table{font-size:12px}#boardNotes .edge-decision-table th,#boardNotes .edge-decision-table td{padding:6px 3px}}
  `;
  // One heading scale for every reading surface: title 32, section 24, sub-section 20.
  style.textContent += `
    html body #boardNotes#boardNotes .guide-body h2,
    html body #boardNotes .lesson-article #guide > .card > h3,
    html body #boardNotes .lesson-article #lessonDescription h3 {font-size:24px;line-height:1.35;font-weight:500;letter-spacing:-.2px;margin:0 0 10px}
    html body #boardNotes .lesson-article #lessonDescription h3:not(:first-child) {margin-top:24px}
    html body #boardNotes .lesson-recognition-visual p {margin:0 0 12px}
    html body #boardNotes .oll-article h3,
    html body #boardNotes .lesson-article .pll-recognition h3 {font-size:20px;line-height:1.4;font-weight:500;letter-spacing:0}
    @media(max-width:560px){
      html body #boardNotes#boardNotes .guide-body h2,
      html body #boardNotes .lesson-article #guide > .card > h3,
      html body #boardNotes .lesson-article #lessonDescription h3 {font-size:22px}
    }
  `;
  style.textContent += `
    #boardNotes .oll-finder p {margin:0 0 12px}
    #boardNotes .oll-finder-group {padding:18px 0 4px}
    #boardNotes .oll-finder-grid {display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin:0 0 8px}
    #boardNotes .oll-finder-grid button {display:grid;justify-items:center;align-content:start;gap:6px;min-width:0;padding:12px;font-size:14px;line-height:1.45;font-weight:400;white-space:normal;text-align:center}
    #boardNotes .oll-finder-grid svg {width:128px;max-width:100%;height:auto}
    #boardNotes .oll-back {display:block;margin-top:10px;padding-inline:0}
    @media(max-width:420px){#boardNotes .oll-finder-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
  `;
  style.textContent += `
    html body #boardNotes .lesson-article .f2l-explain {padding:26px 0;border-top:1px solid var(--line)}
    html body #boardNotes .lesson-article .f2l-explain:first-child {border-top:0;padding-top:0}
    #boardNotes .f2l-explain p, #boardNotes .f2l-explain li {font-size:16px;line-height:1.7}
    #boardNotes .f2l-explain p {margin:0 0 12px}
    #boardNotes .f2l-explain ol {margin:0 0 12px;padding-left:24px}
    #boardNotes .f2l-turn-point {margin-top:14px;padding-top:14px;border-top:1px solid var(--line)}
    #boardNotes .f2l-strip {display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px 14px;margin:14px 0 18px}
    #boardNotes .f2l-strip figure {margin:0;width:170px;text-align:center}
    #boardNotes .f2l-strip svg {width:100%;height:auto}
    #boardNotes .f2l-strip figcaption {font-size:14px;color:var(--muted)}
    #boardNotes .f2l-turns {display:grid;justify-items:center;gap:4px;font-size:16px}
    #boardNotes .f2l-turns code {font-weight:700;white-space:nowrap}
    #boardNotes .f2l-basic-grid {display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
    #boardNotes .f2l-basic-grid button, #boardNotes .f2l-options button {display:grid;justify-items:center;align-content:start;gap:6px;min-width:0;padding:12px 8px;font-size:14px;line-height:1.4;font-weight:400;white-space:normal;text-align:center}
    #boardNotes .f2l-basic-grid svg {width:128px;max-width:100%;height:auto}
    #boardNotes .f2l-basic-grid code {font-weight:700;margin-top:auto}
    #boardNotes .f2l-basic-grid strong {font-weight:600}
    #boardNotes .f2l-question {border:0;margin:0 0 20px;padding:0;min-width:0}
    #boardNotes .f2l-question legend {font-size:16px;font-weight:500;line-height:1.5;padding:0;margin:0 0 8px}
    #boardNotes .f2l-options {display:flex;flex-wrap:wrap;gap:10px}
    #boardNotes .f2l-options button {width:130px}
    #boardNotes .f2l-options svg {width:88px;height:auto}
    #boardNotes .f2l-explain button[aria-pressed=true], #boardNotes .oll-finder button[aria-pressed=true] {border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
    @media(max-width:560px){
      #boardNotes .f2l-basic-grid {grid-template-columns:repeat(2,minmax(0,1fr))}
      #boardNotes .f2l-strip {flex-direction:column}
      #boardNotes .f2l-options {display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
      #boardNotes .f2l-options:has(button:nth-child(4)), #boardNotes .f2l-options:not(:has(button:nth-child(3))) {grid-template-columns:repeat(2,minmax(0,1fr))}
      #boardNotes .f2l-arrow {transform:rotate(90deg)}
      #boardNotes .f2l-options button {width:auto}
    }
  `;
  document.head.append(style);

  function navigateLesson(mi, si, stayInReader) {
    if (typeof mode !== 'undefined' && mode !== 'learn') setMode('learn');
    if (Number(select.value) !== mi) {
      select.value = String(mi);
      select.dispatchEvent(new Event('change'));
    }
    if (typeof stepIndex !== 'undefined' && stepIndex !== si) openStep(si);
    if (stayInReader && reader) {
      if(playing||anim){stop();draw();updateUI();}
      if (!reader.open) reader.show();
      setReadingLayout(true);
      reader.scrollTop = 0;
      reader.querySelector('.guide-body').scrollTop=0;
      refreshReader();
      window.scrollTo({top:0,behavior:'instant'});
    }
  }

  function buildCrumb(container, inReader) {
    const mi = Math.max(0, methods.indexOf(method));
    const active = methods[mi];
    if (!active) return;
    container.classList.add('rubik-crumb');
    const methodMenu=el('select');
    methodMenu.setAttribute('aria-label','Chọn nhóm kiến thức');
    const f=el('option');f.value='foundation';f.textContent='Nền tảng';methodMenu.append(f);
    methods.forEach((m,i)=>{const o=el('option');o.value=String(i);o.textContent=m.shortName||m.name;methodMenu.append(o)});
    methodMenu.value=current.id==='intro'?'foundation':String(mi);
    methodMenu.addEventListener('change',()=>{
      if(methodMenu.value==='foundation'){openFoundation('pieces');return;}
      const n=Number(methodMenu.value);
      navigateLesson(n,1,inReader);
    });
    const stepMenu=el('select');
    stepMenu.setAttribute('aria-label','Chọn bài');
    if(current.id==='intro'){
      foundationItems.forEach(([key,label])=>{const o=el('option');o.value=key;o.textContent=label;stepMenu.append(o)});
      stepMenu.value=foundationSection;
      stepMenu.addEventListener('change',()=>openFoundation(stepMenu.value));
    }else{
      active.steps.forEach((step,i)=>{if(step.id==='intro')return;const o=el('option');o.value=String(i);o.textContent=i+'. '+(step.short||step.title);stepMenu.append(o)});
      stepMenu.value=String(stepIndex);
      stepMenu.addEventListener('change',()=>navigateLesson(mi,Number(stepMenu.value),inReader));
    }
    container.replaceChildren(el('span',null,'Rubik'),el('span','crumb-sep','›'),methodMenu,el('span','crumb-sep','›'),stepMenu);
  }
  function openFoundation(key){
    foundationSection=key;
    navigateLesson(Math.max(0,methods.indexOf(method)),0,true);
    requestAnimationFrame(()=>{const target=reader.querySelector('#foundation-'+key);scrollToReaderAnchor(target)});
  }
  let readerCrumb, readerPager;
  if (reader) {
    readerCrumb = el('nav', 'reader-crumb'); readerCrumb.setAttribute('aria-label', 'Điều hướng bài học');
    reader.querySelector('.guide-header').prepend(readerCrumb);
    readerPager = el('nav', 'reader-pager'); readerPager.setAttribute('aria-label', 'Bài trước và tiếp theo');
    reader.querySelector('.guide-body').append(readerPager);
  }

  /* OLL working draft: diagrams are generated from the cube engine, not hand-drawn. */
  const ollArticle = el('article', 'oll-article');
  ollArticle.hidden = true;
  if (reader) reader.querySelector('.guide-body').prepend(ollArticle);
  const ollAlgorithms = {
    sexy: "R U R' U'", inverse: "U R U' R'", sune: "R U R' U R U2 R'", anti: "R U2 R' U' R U' R'"
  };
  const ollDiagram=(state,edgesOnly=false,rings=[])=>topDiagram(state,edgesOnly?'yellow-edges':'yellow-corners',rings);
  const pllDiagram=(state,cornersOnly=false)=>topDiagram(state,cornersOnly?'side-corners':'side-edges');
  // 3D samples: colour the pieces of this step and the six centres, grey out everything else.
  function focusCube(state,n){
    if(isSolved(state)||current.id==='intro')return state;
    const keep=new Set(focusFor(current,activeCase,state,n).keys());
    if(current.id==='white-cross')[...topEdges,...bottomEdges].forEach(p=>{if(cubie(state,p).some(k=>k.c==='W'))keep.add(p.join())});
    if(current.id==='finish'||current.id==='yellow-corners')topCorners.forEach(p=>keep.add(p.join()));
    return state.map(k=>keep.has(k.p.join())||k.p.filter(v=>v===0).length===2?k:{...k,c:'muted'});
  }
  // One-glance table: count yellow corners on top, then check one place.
  const OLL_FINDER=[
    ['Mặt trên không có góc vàng nào','Tìm mặt bên có 2 góc vàng. Có mấy mặt như vậy?',[['oll-h','2 mặt, đối diện nhau'],['oll-pi','Chỉ 1 mặt']]],
    ['Mặt trên có 1 góc vàng','Xoay tầng trên (U) để đưa góc đó về gần bạn, bên trái. Rồi nhìn góc có viền: ô vàng nằm ở mặt nào?',[['sune','Ở mặt trước (F)'],['antisune','Ở mặt phải (R)']]],
    ['Mặt trên có 2 góc vàng','Hai góc nằm chéo hay cạnh nhau? Nếu cạnh nhau, xoay tầng trên (U) để đưa cả hai ra phía sau, rồi nhìn 2 góc có viền.',[['oll-diagonal','Nằm chéo nhau'],['oll-u','Cạnh nhau, 2 ô vàng cùng ở mặt trước (F)'],['oll-t','Cạnh nhau, 1 ô vàng ở mặt trái (L), 1 ô ở mặt phải (R)']]]
  ];
  function ollFinder(cases){
    return '<section class="oll-finder" id="ollFinder"><h2>Bạn đang ở tình huống nào?</h2><p>Mỗi viên góc có một ô vàng. Đếm xem mấy ô vàng nằm ở <strong>mặt trên (U)</strong>. Các ô vàng còn lại nằm ở <strong>mặt bên</strong>, trong hình là ô vẽ ngoài khung vuông.</p>'
      +OLL_FINDER.map(([title,ask,items])=>'<div class="oll-finder-group"><h3>'+esc(title)+'</h3><p>'+esc(ask)+'</p><div class="oll-finder-grid">'+items.map(([id,text])=>{const c=cases.find(k=>k.id===id);return '<button type="button" data-find-case="'+id+'">'+ollDiagram(apply(c.start,c.spot.turn),false,c.spot.look)+'<span>'+esc(text)+'</span></button>'}).join('')+'</div></div>').join('')+'</section>';
  }
  // Render the same case records used by practice, not independent algorithms.
  function renderOLLArticle(){
    const edgesOnly=current.id==='yellow-cross';
    const cases=current.cases;
    function groupsFor(c){
      return formulaChunks(c.moves.join(' ')).map(ch=>[ch.label,ch.moves.join(' ')]);
    }
    function caseFlow(c){
      let state=c.start;
      const groups=groupsFor(c);
      let html='<div class="oll-flow-steps">';
      for(const [i,[label,formula]] of groups.entries()){
        const before=state;
        state=apply(state,split(formula));
        html+='<div class="oll-flow-step"><figure>'+ollDiagram(before,edgesOnly)+'<figcaption>'+(i===0?'Trước':'Sau cụm '+i)+'</figcaption></figure><div class="oll-transition"><strong>'+esc(label)+'</strong><code>'+esc(formula)+'</code><span aria-hidden="true">→</span></div><figure>'+ollDiagram(state,edgesOnly)+'<figcaption>'+(i===groups.length-1?'Kết quả':'Sau cụm '+(i+1))+'</figcaption></figure></div>';
      }
      return html+'</div>';
    }
    const back=edgesOnly?'':'<button type="button" class="quiet oll-back" data-find-back>Tìm tình huống khác</button>';
    const titles=edgesOnly?'Tạo dấu cộng vàng':'Làm kín mặt vàng (OLL)';
    ollArticle.innerHTML='<small>CFOP · Tầng cuối</small><h1>'+titles+'</h1><p>'+ (edgesOnly?'Cầm mặt vàng ở trên. Chỉ nhìn 4 ô sát ô tâm vàng, bỏ qua 4 ô góc.':'Đã có dấu cộng vàng. Giờ đưa ô vàng của cả 4 góc lên mặt trên (U). Các mặt bên chưa cần khớp màu.')+'</p><p>Các hình đều nhìn từ trên xuống, phía dưới hình là mặt trước (F), gần bạn. Chỉ nhìn các ô màu đậm, bỏ qua các ô mờ.</p>'
      +(edgesOnly?'':ollFinder(cases)+'<h2>Cách làm từng tình huống</h2><p>Không cần nhớ cả 7 công thức. Sune và Anti-Sune là hai công thức gốc. Năm tình huống còn lại thì có bốn cái ghép từ hai công thức này. Chỉ tình huống 2 mặt bên có cặp vàng là công thức riêng.</p>')
      +cases.map(c=>'<section data-reader-case="'+esc(c.id)+'"><h3>'+esc(c.label)+'</h3><p>'+esc(c.setup)+'</p>'+caseFlow(c)+'<p><strong>Công thức đầy đủ:</strong></p><div class="reader-formula">'+formulaPatternHTML(c.moves.join(' '),esc)+'</div><p><strong>Kiểm tra:</strong> '+esc(c.result)+'</p>'+back+'</section>').join('')
      +'<p><strong>Khi nào bỏ qua?</strong> '+(edgesOnly?'Khi đã có sẵn dấu cộng vàng. Sang luôn bài Làm kín mặt vàng.':'Khi cả 9 ô ở mặt trên (U) đã vàng. Sang luôn bài Xếp góc tầng trên.')+'</p>';
  }
  ollArticle.addEventListener('click',e=>{
    const find=e.target.closest('[data-find-case]');
    if(find)chooseReaderCase(current.cases.findIndex(c=>c.id===find.dataset.findCase));
    else if(e.target.closest('[data-find-back]'))scrollToReaderAnchor(ollArticle.querySelector('#ollFinder'));
  });
  let ollRenderedStep='';
  function syncOLLArticle(){
    if(!reader)return;
    const enabled=method.id==='cfop'&&['yellow-cross','cfop-oll'].includes(current.id);
    reader.classList.toggle('oll-reader',enabled);ollArticle.hidden=!enabled;
    if(enabled){
      if(ollRenderedStep!==current.id){renderOLLArticle();ollRenderedStep=current.id}
      ollArticle.querySelectorAll('[data-reader-case]').forEach(section=>section.classList.toggle('selected-reader-case',section.dataset.readerCase===activeCase.id));
      ollArticle.querySelectorAll('[data-find-case]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.findCase===activeCase.id)));
    }
  }

  /* Shared article presentation: keep the original guide nodes and their event handlers. */
  const lessonArticle = el('article','lesson-article');
  const articleHeader = el('header');
  const articleToc = el('nav','lesson-toc');
  articleToc.setAttribute('aria-label','Mục lục bài học');
  const examples = el('section','lesson-example');
  if(reader){
    const body=reader.querySelector('.guide-body');
    lessonArticle.append(articleHeader,articleToc,$('lessonDescription'),examples,$('guide'),$('legend'));
    body.insertBefore(lessonArticle,readerPager);
  }

  const pllRecognition=el('section','pll-recognition');
  pllRecognition.hidden=true;
  if(reader)lessonArticle.insertBefore(pllRecognition,examples);
  function renderPLLRecognition(){
    const enabled=current.id==='cfop-pll-corners';
    pllRecognition.hidden=!enabled;
    if(!enabled)return;
    const faces=[
      {name:'Trước (F)',axis:2,sign:1},
      {name:'Phải (R)',axis:0,sign:1},
      {name:'Sau (B)',axis:2,sign:-1},
      {name:'Trái (L)',axis:0,sign:-1}
    ];
    function faceData(state,f){
      const normal=[0,0,0];normal[f.axis]=f.sign;
      const p=[0,1,0];p[f.axis]=f.sign;
      const other=f.axis===2?0:2;
      const order=f.axis===2?f.sign:-f.sign;
      return [-order,0,order].map(n=>{const point=p.slice();point[other]=n;return sticker(state,point,normal)});
    }
    function faceStrip(state,f){
      const row=faceData(state,f),same=row[0]===row[2];
      let svg='<svg viewBox="0 0 110 110" role="img" aria-label="'+esc(f.name+': '+(same?'có Headlights':'không có Headlights'))+'">';
      for(let i=0;i<9;i++){
        const x=8+(i%3)*32,y=8+Math.floor(i/3)*32;
        svg+='<rect x="'+x+'" y="'+y+'" width="29" height="29" rx="3" fill="'+(i===0||i===2?COL[row[i]]:'#dce1e5')+'"/>';
        if(i===0||i===2)svg+='<rect x="'+(x-2)+'" y="'+(y-2)+'" width="33" height="33" rx="4" fill="none" stroke="#333" stroke-width="1.5"/>';
      }
      return '<figure>'+svg+'</svg><figcaption>'+esc(f.name)+'<br>'+(same?'✓ Cùng màu':'Khác màu')+'</figcaption></figure>';
    }
    const cases=[activeCase];
    const matching=cases.map(c=>{
      const count=faces.filter(f=>{const a=faceData(c.start,f);return a[0]===a[2]}).length;
      const spec=FORMULA_PATTERNS[c.formula];
      const chunks=spec?spec.chunks.map(ch=>'<div class="pll-chunk-item"><small>'+esc(ch.label)+'</small><code class="pll-chunk pll-'+ch.tone+'">'+esc(ch.moves.join(' '))+'</code></div>').join(''):'';
      return '<h3>'+esc(c.label)+'</h3><div class="pll-face-grid">'+faces.map(f=>faceStrip(c.start,f)).join('')+'</div><p>'+esc(count===1?'Trong hình, mặt trái (L) có 2 ô cùng màu '+(COLORS_VN[faceData(c.start,faces[3])[0]]||'').toLowerCase()+'. Trên khối của bạn, tìm mặt có 2 ô cùng màu, đưa mặt đó về bên trái (L), rồi làm công thức:':'Không mặt nào có 2 ô cùng màu. Bạn không cần chọn cách cầm: giữ mặt vàng ở trên, rồi làm công thức:')+'</p><div class="pll-chunk-list">'+chunks+'</div>'+(spec?'<p>'+esc(spec.note)+'</p>':'');
    }).join('');
    pllRecognition.innerHTML='<h2>Tìm hai ô cùng màu</h2><p>Cầm mặt vàng ở trên, xem lần lượt 4 mặt bên. Ở mỗi mặt, nhìn 2 ô ở hai đầu hàng trên (2 ô có viền trong hình). Hai ô đó có cùng màu với nhau không?</p><p>Hai ô cùng màu như vậy gọi là <strong>Headlights</strong> (hai đèn pha).</p>'+matching+'<h3>Khi nào không cần công thức?</h3><p>Khi mặt bên nào cũng có 2 ô hai đầu cùng màu. Chỉ xoay tầng trên (U) đến khi chúng trùng màu ô tâm của mặt đó, rồi sang bước 6. Ô nằm giữa có thể vẫn lệch.</p>';
  }


  const foundationContent=el('section','foundation-content');
  if(reader)lessonArticle.insertBefore(foundationContent,examples);
  function renderFoundation(){
    foundationContent.hidden=current.id!=='intro';
    if(foundationContent.hidden)return;
    const moves=[['Sexy Move',"R U R' U'"],['Inverse Sexy',"U R U' R'"],['Sune',"R U R' U R U2 R'"],['Anti-Sune',"R U2 R' U' R U' R'"],['Sledgehammer',"R' F R F'"]];
    foundationContent.innerHTML='<section id="foundation-pieces"><h2>1. Hiểu khối Rubik</h2><p>Rubik 3×3 có ba loại viên. Đếm số màu trên viên là biết nó thuộc loại nào.</p>'+visual()+'<p><strong>Viên tâm (Center):</strong> 6 viên, mỗi viên 1 màu, nằm chính giữa mỗi mặt. Khi xoay các mặt, viên tâm không đổi chỗ. Vì vậy ô tâm màu gì thì cả mặt đó phải có màu ấy.</p><p><strong>Viên cạnh (Edge):</strong> 12 viên, mỗi viên 2 màu, nằm giữa hai viên góc. Ví dụ, viên xanh lá, đỏ phải nằm giữa mặt có ô tâm xanh lá và mặt có ô tâm đỏ.</p><p><strong>Viên góc (Corner):</strong> 8 viên, mỗi viên 3 màu. Ví dụ, viên trắng, xanh lá, đỏ phải nằm ở góc nơi ba mặt trắng, xanh lá và đỏ gặp nhau.</p><p><strong>Cách gọi vị trí:</strong> Mặt trước (F) là mặt quay về phía bạn. Góc trước phải là góc gần bạn, bên tay phải. Góc sau trái là góc xa bạn, bên tay trái. Khe là chỗ ở tầng giữa, nằm giữa hai ô tâm.</p><p><strong>Xoay cả khối</strong> là đổi cách cầm, không viên nào đổi chỗ so với các ô tâm. <strong>Xoay tầng trên (U)</strong> là chỉ xoay 9 viên trên cùng. Khi bài ghi (U), bạn xoay U, U′ hoặc U2 đều được, miễn là tới đúng chỗ.</p></section><section id="foundation-notation"><h2>2. Ký hiệu xoay</h2><p>Mỗi chữ cái là một mặt: U trên, D dưới, R phải, L trái, F trước, B sau.</p><p>Chỉ có chữ cái (R): xoay một phần tư vòng theo chiều kim đồng hồ, tính khi nhìn thẳng vào mặt đó. Thêm dấu nháy (R′): xoay ngược lại. Thêm số 2 (R2): xoay nửa vòng.</p><button type="button" class="quiet foundation-notation-link">Xem bảng ký hiệu đầy đủ</button></section><section id="foundation-movement"><h2>3. Các cụm nước hay gặp</h2><p>Công thức dài thường ghép từ vài cụm ngắn dưới đây. Mới bắt đầu, bạn chỉ cần quen Sexy Move. Thử trên khối đã giải: làm R U R′ U′ đủ 6 lượt, khối sẽ trở về như cũ.</p>'+moves.map(([label,formula])=>'<p><strong>'+esc(label)+'</strong> · <code>'+esc(formula)+'</code></p>').join('')+'</section>';
    foundationContent.insertAdjacentHTML('beforeend',"<section id=\"foundation-glossary\"><h2>4. Thuật ngữ Rubik</h2><p>Không cần học thuộc phần này. Khi gặp một từ lạ trong bài hoặc trên mạng, quay lại đây để tra.</p><dl class=\"rubik-glossary\"><dt>Sticker</dt><dd>Một ô màu. Viên góc có 3 ô màu, viên cạnh có 2 ô màu.</dd><dt>Headlights (hai đèn pha)</dt><dd>2 ô cùng màu ở hai đầu hàng trên của một mặt bên, giống hai đèn pha ô tô. Bỏ qua ô nằm giữa chúng. Ở bước OLL, tìm 2 ô vàng. Ở bước PLL, 2 ô cùng màu nào cũng được.</dd><dt>Double Headlights</dt><dd>Có hai cặp Headlights cùng lúc. Ở tình huống OLL H, hai cặp vàng nằm ở hai mặt đối diện nhau.</dd><dt>Orientation (định hướng)</dt><dd>Ô màu của viên đang nằm ở mặt nào. Ví dụ, ô vàng đã nằm ở mặt trên (U), dù viên có thể chưa đúng chỗ.</dd><dt>Permutation (hoán vị)</dt><dd>Viên đang nằm ở chỗ nào. Ví dụ, viên đã nằm đúng chỗ, dù ô vàng có thể còn nằm ở mặt bên.</dd><dt>CFOP</dt><dd>Tên một cách giải, ghép từ 4 bước: Cross (dấu cộng trắng), F2L (hai tầng dưới), OLL (làm kín mặt vàng), PLL (xếp tầng trên (U) về đúng chỗ).</dd><dt>F2L — First Two Layers</dt><dd>Hai tầng đầu tiên. Ghép một viên góc với một viên cạnh thành cặp, rồi đưa cả cặp vào khe.</dd><dt>OLL — Orientation of the Last Layer</dt><dd>Xoay để mặt trên (U) vàng kín. Các mặt bên chưa cần khớp màu. EO là phần làm dấu cộng vàng, CO là phần làm 4 ô góc vàng.</dd><dt>PLL — Permutation of the Last Layer</dt><dd>Khi mặt vàng đã kín, đổi chỗ các viên tầng trên (U) để các mặt bên khớp màu.</dd><dt>Case / Pattern / Movement / Chunk</dt><dd>Case: tình huống bạn đang gặp. Pattern: hình giúp bạn nhận ra tình huống. Movement: một nước hoặc một chuỗi nước xoay. Chunk: vài nước đi liền nhau, nhớ thành một cụm.</dd><dt>Setup / AUF</dt><dd>Setup: xoay khối về đúng cách cầm trước khi làm công thức. AUF (Adjustment of U Face): xoay tầng trên (U) lần cuối cho khớp màu các mặt bên.</dd><dt>2-look</dt><dd>Chia một bước lớn thành hai bước nhỏ. Mỗi bước nhìn một lần, làm một công thức. Cách này ít công thức phải nhớ hơn.</dd></dl></section>");
    foundationContent.querySelector('button').onclick=()=>{reader.close();openNotation()};
  }
  function makeViewSwitch(inReader){
    const group=el('div','lesson-view-switch');group.setAttribute('role','group');group.setAttribute('aria-label','Chế độ bài');
    for(const [label,isLesson] of [['Bài học',true],['Thực hành',false]]){
      const b=el('button',null,label);b.type='button';b.setAttribute('aria-pressed',String(inReader===isLesson));
      b.onclick=()=>{if(isLesson&&!reader.open)guide.click();else if(!isLesson&&reader.open)reader.close()};
      group.append(b);
    }
    return group;
  }



  const recognitionVisual=el('section','lesson-recognition-visual');
  if(reader)lessonArticle.insertBefore(recognitionVisual,examples);
  function renderRecognitionVisual(){
    const eligible=['white-cross','white-corners','middle','yellow-edges','yellow-corners','finish','cfop-pll-edges'];
    recognitionVisual.hidden=!eligible.includes(current.id);
    if(recognitionVisual.hidden)return;
    const c=activeCase;
    if(current.id==='cfop-pll-edges'||current.id==='yellow-edges'){
      const dirs=[['Sau','B',[0,1,-1],[0,0,-1]],['Phải','R',[1,1,0],[1,0,0]],['Trước','F',[0,1,1],[0,0,1]],['Trái','L',[-1,1,0],[-1,0,0]]];
      const coords=[[125,25],[225,125],[125,225],[25,125]];
      let svg='<svg viewBox="0 -12 250 280" role="img" aria-label="Mặt trên và chỗ mỗi viên cạnh cần đến"><defs><marker id="edgeArrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6Z" fill="currentColor"/></marker></defs><rect x="77" y="77" width="96" height="96" rx="6" fill="#f5cc35"/>';
      dirs.forEach(([name,face,p,n],i)=>{
        const color=sticker(c.start,p,n),center=FACE[face].color;
        const target=dirs.findIndex(d=>FACE[d[1]].color===color);
        const [x,y]=coords[i];
        if(target>=0&&target!==i){const [tx,ty]=coords[target];svg+='<path d="M'+x+' '+y+' Q125 125 '+tx+' '+ty+'" stroke="currentColor" stroke-width="2" fill="none" marker-end="url(#edgeArrow)"/>'}
        svg+='<rect x="'+(x-17)+'" y="'+(y-17)+'" width="34" height="34" rx="4" fill="'+COL[color]+'"/><rect x="'+(x-5)+'" y="'+(y+6)+'" width="10" height="10" rx="2" fill="'+COL[center]+'" stroke="#fff"/><text x="'+x+'" y="'+(face==='F'?y+32:y-22)+'" font-size="11" text-anchor="middle" fill="currentColor">'+face+'</text>';
      });
      const names={F:'trước',R:'phải',B:'sau',L:'trái'};
      const colors={G:'xanh lá',R:'đỏ',B:'xanh dương',O:'cam',Y:'vàng',W:'trắng'};
      const rows=dirs.map(([name,face,p,n])=>{
        const col=sticker(c.start,p,n);
        const target=dirs.find(d=>FACE[d[1]].color===col);
        return '<tr><td>'+face+' · '+names[face]+'</td><td><span class="edge-swatch" style="background:'+COL[col]+'"></span> '+esc(colors[col])+'</td><td><span class="edge-swatch" style="background:'+COL[FACE[face].color]+'"></span> '+esc(colors[FACE[face].color])+'</td><td>'+ (target?.[1]===face?'Đã đúng chỗ': '→ '+esc(target?.[1]||'')+' · '+esc(names[target?.[1]]||''))+'</td></tr>';
      }).join('');
      const isCFOP=current.id==='cfop-pll-edges';
      recognitionVisual.innerHTML='<h2>Nhìn gì và cầm thế nào</h2>'+(isCFOP?'<p>Nếu bốn góc chưa khớp ô tâm ở các mặt bên, xoay tầng trên (U) cho khớp trước.</p>':'')+'<p>'+emphasizeCubeDirections(c.setup,esc)+'</p><p>Hình dưới cho thấy mỗi viên cạnh cần đi đâu. Ô lớn là màu viên cạnh, ô nhỏ là màu ô tâm của mặt đó. Mũi tên chỉ tới mặt có ô tâm cùng màu với viên cạnh.</p><div class="edge-map">'+svg+'</svg></div><table class="edge-decision-table"><thead><tr><th>Mặt</th><th>Màu viên cạnh</th><th>Màu ô tâm</th><th>Cần đi đâu</th></tr></thead><tbody>'+rows+'</tbody></table><p>Màu trong hình chỉ là ví dụ. Mặt trước (F) của bạn không cần là xanh lá, chỉ cần so với ô tâm trên khối của bạn.</p>';
    }else{
      recognitionVisual.innerHTML='<h2>Nhìn gì và cầm thế nào</h2><p>'+emphasizeCubeDirections(c.setup||current.recognition||'',esc)+'</p>'+'<figure><svg viewBox="0 0 340 280" role="img" aria-label="Trạng thái mẫu trước khi xoay">'+cubeMarkup(focusCube(c.start,0),.64,.48)+'</svg><figcaption>So khối của bạn với hình này. Bỏ qua các ô xám.</figcaption></figure>';
    }
  }

  function refreshSharedArticle(){
    if(!reader) return;
    const isOLL=method.id==='cfop'&&['yellow-cross','cfop-oll'].includes(current.id);
    lessonArticle.hidden=isOLL;
    const isFoundation=current.id==='intro';
    $('guide').hidden=isFoundation;
    $('lessonDescription').hidden=isFoundation;
    $('legend').hidden=isFoundation;
    if(isOLL) return;
    renderPLLRecognition();
    renderFoundation();
    renderRecognitionVisual();
    articleHeader.replaceChildren(el('small',null,esc(method.shortName+' · '+(current.stage||'Bài học'))),el('h1',null,esc(current.title)));
    if(current.overview||current.desc)articleHeader.append(el('p',null,esc(current.overview||current.desc)));
    examples.replaceChildren();
    examples.hidden=isFoundation||current.id==='f2l'||!activeCase.moves.length;
    if(!examples.hidden){
      const before=activeCase.start;
      const after=apply(before,activeCase.moves);
      const renderCube=(state,label,n)=>{
        if(method.id==='cfop'&&['cfop-pll-corners','cfop-pll-edges'].includes(current.id))return '<figure>'+pllDiagram(state,current.id==='cfop-pll-corners')+'<figcaption>'+esc(label)+'</figcaption></figure>';
        const colors=activeCase.displayColors;
        const shown=colors?state.map(tile=>({...tile,c:colors[tile.c]||tile.c})):focusCube(state,n);
        return '<figure><svg viewBox="0 0 340 280" role="img" aria-label="'+esc(label)+'">'+cubeMarkup(shown,.64,.48)+'</svg><figcaption>'+esc(label)+'</figcaption></figure>';
      };
      if(method.id==='cfop'&&['cfop-pll-corners','cfop-pll-edges'].includes(current.id)){
        const cornersOnly=current.id==='cfop-pll-corners';
        let state=before;
        const chunks=formulaChunks(activeCase.moves.join(' '));
        const flow=chunks.map((ch,i)=>{
          const prev=state;state=apply(state,ch.moves);
          return '<div class="oll-flow-step"><figure>'+pllDiagram(prev,cornersOnly)+'<figcaption>'+(i===0?'Trước':'Sau cụm '+i)+'</figcaption></figure><div class="oll-transition"><strong>'+esc(ch.label)+'</strong><code>'+esc(ch.moves.join(' '))+'</code><span aria-hidden="true">→</span></div><figure>'+pllDiagram(state,cornersOnly)+'<figcaption>'+(i===chunks.length-1?'Kết quả':'Sau cụm '+(i+1))+'</figcaption></figure></div>';
        }).join('');
        examples.innerHTML='<h2>Ví dụ đang chọn: '+esc(activeCase.label)+'</h2><p>Hình nhìn từ trên xuống, phía dưới hình là mặt trước (F). Nhìn các ô màu ở mặt bên đổi chỗ sau mỗi cụm. Bỏ qua các ô mờ.</p><div class="oll-flow-steps">'+flow+'</div><div class="reader-formula">'+formulaPatternHTML(activeCase.moves.join(' '),esc)+'</div>';
      }else examples.innerHTML='<h2>Ví dụ đang chọn: '+esc(activeCase.label)+'</h2><p>Khối trước và sau khi làm hết các nước bên dưới.</p><div class="example-flow">'+renderCube(before,'Trước',0)+'<span aria-hidden="true">→</span>'+renderCube(after,'Sau',activeCase.moves.length)+'</div><div class="example-formula"><code>'+formulaPatternHTML(activeCase.moves.join(' '),esc)+'</code></div>';
    }
    articleToc.replaceChildren();
    const sections=[...(current.id==='f2l'?$('lessonDescription').querySelectorAll('section'):[]),...(!foundationContent.hidden?foundationContent.children:[]),!pllRecognition.hidden?pllRecognition:null,!recognitionVisual.hidden?recognitionVisual:null,!examples.hidden?examples:null,...($('guide').hidden?[]:$('guide').children)].filter(Boolean);
    sections.forEach((section,i)=>{
      const heading=section.querySelector('h2,h3');
      if(!heading)return;
      const b=el('button',null,esc(heading.textContent));
      b.type='button';
      b.addEventListener('click',()=>scrollToReaderAnchor(section));
      articleToc.append(b);
    });
  }


  // Case selection is a local reader control, using the same case index as practice.
  const readerCases=el('section','reader-case-selector');
  const casePager=el('nav','reader-case-pager');
  casePager.setAttribute('aria-label','Trường hợp trước và sau');
  if(reader){
    const body=reader.querySelector('.guide-body');
    body.prepend(readerCases);
    readerPager.before(casePager);
  }
  function scrollToReaderAnchor(target){
    if(!target)return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({block:'start',behavior:reduced?'instant':'smooth'});
  }
  $('lessonDescription').addEventListener('click',e=>{
    const pick=e.target.closest('[data-f2l-pick]'),go=e.target.closest('[data-f2l-go]');
    if(pick){
      const top=pick.getBoundingClientRect().top,question=pick.dataset.question;
      if(+pick.dataset.f2lPick!==caseIndex)openCase(+pick.dataset.f2lPick);
      refreshReader();
      // Keep the question under the finger while the answer below changes.
      const again=$('lessonDescription').querySelector('[data-question="'+question+'"][aria-pressed=true]');
      if(again){window.scrollBy({top:again.getBoundingClientRect().top-top,behavior:'instant'});again.focus({preventScroll:true})}
    }else if(go)chooseReaderCase(+go.dataset.f2lGo);
    else if(e.target.closest('[data-f2l-practice]'))document.querySelector('.reading-toggle')?.click();
  });
  function jumpToCase(){
    if(!reader.open)return;
    const target=current.id==='f2l'?$('lessonDescription').querySelector('#f2lResult'):ollArticle.hidden?(!pllRecognition.hidden?pllRecognition:!recognitionVisual.hidden?recognitionVisual:!examples.hidden?examples:articleHeader):ollArticle.querySelector('[data-reader-case="'+activeCase.id+'"]');
    scrollToReaderAnchor(target||readerCases);
  }
  function chooseReaderCase(i){
    if(i<0||i>=current.cases.length)return;
    if(i!==caseIndex)openCase(i);
    refreshReader();
    requestAnimationFrame(()=>{const selected=readerCases.querySelector('[aria-pressed=true]');if(selected&&selected.offsetWidth)selected.focus({preventScroll:true});else readerCases.querySelector('select')?.focus({preventScroll:true});jumpToCase()});
  }
  function renderReaderCases(){
    const count=current.cases.length;
    const hasFinder=['cfop-oll','f2l'].includes(current.id);
    readerCases.hidden=casePager.hidden=count<2||hasFinder;
    readerCases.replaceChildren();casePager.replaceChildren();
    if(count<2||hasFinder)return;
    const label=el('label',null,'Trường hợp · '+(caseIndex+1)+'/'+count);
    const picker=el('select');picker.id='readerCasePicker';label.htmlFor=picker.id;
    current.cases.forEach((c,i)=>{const o=el('option');o.value=String(i);o.textContent=c.label;picker.append(o)});
    picker.value=String(caseIndex);picker.onchange=()=>chooseReaderCase(Number(picker.value));
    readerCases.append(label,picker);
    if(count<=8){
      const cards=el('div','reader-case-cards');
      current.cases.forEach((c,i)=>{
        const isOLL=method.id==='cfop'&&['yellow-cross','cfop-oll'].includes(current.id);
        const isPLL=method.id==='cfop'&&['cfop-pll-corners','cfop-pll-edges'].includes(current.id);
        const diagram=isOLL?ollDiagram(c.start,current.id==='yellow-cross'):isPLL?pllDiagram(c.start,current.id==='cfop-pll-corners'):'<svg viewBox="0 0 340 280" aria-hidden="true">'+cubeMarkup(c.start,.64,.48)+'</svg>';
        const b=el('button','reader-case-card',diagram+'<span>'+esc(c.label)+'</span>');
        b.type='button';b.setAttribute('aria-pressed',String(i===caseIndex));b.onclick=()=>chooseReaderCase(i);cards.append(b);
      });
      readerCases.append(cards);
    }
    const prev=el('button',null,'← Trường hợp trước'),next=el('button',null,'Trường hợp sau →');
    prev.type=next.type='button';prev.disabled=caseIndex===0;next.disabled=caseIndex===count-1;
    prev.onclick=()=>chooseReaderCase(caseIndex-1);next.onclick=()=>chooseReaderCase(caseIndex+1);
    casePager.append(prev,next);
    casePager.hidden=true;
  }

  const floatingToc=el('nav','reader-floating-toc');
  floatingToc.setAttribute('aria-label','Mục lục bài học');
  const tocToggle=el('button','reader-toc-toggle');
  tocToggle.type='button';tocToggle.setAttribute('aria-label','Mở mục lục');tocToggle.setAttribute('aria-expanded','false');
  const tocPanel=el('div','reader-toc-panel');tocPanel.hidden=true;
  floatingToc.append(tocToggle,tocPanel);reader.append(floatingToc);
  let tocEntries=[];
  function setTocOpen(open){tocPanel.hidden=!open;tocToggle.setAttribute('aria-expanded',String(open))}
  let tocLeaveTimer;
  floatingToc.addEventListener('pointerenter',e=>{
    if(e.pointerType!=='mouse'&&e.pointerType!=='pen')return;
    clearTimeout(tocLeaveTimer);
    setTocOpen(true);
  });
  floatingToc.addEventListener('pointerleave',e=>{
    if(e.pointerType!=='mouse'&&e.pointerType!=='pen')return;
    clearTimeout(tocLeaveTimer);
    tocLeaveTimer=setTimeout(()=>{if(!floatingToc.matches(':hover')&&!tocPanel.contains(document.activeElement))setTocOpen(false)},160);
  });
  tocToggle.addEventListener('pointerdown',e=>{tocToggle.dataset.pointerType=e.pointerType});
  tocToggle.onclick=e=>{
    clearTimeout(tocLeaveTimer);
    if(e.detail!==0&&['mouse','pen'].includes(tocToggle.dataset.pointerType)){setTocOpen(true);return}
    setTocOpen(tocPanel.hidden);
  };
  document.addEventListener('pointerdown',e=>{if(!floatingToc.contains(e.target))setTocOpen(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!tocPanel.hidden){setTocOpen(false);tocToggle.focus({preventScroll:true})}});
  function updateTocActive(){
    if(!reader.open||!tocEntries.length)return;
    let selected=0;
    tocEntries.forEach((entry,i)=>{if(entry.target.getBoundingClientRect().top<=120)selected=i});
    tocEntries.forEach((entry,i)=>{
      entry.marker.classList.toggle('active',i===selected);
      if(i===selected)entry.button.setAttribute('aria-current','location');else entry.button.removeAttribute('aria-current');
    });
  }
  let tocFrame=0;
  window.addEventListener('scroll',()=>{if(!reader.open||tocFrame)return;tocFrame=requestAnimationFrame(()=>{tocFrame=0;updateTocActive()})},{passive:true});
  function renderFloatingToc(){
    const sections=!ollArticle.hidden?[...ollArticle.querySelectorAll('[data-reader-case]')]:[...(!foundationContent.hidden?foundationContent.children:[]),!pllRecognition.hidden?pllRecognition:null,!recognitionVisual.hidden?recognitionVisual:null,!examples.hidden?examples:null,...($('guide').hidden?[]:$('guide').children)].filter(Boolean);
    tocToggle.replaceChildren();tocPanel.replaceChildren(el('strong',null,'Mục lục'));tocEntries=[];
    sections.forEach(section=>{
      const heading=section.querySelector('h2,h3');
      if(!heading||section.hidden)return;
      const marker=el('span','reader-toc-marker');marker.setAttribute('aria-hidden','true');
      tocToggle.append(marker);
      const button=el('button','reader-toc-entry',esc(heading.textContent));button.type='button';
      button.onclick=()=>{setTocOpen(false);tocToggle.focus({preventScroll:true});scrollToReaderAnchor(section)};
      tocPanel.append(button);tocEntries.push({target:section,marker,button});
    });
    floatingToc.hidden=tocEntries.length<2;
    setTocOpen(false);updateTocActive();
  }
  function refreshReader() {
    if (!readerCrumb || !readerPager || !method) return;
    buildCrumb(readerCrumb, true);
    syncOLLArticle();
    refreshSharedArticle();
    renderReaderCases();
    reader.querySelectorAll('.reader-practice-action').forEach(n=>n.remove());
    const practiceAction=(i)=>{const b=el('button','reader-practice-action','Thực hành trường hợp này →');b.type='button';b.onclick=()=>{if(caseIndex!==i)openCase(i);reader.close();setReadingLayout(false);window.scrollTo({top:0,behavior:'instant'})};return b};
    if(!ollArticle.hidden)ollArticle.querySelectorAll('[data-reader-case]').forEach((section,i)=>section.append(practiceAction(i)));
    else if(current.id==='intro')foundationContent.querySelector('#foundation-movement')?.append(practiceAction(caseIndex));
    else if(!examples.hidden)examples.append(practiceAction(caseIndex));
    const mi = methods.indexOf(method);
    const before = el('button'), after = el('button');
    before.type = after.type = 'button';
    before.disabled = stepIndex <= 0;
    if(current.id==='intro'){before.disabled=true;after.disabled=false;}
    after.disabled = stepIndex >= method.steps.length - 1;
    before.textContent = '← ' + (method.steps[stepIndex - 1]?.short || 'Bài trước');
    after.textContent = (method.steps[stepIndex + 1]?.short || 'Bài tiếp theo') + ' →';
    before.addEventListener('click', () => stepIndex===1?openFoundation('pieces'):navigateLesson(mi, stepIndex - 1, true));
    after.addEventListener('click', () => navigateLesson(mi, stepIndex + 1, true));
    before.setAttribute('aria-label','Bài trước: '+before.textContent);
    after.setAttribute('aria-label','Bài tiếp theo: '+after.textContent);
    readerPager.replaceChildren(before, after);
    renderFloatingToc();

  }
  const sharedBar=el('div','shared-lesson-bar');
  const sharedCrumb=el('nav','rubik-crumb shared-crumb');
  sharedCrumb.setAttribute('aria-label','Điều hướng bài học');
  const readToggle=el('button','reading-toggle');
  readToggle.type='button';
  sharedBar.append(sharedCrumb,readToggle);
  const board=$('practiceBoard');
  board.before(sharedBar);
  const main=board.parentElement;
  main.insertBefore(reader,board.nextSibling);
  reader.removeAttribute('aria-modal');
  function setReadingLayout(reading){
    document.body.classList.toggle('reading-mode',reading);
    board.hidden=reading;
    board.inert=reading;
    readToggle.setAttribute('aria-label',reading?'Quay lại thực hành':'Đọc hướng dẫn');
    readToggle.title=reading?'Quay lại thực hành':'Đọc hướng dẫn';
    readToggle.setAttribute('aria-pressed',String(reading));
    readToggle.innerHTML=reading?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 9 5v8l-9 5-9-5V8z M3 8l9 5 9-5 M12 13v8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z M14 3v5h4 M9 12h6 M9 16h6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    buildCrumb(sharedCrumb,reading);
    if(!reading)setTocOpen(false);
  }
  function openReading(){
    if(playing||anim){stop();draw();updateUI();}
    if(!reader.open)reader.show();
    setReadingLayout(true);
    refreshReader();
    window.scrollTo({top:0,behavior:'instant'});
    if(current.cases.length>1&&caseIndex>0)requestAnimationFrame(jumpToCase);
  }
  readToggle.onclick=()=>{if(reader.open){reader.close();setReadingLayout(false);window.scrollTo({top:0,behavior:'instant'});}else openReading();};
  guide.onclick=openReading;
  reader.addEventListener('close',()=>{if(!reader.open)setReadingLayout(false)});
  setReadingLayout(reader.open);
  function updateHeading() {
    if (!top) return;
    const crumb = top.querySelector('.lesson-crumb');
    top.querySelector('.lesson-view-switch')?.remove();

    sync();
    if (crumb) buildCrumb(crumb, reader.open);
    buildCrumb(sharedCrumb,reader.open);
    refreshReader();
    if (guide) guide.textContent = 'Đọc bài học đầy đủ ↗';
  }
  if (top) new MutationObserver(updateHeading).observe(top, { childList: true });

  updateHeading();


  // Accordion: shared foundation, then each method, without duplicate step lists.
  function addGroup(mi,label,items){
    const details=el('details','curriculum-group');
    const summary=el('summary',null,esc(label));
    const list=el('div','curriculum-items');
    const buttons=items.map(item=>{
      const button=el('button','curriculum-step',esc(item.label));
      button.type='button';
      if(mi===-1)button.dataset.section=item.key;else button.dataset.step=String(item.i);
      button.addEventListener('click',()=>{
        if(menu.open)menu.close();
        if(mi===-1)openFoundation(item.key);
        else navigateLesson(mi,item.i,reader.open);
        revealActiveGroup();
      });
      list.append(button);return button;
    });
    details.append(summary,list);accordion.append(details);navGroups.push({mi,details,buttons});
  }
  addGroup(-1,'Nền tảng',foundationItems.map(([key,label])=>({key,label})));
  methods.forEach((m,mi)=>addGroup(mi,m.shortName||m.name,m.steps.map((step,i)=>({i,label:i+'. '+(step.short||step.title)})).filter(item=>m.steps[item.i].id!=='intro')));
  revealActiveGroup();
  menu.addEventListener('close',sync);
  const menuTrigger=$('menuTrigger');
  function positionMenu(){
    const rect=menuTrigger.getBoundingClientRect();
    menu.style.setProperty('--menu-top',Math.round(rect.bottom+12)+'px');
    menu.style.setProperty('--menu-right',Math.max(12,Math.round(innerWidth-rect.right))+'px');
  }
  menuTrigger.addEventListener('click',e=>{
    e.preventDefault();e.stopImmediatePropagation();
    if(menu.open){menu.close();return;}
    revealActiveGroup();positionMenu();menu.show();
  },true);
  document.addEventListener('pointerdown',e=>{if(menu.open&&!menu.contains(e.target)&&!menuTrigger.contains(e.target))menu.close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.close();menuTrigger.focus()}});
  window.addEventListener('resize',()=>{if(menu.open)positionMenu()});
  window.addEventListener('scroll',()=>{if(menu.open)positionMenu()},{passive:true});

  if(reference)reference.addEventListener('click',()=>{if(menu.open)menu.close()},true);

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

    // Desktop mouse wheels move the case strip horizontally, just like a trackpad swipe.
    cases.addEventListener('wheel',e=>{
      if(e.ctrlKey||cases.scrollWidth<=cases.clientWidth+1)return;
      if(Math.abs(e.deltaX)>=Math.abs(e.deltaY))return;
      const scale=e.deltaMode===1?16:e.deltaMode===2?cases.clientWidth:1;
      const delta=e.deltaY*scale;
      const max=cases.scrollWidth-cases.clientWidth;
      if((delta>0&&cases.scrollLeft>=max-1)||(delta<0&&cases.scrollLeft<=0))return;
      e.preventDefault();
      cases.scrollLeft+=delta;
    },{passive:false});
    // Mouse drag is supported without intercepting clicks or native touch scrolling.
    let dragCase=null, suppressCaseClick=false;
    cases.addEventListener('pointerdown',e=>{
      if(e.pointerType!=='mouse'||e.button!==0||cases.scrollWidth<=cases.clientWidth+1)return;
      suppressCaseClick=false;
      dragCase={id:e.pointerId,x:e.clientX,left:cases.scrollLeft,moved:false};
    });
    window.addEventListener('pointermove',e=>{
      if(!dragCase||e.pointerId!==dragCase.id)return;
      const dx=e.clientX-dragCase.x;
      if(!dragCase.moved&&Math.abs(dx)<5)return;
      dragCase.moved=true;
      cases.classList.add('is-dragging');
      cases.scrollLeft=dragCase.left-dx;
      e.preventDefault();
    },{passive:false});
    function endCaseDrag(e){
      if(!dragCase||e.pointerId!==dragCase.id)return;
      suppressCaseClick=dragCase.moved;
      dragCase=null;
      cases.classList.remove('is-dragging');
      setTimeout(()=>{suppressCaseClick=false},0);
    }
    window.addEventListener('pointerup',endCaseDrag);
    window.addEventListener('pointercancel',endCaseDrag);
    cases.addEventListener('click',e=>{if(suppressCaseClick){e.preventDefault();e.stopImmediatePropagation()}},true);
    cases.addEventListener('focusin',e=>{
      if(!e.target.matches('button'))return;
      const strip=cases.getBoundingClientRect(),tab=e.target.getBoundingClientRect();
      if(tab.left<strip.left)cases.scrollLeft+=tab.left-strip.left;
      else if(tab.right>strip.right)cases.scrollLeft+=tab.right-strip.right;
    });
    // Indicate only the directions that still contain off-screen cases.
    function updateCaseOverflow(){
      const max=Math.max(0,cases.scrollWidth-cases.clientWidth);
      const visible=cases.clientWidth>0;
      cases.classList.toggle('has-scroll-left',visible&&cases.scrollLeft>2);
      cases.classList.toggle('has-scroll-right',visible&&max-cases.scrollLeft>2);
    }
    cases.addEventListener('scroll',updateCaseOverflow,{passive:true});
    if(typeof ResizeObserver!=='undefined')new ResizeObserver(updateCaseOverflow).observe(cases);
    // One horizontally scrollable case strip at all viewport widths.
    function fit(){
      [...cases.children].forEach(t=>t.classList.remove('is-overflow'));
      more.hidden=true;
      list.replaceChildren();
      const active=cases.querySelector('.active');
      if(active){
        const strip=cases.getBoundingClientRect(),tab=active.getBoundingClientRect();
        if(tab.left<strip.left)cases.scrollLeft+=tab.left-strip.left;
        else if(tab.right>strip.right)cases.scrollLeft+=tab.right-strip.right;
      }
      updateCaseOverflow();
    }
    new MutationObserver(()=>requestAnimationFrame(fit)).observe(cases,{childList:true});
    window.addEventListener('resize',()=>requestAnimationFrame(fit));
    requestAnimationFrame(fit);
  }
})();
