function initializeRubikReference({ getContext, openLesson, describeMove, formatFormula, escapeHTML }) {
  const dialog = document.getElementById('referenceDialog');
  const trigger = document.getElementById('openReference');
  const heading = document.getElementById('referenceTitle');
  const body = document.getElementById('referenceBody');
  const tabs = [...dialog.querySelectorAll('[data-reference]')];

  function f2lGroups(step, index) {
    const formula = moves => `<code class="pattern-formula">${formatFormula(moves.join(' '))}</code>`;
    return F2L_REFERENCE_GROUPS.map(group => {
      const examples = group.cases.map(([id, cue, splitAt]) => {
        const caseIndex = step.cases.findIndex(example => example.id === id);
        const example = step.cases[caseIndex];
        return { caseIndex, cue, pair: example.moves.slice(0, splitAt), insert: example.moves.slice(splitAt) };
      });
      return `<section class="reference-f2l-group">
        <h3>${escapeHTML(group.title)}</h3>
        ${group.cue ? `<p class="reference-recognition">${escapeHTML(group.cue)}</p>` : ''}
        ${examples.map(({ caseIndex, cue, pair }) => `<div class="reference-f2l-case">
          <button class="reference-lesson" type="button" data-lesson="${index}" data-example="${caseIndex}">${escapeHTML(cue)}</button>
          ${pair.length ? `<div><strong>Ghép</strong> ${formula(pair)}</div>` : ''}
        </div>`).join('')}
        <div class="reference-f2l-insert"><strong>${examples.length > 1 ? 'Lắp chung' : 'Lắp'}</strong> ${formula(examples[0].insert)}</div>
      </section>`;
    }).join('');
  }

  function show(section) {
    const { steps, stepId } = getContext();
    tabs.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.reference === section)));

    if (section === 'notation') {
      const moves = ['U', 'D', 'R', 'L', 'F', 'B'].flatMap(face => [face, face + "'"]).concat('U2');
      body.innerHTML = `<div class="reference-notes">${moves.map(move => {
        const [direction, , detail] = describeMove(move);
        return `<div class="reference-row"><code>${escapeHTML(move)} ${direction}</code><span>${escapeHTML(detail)}</span></div>`;
      }).join('')}</div><p class="reference-note">Các hướng trái, phải, lên, xuống tính từ mặt trước. Với F và B, nhìn thẳng vào mặt đang xoay. Dấu nháy (') là xoay ngược chiều, số 2 là xoay 180°.</p>`;
    } else {
      body.innerHTML = steps.map((step, index) => {
        if (step.id === 'intro') return '';
        const formulas = [...new Map(step.cases.slice().reverse().map(example => [example.formula, example.label]))].reverse();
        const content = step.id === 'f2l' ? f2lGroups(step, index) : step.id === 'white-cross'
          ? escapeHTML(step.referenceSummary || 'Tạo bông hoa quanh tâm vàng, căn màu rồi xoay mặt bên 180° để hạ xuống.')
          : formulas.map(([formula, label]) => `<div>${formulas.length > 1 ? escapeHTML(label) + ' · ' : ''}<code class="pattern-formula">${formatFormula(formula)}</code></div>`).join('');
        const current = step.id === stepId;
        const stageHeading = step.stage && step.stage !== steps[index - 1]?.stage
          ? `<h3 class="reference-stage">${escapeHTML(step.stage)} · Mặt vàng và hàng trên</h3>` : '';
        return `${stageHeading}<div class="reference-row${current ? ' is-current' : ''}${step.id === 'f2l' ? ' reference-row--f2l' : ''}">
          <div>
            <button class="reference-lesson" type="button" data-lesson="${index}"${current ? ' aria-current="step"' : ''}>${index}. ${escapeHTML(step.short)}</button>
            ${step.recognition ? `<p class="reference-recognition">${escapeHTML(step.recognition)}</p>` : ''}
          </div>
          <div class="reference-formula">${content}</div>
        </div>`;
      }).join('') + '<p class="reference-note">Chọn tên bước để xem cách nhận diện và hướng cầm trước khi áp dụng công thức.</p>';
    }
    dialog.scrollTop = 0;
  }

  function open(section) {
    show(section);
    dialog.showModal();
    heading.focus();
  }

  trigger.addEventListener('click', () => open('formulas'));
  tabs.forEach(button => button.addEventListener('click', () => show(button.dataset.reference)));
  dialog.addEventListener('close', () => {
    if (dialog.contains(document.activeElement)) trigger.focus({ preventScroll: true });
  });
  body.addEventListener('click', event => {
    const lesson = event.target.closest('[data-lesson]');
    if (!lesson) return;
    dialog.close();
    openLesson(Number(lesson.dataset.lesson), lesson.dataset.example);
    document.querySelector('#lessonTop h2').focus({ preventScroll: true });
  });

  return () => open('notation');
}
