const FORMULA_PATTERNS = {
  "R U R' U'": {
    chunks: [{ moves: ["R", "U", "R'", "U'"], label: "Sexy Move", highlighted: true }],
    note: "Phải trước. Đi R U, về R′ U′. Đây là Sexy Move, cụm «đi sao về vậy» dùng ở góc trắng."
  },
  "U R U' R' U' F' U F": {
    chunks: [
      { moves: ["U", "R", "U'", "R'"], label: "Dọn khe" },
      { moves: ["U'", "F'", "U", "F"], label: "Lắp cạnh", breakBefore: true }
    ],
    note: "Trên trước để dọn khe. U R U′ R′ là cụm ngược của Sexy Move. Sau đó đi U′ F′, về U F để lắp cạnh."
  },
  "U' L' U L U F U' F'": {
    chunks: [
      { moves: ["U'", "L'", "U", "L"], label: "Dọn khe" },
      { moves: ["U", "F", "U'", "F'"], label: "Lắp cạnh", breakBefore: true }
    ],
    note: "Soi gương công thức sang phải. Đổi R thành L và đổi chiều từng nước. Giữ thứ tự dọn khe rồi lắp cạnh."
  },
  "F R U R' U' F'": {
    chunks: [
      { moves: ["F"], label: "Mở mặt trước" },
      { moves: ["R", "U", "R'", "U'"], label: "Sexy Move", highlighted: true },
      { moves: ["F'"], label: "Đóng mặt trước" }
    ],
    note: "Mở F, làm Sexy Move đã học ở góc trắng, rồi đóng F′."
  },
  "R U R' U R U2 R' U": {
    chunks: [
      { moves: ["R", "U", "R'", "U"], label: "Cụm đầu · U sau R" },
      { moves: ["R", "U2", "R'", "U"], label: "Cụm sau · U2 sau R", breakBefore: true }
    ],
    note: "Nhẩm R U R′ U hai lần. Ở cụm thứ hai, đổi U ngay sau R đầu tiên thành U2. Cả hai cụm vẫn kết bằng R′ U."
  },
  "U R U' L' U R' U' L": {
    chunks: [
      { moves: ["U", "R", "U'", "L'"], label: "Nửa đầu" },
      { moves: ["U", "R'", "U'", "L"], label: "Nửa sau", breakBefore: true }
    ],
    note: "Nửa đầu U R U′ L′. Nửa sau giữ U và U′ ở đúng chỗ, đổi R thành R′ và L′ thành L."
  },
  "R' D' R D": {
    chunks: [{ moves: ["R'", "D'", "R", "D"], label: "Đi ngược, về thuận" }],
    note: "Đi R′ D′, về R D. Lặp đủ bốn nước, kể cả D cuối, đến khi miếng vàng hướng lên."
  }
};

function displayTurn(move) {
  return move.replace(/'/g, '′');
}

function formulaPatternHTML(formula, escapeHTML) {
  const spec = FORMULA_PATTERNS[formula];
  if (!spec) return escapeHTML(displayTurn(formula));

  return spec.chunks.map(chunk => {
    const turns = chunk.moves.map(displayTurn).join(' ');
    return `${chunk.breakBefore ? '<i aria-hidden="true">·</i>' : ''}
      <span class="${chunk.highlighted ? 'formula-pattern' : 'formula-plain'}">${escapeHTML(turns)}</span>`;
  }).join('');
}
