/* The named clusters inside a formula: one name and one colour each, the same in every lesson, on the formula page and in guide.html.
   Colours are the .k-… rules in assets/site.css. Sexy Move, Inverse Sexy, Sune, Anti-Sune, Sledgehammer and U-perm are names cubers use;
   Modified Sexy, Middle chunk and Closing chunk are Zu's own names for remembering; the Vietnamese labels say what the cluster does. */
/* A cluster of six turns or more is read in parts of three or four (last column: how many turns, and a hint above the keys).
   The parts keep the colour of the cluster in two shades, so it is still one thing with one name. */
const KNOWN_MOVEMENTS = [
  ['Anti-Sune', "R U2 R' U' R U' R'", 'anti', [[4], [3]]],
  ['Sune', "R U R' U R U2 R'", 'sune', [[4], [3]]],
  ['U-perm', "R U' R U R U R U' R' U' R2", 'uperm', [[4, 'U-perm: rú ru'], [4, 'ru rú'], [3, 'r′ ú r2']]],
  ['Inverse Sexy', "U R U' R'", 'inverse'],
  ['Sexy Move', "R U R' U'", 'sexy'],
  ['Sledgehammer', "R' F R F'", 'sledge'],
  ['Cụm xoay góc', "R' D' R D", 'twist']
].map(([label, formula, tone, parts]) => ({ label, moves: formula.split(' '), tone, parts }));

// Formulas whose clusters are not simply the known ones, one after the other.
const FORMULA_PATTERNS = Object.fromEntries([
  [["U R U' R'", 'Mở chỗ trống', 'inverse'], ["U' F' U F", 'Lắp cạnh', 'in']],
  [["U' L' U L", 'Mở chỗ trống', 'inverse'], ["U F U' F'", 'Lắp cạnh', 'in']],
  [["U R U' L'", 'Nửa đầu', 'half'], ["U R' U' L", 'Nửa sau', 'half2']],
  [["R U R' U'", 'Sexy Move', 'sexy'], ["R' F R2 U' R' U'", 'Middle chunk', 'middle', false, [[3], [3]]], ["R U R' F'", 'Closing chunk', 'closing']],
  [['F', '', ''], ["R U' R' U'", 'Modified Sexy', 'modified'], ["R U R' F'", 'Closing chunk', 'closing'], ["R U R' U'", 'Sexy Move', 'sexy'], ["R' F R F'", 'Sledgehammer', 'sledge']],
  // three rounds of F, Sexy Move, F′: true starts a new row, so each round reads on its own
  [['F', '', ''], ["R U R' U'", 'Sexy Move', 'sexy'], ["F' U2", '', ''], ['F', '', '', true], ["R U R' U'", 'Sexy Move', 'sexy'], ["F'", '', ''], ['F', '', '', true], ["R U R' U'", 'Sexy Move', 'sexy'], ["F'", '', '']]
].map(list => [list.map(c => c[0]).join(' '), list.map(([moves, label, tone, row, parts]) => ({ moves: moves.split(' '), label, tone, row, parts }))]));

// The parts of a cluster, each with its own turns.
const chunkParts = c => { let n = 0; return (c.parts || [[c.moves.length]]).map(([size, hint], k) => ({ ...c, row: !k && c.row, moves: c.moves.slice(n, n += size), label: hint || (k ? '' : c.label), shade: k % 2 })); };

// Xoay góc vàng: every round is named and the turn that brings the next corner is a key of its own, never only a sentence.
for (const [m, label, tone, next, back] of [["R' D' R D", 'Cụm xoay góc', 'twist', 'U', "U'"], ["R U R' U'", 'Sexy Move', 'sexy', 'D', "D'"]]) {
  const round = (hint, row) => ({ moves: m.split(' '), label, tone, row, parts: [[4, hint]] }), one = (t, hint) => ({ moves: [t], label: '', tone: '', parts: [[1, hint]] }), put = list => { FORMULA_PATTERNS[list.flatMap(c => c.moves).join(' ')] = list; };
  put([round('Lần 1'), round('Lần 2'), one(next, 'Đổi góc')]);
  put([round('Lần 1'), round('Lần 2'), round('Lần 3'), round('Lần 4'), one(next, 'Đổi góc')]);
  put([round('Góc 1: lần 1'), round('Lần 2'), one(next, 'Đổi'), round('Góc 2: lần 1'), round('Lần 2'), round('Lần 3'), round('Lần 4'), one(back, 'Khớp màu')]);
}

/* The clusters of a formula, in order; put together they are the formula again. Moves that belong to none have no label.
   pairs: an F2L formula, where the last three turns always drop the pair into its place. */
function formulaChunks(formula, pairs = false) {
  const moves = String(formula || '').trim().split(/\s+/).filter(Boolean);
  if (pairs && moves.length >= 3) return [...formulaChunks(moves.slice(0, -3).join(' ')), { moves: moves.slice(-3), label: 'Lắp cặp', tone: 'in' }];
  const spec = FORMULA_PATTERNS[moves.join(' ')];
  if (spec) return spec;
  const known = i => KNOWN_MOVEMENTS.find(c => c.moves.every((m, j) => moves[i + j] === m)), chunks = [];
  for (let i = 0; i < moves.length;) {
    const hit = known(i);
    if (hit) { chunks.push(hit.tone === 'uperm' && i ? { ...hit, row: true } : hit); i += hit.moves.length; continue; }
    const from = i++;
    while (i < moves.length && !known(i)) i++;
    chunks.push({ moves: moves.slice(from, i), label: '', tone: '' });
  }
  return chunks;
}
