function initializeRubikReference({ getContext, openLesson, describeMove, formatFormula, escapeHTML }) {
  const dialog = document.getElementById('referenceDialog');
  const trigger = document.getElementById('openReference');
  const heading = document.getElementById('referenceTitle');
  const body = document.getElementById('referenceBody');
  const tabs = [...dialog.querySelectorAll('[data-reference]')];

  function f2lGroups(step, index) {
    const formula = moves => `<code class="pattern-formula">${formatFormula(moves.join(' '))}</code>`;
    return Object.entries(F2L_PATTERNS).map(([pattern, info]) => {
      const examples = step.cases.filter(example => example.pattern === pattern);
      return `<section class="reference-f2l-group">
        <h3>${escapeHTML(info.title)}</h3>
        <p class="reference-recognition">${escapeHTML(info.rule)}</p>
        ${examples.map(example => `<div class="reference-f2l-case">
          <button class="reference-lesson" type="button" data-lesson="${index}" data-example="${step.cases.indexOf(example)}">${escapeHTML(example.label)}</button>
          ${example.leadLength ? `<div><strong>Đưa về cơ bản ${example.basic}</strong> ${formula(example.moves.slice(0, example.leadLength))}</div>` : ''}
          <div><strong>Lắp</strong> ${formula(example.moves.slice(example.leadLength))}</div>
        </div>`).join('')}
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
      }).join('')}</div><p class="reference-note">Mặt trước (F) là mặt quay về phía bạn. Trái, phải, lên, xuống đều tính từ chỗ bạn nhìn. Riêng F và B: tưởng tượng nhìn thẳng vào mặt đó rồi xoay theo chiều kim đồng hồ. Dấu nháy (') là xoay ngược lại, số 2 là xoay nửa vòng.</p>`;
    } else {
      body.innerHTML = steps.map((step, index) => {
        if (step.id === 'intro') return '';
        const formulas = [...new Map(step.cases.slice().reverse().map(example => [example.formula, example.label]))].reverse();
        const content = step.id === 'f2l' ? f2lGroups(step, index) : step.id === 'white-cross'
          ? escapeHTML(step.referenceSummary || 'Tạo bông hoa trắng quanh ô tâm vàng. Khớp màu từng cánh hoa với ô tâm bên dưới, rồi xoay nửa vòng mặt đó để đưa xuống.')
          : formulas.map(([formula, label]) => `<div>${formulas.length > 1 ? escapeHTML(label) + ' · ' : ''}<code class="pattern-formula">${formatFormula(formula)}</code></div>`).join('');
        const current = step.id === stepId;
        const stageHeading = step.stage && step.stage !== steps[index - 1]?.stage
          ? `<h3 class="reference-stage">${escapeHTML(step.stage)}</h3>` : '';
        return `${stageHeading}<div class="reference-row${current ? ' is-current' : ''}${step.id === 'f2l' ? ' reference-row--f2l' : ''}">
          <div>
            <button class="reference-lesson" type="button" data-lesson="${index}"${current ? ' aria-current="step"' : ''}>${index}. ${escapeHTML(step.short)}</button>
            ${step.recognition ? `<p class="reference-recognition">${escapeHTML(step.recognition)}</p>` : ''}
          </div>
          <div class="reference-formula">${content}</div>
        </div>`;
      }).join('') + '<p class="reference-note">Công thức chỉ đúng khi cầm đúng cách. Bấm tên bước để xem cách nhận ra tình huống và cách cầm.</p>';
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
