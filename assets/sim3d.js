/* Rubik 3x3 practice simulator.
   - Drag a layer to turn it; drag outside the cube to turn the view.
   - Keyboard: U R F D L B M E S x y z, Shift turns the other way.
   - Scramble, undo, reset, move count, timer that stops when solved.
   - Algorithm box: load moves, step through them, or set up the case they solve.
   Colours follow the lessons: yellow on top, white below, green in front, red on the right. */
import * as THREE from './vendor/three.module.min.js';
import { CASE_GROUPS } from './sim-cases.js';

const $ = id => document.getElementById(id);
const stageEl = $('simStage');
const canvasHost = $('simCanvas');

/* ---------- Notation ---------- */
// letter: [axis, layers, sign of an unprimed quarter turn about the +axis]
const BASE = {
  R: ['x', [1], -1], L: ['x', [-1], 1], M: ['x', [0], 1],
  U: ['y', [1], -1], D: ['y', [-1], 1], E: ['y', [0], 1],
  F: ['z', [1], -1], B: ['z', [-1], 1], S: ['z', [0], -1],
  x: ['x', [-1, 0, 1], -1], y: ['y', [-1, 0, 1], -1], z: ['z', [-1, 0, 1], -1],
  r: ['x', [0, 1], -1], l: ['x', [-1, 0], 1],
  u: ['y', [0, 1], -1], d: ['y', [-1, 0], 1],
  f: ['z', [0, 1], -1], b: ['z', [-1, 0], 1]
};

function parseAlg(text) {
  const clean = String(text || '')
    .replace(/[’′ʼ`´‘]/g, "'")
    .replace(/[()[\]{},]/g, ' ');
  const out = [];
  const re = /([URFDLBMESxyzurfdlb])(w)?(\d)?('?)(\d)?('?)/g;
  let m;
  while ((m = re.exec(clean))) {
    let letter = m[1];
    if (m[2] && 'URFDLB'.includes(letter)) letter = letter.toLowerCase();
    const count = Number(m[3] || m[5] || 1) % 4;
    if (!count) continue;
    const prime = Boolean(m[4] || m[6]);
    out.push(makeMove(letter, count, prime));
  }
  return out;
}
function makeMove(letter, count, prime) {
  const quarters = count === 2 ? 2 : (count === 3 ? (prime ? 1 : -1) : (prime ? -1 : 1));
  // quarters: +1 = normal, -1 = prime, 2 = half turn
  const text = letter + (quarters === 2 ? '2' : quarters === -1 ? "'" : '');
  return { letter, quarters, text };
}
const inverse = mv => makeMove(mv.letter, mv.quarters === 2 ? 2 : 1, mv.quarters === 1);
const pretty = t => t.replace(/'/g, '′');

/* ---------- Scene ---------- */
const COLORS = {
  U: 0xf2c831, D: 0xf4f4f1, F: 0x2fa65f, B: 0x3b78c8, R: 0xd9433b, L: 0xee8a37
};
const FACES = [
  { key: 'R', n: new THREE.Vector3(1, 0, 0) }, { key: 'L', n: new THREE.Vector3(-1, 0, 0) },
  { key: 'U', n: new THREE.Vector3(0, 1, 0) }, { key: 'D', n: new THREE.Vector3(0, -1, 0) },
  { key: 'F', n: new THREE.Vector3(0, 0, 1) }, { key: 'B', n: new THREE.Vector3(0, 0, -1) }
];

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
} catch (e) {
  canvasHost.innerHTML = '<p class="sim-fallback">Trình duyệt này chưa bật WebGL nên không hiện được khối 3D.</p>';
  throw e;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
canvasHost.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
scene.add(new THREE.HemisphereLight(0xffffff, 0xd8d2c0, 2.2));
const key = new THREE.DirectionalLight(0xffffff, 1.4);
key.position.set(4, 8, 6);
scene.add(key);

const bodyMat = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.55, metalness: 0 });
const stickerMats = {};
Object.keys(COLORS).forEach(k => { stickerMats[k] = new THREE.MeshStandardMaterial({ color: COLORS[k], roughness: 0.45 }); });

function roundedSquare(size, radius) {
  const s = size / 2, r = radius;
  const shape = new THREE.Shape();
  shape.moveTo(-s + r, -s);
  shape.lineTo(s - r, -s); shape.quadraticCurveTo(s, -s, s, -s + r);
  shape.lineTo(s, s - r); shape.quadraticCurveTo(s, s, s - r, s);
  shape.lineTo(-s + r, s); shape.quadraticCurveTo(-s, s, -s, s - r);
  shape.lineTo(-s, -s + r); shape.quadraticCurveTo(-s, -s, -s + r, -s);
  return new THREE.ShapeGeometry(shape, 6);
}
const bodyGeo = new THREE.BoxGeometry(0.97, 0.97, 0.97);
const stickerGeo = roundedSquare(0.82, 0.12);

let cubies = [];
function buildCube(start = null) {
  const lookup=start&&new Map(start.map(k=>[k.p.join(',')+'|'+k.n.join(','),k.c]));
  const colorFace={Y:'U',W:'D',G:'F',B:'B',R:'R',O:'L'};
  cubies.forEach(c => scene.remove(c));
  cubies = [];
  for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) {
    if (!x && !y && !z) continue;
    const g = new THREE.Group();
    g.add(new THREE.Mesh(bodyGeo, bodyMat));
    FACES.forEach(f => {
      if (f.n.x && f.n.x !== x) return;
      if (f.n.y && f.n.y !== y) return;
      if (f.n.z && f.n.z !== z) return;
      const color=lookup?colorFace[lookup.get([x,y,z].join(',')+'|'+[f.n.x,f.n.y,f.n.z].join(','))]:f.key;
      const s = new THREE.Mesh(stickerGeo, stickerMats[color]);
      s.position.copy(f.n).multiplyScalar(0.487);
      s.lookAt(f.n.clone().multiplyScalar(2));
      s.userData = { color, normal: f.n.clone() };
      g.add(s);
    });
    g.position.set(x, y, z);
    scene.add(g);
    cubies.push(g);
  }
}

/* Face letters stay on the face position (they name places, not pieces) */
function letterSprite(text) {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(17,17,17,.78)';
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(8, 8, 48, 48, 12); else ctx.rect(8, 8, 48, 48);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = '600 32px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 32, 35);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false }));
  sp.renderOrder = 10;
  sp.scale.set(0.3, 0.3, 0.3);
  return sp;
}
const labels = FACES.map(f => {
  const sp = letterSprite(f.key);
  sp.position.copy(f.n).multiplyScalar(1.53);
  scene.add(sp);
  return sp;
});

/* ---------- Camera (orbit) ---------- */
const DEFAULT_VIEW = { theta: Math.PI / 4.6, phi: 1.02 };
const view = { ...DEFAULT_VIEW };
let camDistance = 9.2;
function placeCamera() {
  const r = camDistance;
  camera.position.set(
    r * Math.sin(view.phi) * Math.sin(view.theta),
    r * Math.cos(view.phi),
    r * Math.sin(view.phi) * Math.cos(view.theta)
  );
  camera.lookAt(0, 0, 0);
  /* Face letters: show only on faces turned towards you */
  labels.forEach((sp, i) => {
    const n = FACES[i].n;
    sp.visible = n.dot(camera.position.clone().sub(sp.position).normalize()) > 0.2;
  });
  dirty = true;
}
function resize() {
  const w = canvasHost.clientWidth, h = canvasHost.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = 30;
  camera.updateProjectionMatrix();
  /* Distance so the whole cube (radius about 2.6) fits with room around it */
  const v = THREE.MathUtils.degToRad(camera.fov);
  const hz = 2 * Math.atan(Math.tan(v / 2) * camera.aspect);
  camDistance = 3.35 / Math.sin(Math.min(v, hz) / 2);
  placeCamera();
}
new ResizeObserver(resize).observe(canvasHost);

/* ---------- Turning ---------- */
const pivot = new THREE.Object3D();
scene.add(pivot);
const queue = [];
let anim = null;
let dirty = true;

function snap(c) {
  c.position.set(Math.round(c.position.x), Math.round(c.position.y), Math.round(c.position.z));
  c.updateMatrix();
  const e = c.matrix.elements;
  const m = new THREE.Matrix4().set(
    Math.round(e[0]), Math.round(e[4]), Math.round(e[8]), 0,
    Math.round(e[1]), Math.round(e[5]), Math.round(e[9]), 0,
    Math.round(e[2]), Math.round(e[6]), Math.round(e[10]), 0,
    0, 0, 0, 1
  );
  c.quaternion.setFromRotationMatrix(m);
}
function layerOf(mv) {
  const [axis, layers, sign] = BASE[mv.letter];
  const group = cubies.filter(c => layers.includes(Math.round(c.position[axis])));
  return { axis, group, angle: sign * mv.quarters * Math.PI / 2 };
}
function beginTurn(mv) {
  const t = layerOf(mv);
  pivot.rotation.set(0, 0, 0);
  pivot.updateMatrixWorld();
  t.group.forEach(c => pivot.attach(c));
  return t;
}
function endTurn(t) {
  pivot.rotation.set(0, 0, 0);
  pivot.rotation[t.axis] = t.angle;
  pivot.updateMatrixWorld();
  t.group.forEach(c => { scene.attach(c); snap(c); });
  pivot.rotation.set(0, 0, 0);
  dirty = true;
}
function applyInstant(moves) {
  moves.forEach(mv => endTurn(beginTurn(mv)));
}
function enqueue(mv, opts = {}) {
  queue.push({ mv, ...opts });
}
function step(now) {
  if (!anim && queue.length) {
    const item = queue.shift();
    const quarter = item.fast ? 70 : (queue.length > 3 ? 110 : 190);
    const turn = beginTurn(item.mv);
    anim = { item, turn, start: now, dur: quarter * (Math.abs(item.mv.quarters) === 2 ? 1.45 : 1) };
  }
  if (anim) {
    const p = Math.min(1, (now - anim.start) / anim.dur);
    const eased = 1 - Math.pow(1 - p, 3);
    pivot.rotation.set(0, 0, 0);
    pivot.rotation[anim.turn.axis] = anim.turn.angle * eased;
    dirty = true;
    if (p >= 1) {
      endTurn(anim.turn);
      const done = anim.item;
      anim = null;
      afterMove(done);
    }
  }
  if (dirty) { renderer.render(scene, camera); dirty = false; }
  requestAnimationFrame(step);
}

/* ---------- Solved check ---------- */
function isSolved() {
  const seen = {};
  const n = new THREE.Vector3();
  for (const c of cubies) {
    for (const s of c.children) {
      if (!s.userData.color) continue;
      n.copy(s.userData.normal).applyQuaternion(c.quaternion).round();
      const k = `${n.x},${n.y},${n.z}`;
      if (seen[k] && seen[k] !== s.userData.color) return false;
      seen[k] = s.userData.color;
    }
  }
  return true;
}

function lessonStickerState(){
 const colors={U:'Y',D:'W',F:'G',B:'B',R:'R',L:'O'};
 return cubies.flatMap(c=>c.children.filter(s=>s.userData.color).map(s=>{const n=s.userData.normal.clone().applyQuaternion(c.quaternion).round();return {p:[Math.round(c.position.x),Math.round(c.position.y),Math.round(c.position.z)],n:[n.x,n.y,n.z],c:colors[s.userData.color]};}));
}
/* ---------- Session state ---------- */
const state = {
  history: [],      // every move on the cube since the last reset, for undo and sharing
  userMoves: 0,
  timer: 'idle',    // idle | ready | running | done
  startedAt: 0,
  finishedMs: 0,
  scramble: [],
  alg: [], algIndex: 0
};

function afterMove(item) {
  if (item.record !== false) state.history.push(item.mv);
  if (item.undo) state.history.pop();
  if (item.user) {
    state.userMoves += 1;
    if (state.timer === 'ready') { state.timer = 'running'; state.startedAt = performance.now(); }
  }
  if (item.algTo != null) state.algIndex = item.algTo;
  const caseDone=session&&!queue.length&&['ready','running'].includes(state.timer)&&globalThis.RubikLessonData.lessonGoalReached(session.c,lessonStickerState());
  if(caseDone||(!session&&state.timer==='running'&&!queue.length&&isSolved())) {
    state.finishedMs=state.timer==='running'?performance.now()-state.startedAt:0;
    state.timer = 'done';
    toast(session
      ? `Đạt mục tiêu: ${session.c.result} Bấm "Tình huống khác" để tập tiếp.`
      : `Giải xong trong ${formatTime(state.finishedMs)} với ${state.userMoves} nước`);
  }
  render();
}

function formatTime(ms) {
  const s = ms / 1000;
  const m = Math.floor(s / 60);
  return m ? `${m}:${(s - m * 60).toFixed(1).padStart(4, '0')}` : `${s.toFixed(1)}s`;
}

/* ---------- UI ---------- */
const ui = {
  count: $('simCount'), time: $('simTime'), history: $('simHistory'),
  scramble: $('simScramble'), undo: $('simUndo'), reset: $('simReset'), share: $('simShare'),
  algInput: $('simAlg'), algApply: $('simAlgApply'), algSetup: $('simAlgSetup'), algError: $('simAlgError'),
  player: $('simPlayer'), algStart: $('simAlgStart'), algPrev: $('simAlgPrev'), algNext: $('simAlgNext'),
  algPlay: $('simAlgPlay'), algPos: $('simAlgPos'), algMoves: $('simAlgMoves'),
  view: $('simView'), toast: $('simToast'), scrambleText: $('simScrambleText')
};

function render() {
  ui.count.textContent = String(state.userMoves);
  if (state.timer === 'done') ui.time.textContent = formatTime(state.finishedMs);
  else if (state.timer !== 'running') ui.time.textContent = state.timer === 'ready' ? '0.0s' : '—';
  const tail = state.history.slice(state.base || 0).slice(-60).map(m => pretty(m.text)).join(' ');
  ui.history.textContent = tail || 'Các nước bạn xoay sẽ hiện ở đây.';
  ui.history.classList.toggle('is-empty', !tail);
  ui.undo.disabled = state.history.length <= (state.base || 0);
  ui.scrambleText.textContent = state.scramble.length ? state.scramble.map(m => pretty(m.text)).join(' ') : '';
  ui.scrambleText.parentElement.hidden = !state.scramble.length;

  const has = state.alg.length > 0;
  ui.player.hidden = !has;
  if (has) {
    ui.algPos.textContent = `${state.algIndex}/${state.alg.length}`;
    ui.algMoves.innerHTML = state.alg.map((m, i) => `<span class="${i < state.algIndex ? 'is-done' : ''}${i === state.algIndex ? ' is-next' : ''}">${pretty(m.text)}</span>`).join('');
    ui.algPrev.disabled = state.algIndex <= 0;
    ui.algStart.disabled = state.algIndex <= 0;
    ui.algNext.disabled = state.algIndex >= state.alg.length;
    ui.algPlay.disabled = state.algIndex >= state.alg.length;
  }
}
setInterval(() => {
  if (state.timer === 'running') ui.time.textContent = formatTime(performance.now() - state.startedAt);
}, 100);

let toastTimer;
function toast(text) {
  ui.toast.textContent = text;
  ui.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { ui.toast.hidden = true; }, 3200);
}

function clearQueue() { queue.length = 0; }
function resetCube({ keepAlg = false, start = null } = {}) {
  clearQueue();
  if (anim) { endTurn(anim.turn); anim = null; }
  buildCube(start);
  state.history = [];
  state.userMoves = 0;
  state.timer = 'idle';
  state.scramble = [];
  if (!keepAlg) { state.alg = []; state.algIndex = 0; }
  state.base = 0;
  dirty = true;
  render();
}

function randomScramble(n = 20) {
  const letters = 'URFDLB';
  const axisOf = { U: 'y', D: 'y', R: 'x', L: 'x', F: 'z', B: 'z' };
  const out = [];
  let lastAxis = '', lastLetter = '';
  while (out.length < n) {
    const L = letters[Math.floor(Math.random() * 6)];
    if (L === lastLetter) continue;
    if (axisOf[L] === lastAxis && out.length > 1 && axisOf[out[out.length - 2].letter] === lastAxis) continue;
    const kind = Math.floor(Math.random() * 3);
    out.push(makeMove(L, kind === 2 ? 2 : 1, kind === 1));
    lastAxis = axisOf[L];
    lastLetter = L;
  }
  return out;
}

ui.scramble.addEventListener('click', () => {
  endSession();
  resetCube();
  const s = randomScramble();
  state.scramble = s;
  s.forEach(mv => enqueue(mv, { fast: true }));
  state.timer = 'ready';
  render();
});
ui.undo.addEventListener('click', undo);
function undo() {
  if (state.history.length <= (state.base || 0) || anim || queue.length) return;
  const last = state.history[state.history.length - 1];
  enqueue(inverse(last), { record: false, undo: true });
  if (state.userMoves > 0) state.userMoves -= 1;
}
ui.reset.addEventListener('click', () => { endSession(); resetCube(); });
ui.share.addEventListener('click', async () => {
  const url = new URL(location.href);
  url.search = '';
  if(session)url.searchParams.set('case',session.c.id);
  if (state.history.length) url.searchParams.set('state', state.history.map(m => m.text).join(' '));
  if (state.alg.length) url.searchParams.set('alg', state.alg.map(m => m.text).join(' '));
  try {
    await navigator.clipboard.writeText(url.toString());
    toast('Đã chép liên kết. Ai mở cũng thấy đúng khối này.');
  } catch (e) {
    prompt('Chép liên kết này:', url.toString());
  }
});
ui.view.addEventListener('click', () => { Object.assign(view, DEFAULT_VIEW); placeCamera(); });

/* Algorithm box */
function loadAlg(setup) {
  const moves = parseAlg(ui.algInput.value);
  ui.algError.hidden = true;
  if (!moves.length) {
    ui.algError.textContent = 'Nhập công thức trước, ví dụ R U R′ U′.';
    ui.algError.hidden = false;
    return;
  }
  if (setup) {
    endSession();
    resetCube({ keepAlg: true });
    applyInstant(moves.slice().reverse().map(inverse));
    state.history = moves.slice().reverse().map(inverse);
    state.base = state.history.length;
  } else {
    clearQueue();
  }
  state.alg = moves;
  state.algIndex = 0;
  ui.algInput.value = moves.map(m => pretty(m.text)).join(' ');
  render();
}
ui.algApply.addEventListener('click', () => loadAlg(false));
ui.algSetup.addEventListener('click', () => { endSession(); loadAlg(true); });
ui.algInput.addEventListener('keydown', e => { if (e.key === 'Enter') loadAlg(false); });
ui.algInput.addEventListener('input', () => { ui.algError.hidden = true; });

function algBusy() { return anim || queue.length; }
ui.algNext.addEventListener('click', () => {
  if (algBusy() || state.algIndex >= state.alg.length) return;
  enqueue(state.alg[state.algIndex], { algTo: state.algIndex + 1 });
});
ui.algPrev.addEventListener('click', () => {
  if (algBusy() || state.algIndex <= 0) return;
  enqueue(inverse(state.alg[state.algIndex - 1]), { algTo: state.algIndex - 1, record: false, undo: true });
});
ui.algStart.addEventListener('click', () => {
  if (algBusy()) return;
  for (let i = state.algIndex; i > 0; i--) enqueue(inverse(state.alg[i - 1]), { algTo: i - 1, record: false, undo: true, fast: true });
});
ui.algPlay.addEventListener('click', () => {
  if (algBusy()) return;
  for (let i = state.algIndex; i < state.alg.length; i++) enqueue(state.alg[i], { algTo: i + 1 });
});

/* ---------- Practice by case ----------
   Load the exact lesson state. Random selection hides the case name without changing the documented orientation.
   Hints come in three steps: the case name, how to think about it, then the formula. */
const CASES = {};
CASE_GROUPS.forEach(g => g.cases.forEach(c => { CASES[c.id] = { ...c, group: g }; }));
const caseUi = {
  select: $('simCase'), card: $('simCaseCard'), group: $('simCaseGroup'), name: $('simCaseName'),
  setup: $('simCaseSetup'), steps: $('simCaseSteps'), hint: $('simHint'), hintLabel: $('simHintLabel'),
  redo: $('simCaseRedo'), next: $('simCaseNext')
};
CASE_GROUPS.forEach(g => {
  const og = document.createElement('optgroup');
  og.label = g.title;
  const r = document.createElement('option');
  r.value = 'random:' + g.id;
  r.textContent = 'Ngẫu nhiên trong nhóm này';
  og.append(r);
  g.cases.forEach(c => {
    const o = document.createElement('option');
    o.value = 'case:' + c.id;
    o.textContent = c.label;
    og.append(o);
  });
  caseUi.select.append(og);
});

let session = null; // { c, random, hint }
function setupSession(){
 const {c}=session;
 resetCube({start:c.start});
 state.timer='ready';
 if(session.hint>=3){state.alg=parseAlg(c.moves);state.algIndex=0;}
 dirty=true;renderCase();render();
}
function startCase(c, random) {
  session = { c, random, hint: random ? 0 : 3 };
  caseUi.select.value = (random ? 'random:' + c.group.id : 'case:' + c.id);
  setupSession();
}
function endSession() {
  session = null;
  caseUi.select.value = '';
  renderCase();
}
function renderCase() {
  caseUi.card.hidden = !session;
  if (!session) return;
  const { c, hint } = session;
  caseUi.group.textContent = c.group.title;
  caseUi.name.textContent = hint >= 1 ? c.label : 'Tình huống chưa lộ tên';
  caseUi.setup.textContent = hint >= 1
    ? c.setup
    : 'Tự nhìn khối và thử giải. Bí thì bấm Gợi ý: lần 1 cho biết tên tình huống, lần 2 cho cách nghĩ, lần 3 cho công thức.';
  caseUi.steps.hidden = hint < 2 || !c.steps.length;
  caseUi.steps.innerHTML = [...c.steps,'Kiểm tra: '+c.result,...(c.tip?[c.tip]:[])].map(t => `<li>${t.replace(/[&<>]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[m]))}</li>`).join('');
  caseUi.hint.hidden = hint >= 3;
  caseUi.hintLabel.textContent = hint === 0 ? 'Gợi ý' : hint === 1 ? 'Gợi ý cách nghĩ' : 'Xem công thức';
}
caseUi.select.addEventListener('change', () => {
  const v = caseUi.select.value;
  if (!v) { endSession(); return; }
  const [kind, id] = v.split(':');
  if (kind === 'random') {
    const g = CASE_GROUPS.find(x => x.id === id);
    startCase({ ...g.cases[Math.floor(Math.random() * g.cases.length)], group: g }, true);
  } else {
    startCase(CASES[id], false);
  }
});
caseUi.hint.addEventListener('click', () => {
  if (!session) return;
  session.hint += 1;
  if (session.hint >= 3) {
    setupSession();
    toast('Khối đã về đầu tình huống. Đi từng nước theo công thức bên dưới.');
  } else {
    renderCase();
  }
});
caseUi.redo.addEventListener('click', () => { if (session) setupSession(); });
caseUi.next.addEventListener('click', () => {
  if (!session) return;
  const g = session.c.group;
  if (session.random) {
    let pick;
    do { pick = g.cases[Math.floor(Math.random() * g.cases.length)]; } while (g.cases.length > 1 && pick.id === session.c.id);
    startCase({ ...pick, group: g }, true);
  } else {
    const i = g.cases.findIndex(x => x.id === session.c.id);
    startCase(CASES[g.cases[(i + 1) % g.cases.length].id], false);
  }
});

/* ---------- Keyboard ---------- */
document.addEventListener('keydown', e => {
  if (e.target.closest('input, textarea, select')) return;
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); return; }
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  const upper = k.toUpperCase();
  let letter = null;
  if ('URFDLBMES'.includes(upper) && upper.length === 1) letter = upper;
  if ('xyz'.includes(k.toLowerCase()) && k.length === 1 && !'URFDLBMES'.includes(upper)) letter = k.toLowerCase();
  if (!letter) return;
  e.preventDefault();
  enqueue(makeMove(letter, 1, e.shiftKey), { user: true });
});

/* ---------- Pointer: turn a layer or the view ---------- */
const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
let drag = null;

function toScreen(v) {
  const p = v.clone().project(camera);
  const r = renderer.domElement.getBoundingClientRect();
  return new THREE.Vector2((p.x + 1) / 2 * r.width, (1 - p.y) / 2 * r.height);
}
function axisName(v) {
  const a = [Math.abs(v.x), Math.abs(v.y), Math.abs(v.z)];
  return a[0] >= a[1] && a[0] >= a[2] ? 'x' : (a[1] >= a[2] ? 'y' : 'z');
}
function unitAxis(name) { return new THREE.Vector3(name === 'x' ? 1 : 0, name === 'y' ? 1 : 0, name === 'z' ? 1 : 0); }

function letterFor(axis, layer, sign) {
  for (const [letter, [a, layers, base]] of Object.entries(BASE)) {
    if (a === axis && layers.length === 1 && layers[0] === layer) {
      return makeMove(letter, 1, base !== sign);
    }
  }
  return null;
}

const canvas = renderer.domElement;
canvas.addEventListener('pointerdown', e => {
  canvas.setPointerCapture(e.pointerId);
  const r = canvas.getBoundingClientRect();
  ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  const hits = raycaster.intersectObjects(cubies, true);
  const start = new THREE.Vector2(e.clientX - r.left, e.clientY - r.top);
  if (hits.length) {
    const hit = hits[0];
    const nWorld = hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
    const nName = axisName(nWorld);
    const normal = unitAxis(nName).multiplyScalar(Math.sign(nWorld[nName]));
    let cubie = hit.object;
    while (cubie.parent && cubie.parent !== scene && cubie.parent !== pivot) cubie = cubie.parent;
    drag = { mode: 'turn', start, point: hit.point.clone(), normal, cubie, done: false };
  } else {
    drag = { mode: 'orbit', last: start.clone() };
  }
});
canvas.addEventListener('pointermove', e => {
  if (!drag) return;
  const r = canvas.getBoundingClientRect();
  const pos = new THREE.Vector2(e.clientX - r.left, e.clientY - r.top);
  if (drag.mode === 'orbit') {
    const d = pos.clone().sub(drag.last);
    drag.last = pos;
    view.theta -= d.x * 0.008;
    view.phi = Math.min(Math.PI - 0.25, Math.max(0.25, view.phi - d.y * 0.008));
    placeCamera();
    return;
  }
  if (drag.done) return;
  const move = pos.clone().sub(drag.start);
  if (move.length() < 12) return;
  drag.done = true;
  const dir = move.clone().normalize();
  const p0 = toScreen(drag.point);
  const nName = axisName(drag.normal);
  let best = null;
  ['x', 'y', 'z'].filter(a => a !== nName).forEach(a => {
    const t = unitAxis(a);
    const s = toScreen(drag.point.clone().add(t.clone().multiplyScalar(0.5))).sub(p0);
    if (s.length() < 1e-3) return;
    const score = Math.abs(s.normalize().dot(dir));
    if (!best || score > best.score) best = { t, score };
  });
  if (!best) return;
  const axisVec = new THREE.Vector3().crossVectors(drag.normal, best.t);
  const rot = axisName(axisVec);
  const A = unitAxis(rot);
  const vel = new THREE.Vector3().crossVectors(A, drag.point);
  const sv = toScreen(drag.point.clone().add(vel.multiplyScalar(0.3))).sub(p0);
  const sign = sv.dot(dir) >= 0 ? 1 : -1;
  const layer = Math.round(drag.cubie.position[rot]);
  const mv = letterFor(rot, layer, sign);
  if (mv) enqueue(mv, { user: true });
});
function endDrag() { drag = null; }
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', endDrag);
canvas.addEventListener('dblclick', () => { Object.assign(view, DEFAULT_VIEW); placeCamera(); });

/* ---------- Start ---------- */
buildCube();
placeCamera();
resize();
render();
requestAnimationFrame(step);

/* Links from lessons: ?alg=...&setup=1 sets up the case the formula solves; ?state=... rebuilds a shared cube */
const params = new URLSearchParams(location.search);
if(params.get('case')&&CASES[params.get('case')]){
 startCase(CASES[params.get('case')],params.get('random')==='1');
 if(params.get('state')){const moves=parseAlg(params.get('state'));applyInstant(moves);state.history=moves;if(state.alg.length&&moves.every((m,i)=>state.alg[i]?.text===m.text))state.algIndex=moves.length;else{state.alg=[];state.algIndex=0;}}
}else{
 if(params.get('state')){const moves=parseAlg(params.get('state'));applyInstant(moves);state.history=moves;}
 if(params.get('alg')){
  ui.algInput.value = params.get('alg');
  loadAlg(params.get('setup') === '1');
  if (params.get('from') && $('simFrom')) {
    $('simFrom').textContent = 'Công thức từ bài: ' + params.get('from');
    $('simFrom').hidden = false;
  }
}}
render();
window.__sim = { parseAlg, isSolved, state, enqueue, makeMove };
