const FORMULA_PATTERNS = {
  "R U R' U'": {
    chunks: [{ moves: ["R", "U", "R'", "U'"], label: "Sexy Move", highlighted: true }],
    note: "Đọc theo tay: phải lên, trên sang trái, phải xuống, trên sang phải. Cụm 4 nước này tên là Sexy Move và còn gặp lại nhiều lần."
  },
  "U R U' R' U' F' U F": {
    chunks: [
      { moves: ["U", "R", "U'", "R'"], label: "Mở chỗ trống" },
      { moves: ["U'", "F'", "U", "F"], label: "Lắp cạnh", breakBefore: true }
    ],
    note: "Chia làm 2 cụm. U R U′ R′ mở chỗ trống. U′ F′ U F đưa viên cạnh vào."
  },
  "U' L' U L U F U' F'": {
    chunks: [
      { moves: ["U'", "L'", "U", "L"], label: "Mở chỗ trống" },
      { moves: ["U", "F", "U'", "F'"], label: "Lắp cạnh", breakBefore: true }
    ],
    note: "Giống công thức của trường hợp “Giống mặt phải (R)”, nhưng đổi R thành L và nước nào cũng xoay ngược chiều."
  },
  "F R U R' U' F'": {
    chunks: [
      { moves: ["F"], label: "Mở mặt trước" },
      { moves: ["R", "U", "R'", "U'"], label: "Sexy Move", highlighted: true },
      { moves: ["F'"], label: "Đóng mặt trước" }
    ],
    note: "Xoay F, làm Sexy Move (R U R′ U′), rồi xoay F′ để trả mặt trước (F) về."
  },
  "R U R' U R U2 R' U": {
    chunks: [
      { moves: ["R", "U", "R'", "U"], label: "Cụm đầu · U sau R" },
      { moves: ["R", "U2", "R'", "U"], label: "Cụm sau · U2 sau R", breakBefore: true }
    ],
    note: "Hai cụm gần giống nhau: R U R′ U, rồi R U2 R′ U. Chỉ khác nước thứ hai: lần đầu U, lần sau U2."
  },
  "U R U' L' U R' U' L": {
    chunks: [
      { moves: ["U", "R", "U'", "L'"], label: "Nửa đầu" },
      { moves: ["U", "R'", "U'", "L"], label: "Nửa sau", breakBefore: true }
    ],
    note: "Chia làm 2 nửa: U R U′ L′, rồi U R′ U′ L. U và U′ giữ nguyên, R và L đổi chiều ở nửa sau."
  },
  "R' D' R D": {
    chunks: [{ moves: ["R'", "D'", "R", "D"], label: "Đi ngược, về thuận" }],
    note: "Đọc theo tay: phải xuống, dưới sang trái, phải lên, dưới sang phải. Luôn làm đủ 4 nước rồi mới nhìn ô vàng."
  }
};

Object.assign(FORMULA_PATTERNS, {
  "R U R' U' R' F R2 U' R' U' R U R' F'": {
    "chunks": [
      {
        "moves": [
          "R",
          "U",
          "R'",
          "U'"
        ],
        "label": "Sexy Move",
        "tone": "sexy",
        "highlighted": true,
        "breakBefore": false
      },
      {
        "moves": [
          "R'",
          "F",
          "R2",
          "U'",
          "R'",
          "U'"
        ],
        "label": "Middle chunk",
        "tone": "middle",
        "highlighted": true,
        "breakBefore": true
      },
      {
        "moves": [
          "R",
          "U",
          "R'",
          "F'"
        ],
        "label": "Closing chunk",
        "tone": "closing",
        "highlighted": true,
        "breakBefore": true
      }
    ],
    "note": "Chia làm 3 cụm. Cụm đầu là Sexy Move đã quen, chỉ cần học thêm 2 cụm sau. Cụm cuối (Closing chunk) còn dùng lại ở Y-perm."
  },
  "F R U' R' U' R U R' F' R U R' U' R' F R F'": {
    "chunks": [
      {
        "moves": [
          "F"
        ],
        "label": "Mở F",
        "tone": "opening",
        "highlighted": true,
        "breakBefore": false
      },
      {
        "moves": [
          "R",
          "U'",
          "R'",
          "U'"
        ],
        "label": "Modified Sexy",
        "tone": "modified",
        "highlighted": true,
        "breakBefore": true
      },
      {
        "moves": [
          "R",
          "U",
          "R'",
          "F'"
        ],
        "label": "Closing chunk",
        "tone": "closing",
        "highlighted": true,
        "breakBefore": true
      },
      {
        "moves": [
          "R",
          "U",
          "R'",
          "U'"
        ],
        "label": "Sexy Move",
        "tone": "sexy",
        "highlighted": true,
        "breakBefore": true
      },
      {
        "moves": [
          "R'",
          "F",
          "R",
          "F'"
        ],
        "label": "Sledgehammer",
        "tone": "sledge",
        "highlighted": true,
        "breakBefore": true
      }
    ],
    "note": "Xoay F rồi làm 4 cụm có tên ở trên. Hai cụm dễ lẫn: R U′ R′ U′ làm trước, R U R′ U′ làm sau."
  }
});

function displayTurn(move) {
  return move.replace(/'/g, '′');
}

// One source for named chunks and readable fallback groups.
const KNOWN_MOVEMENTS = [
 ["Anti-Sune","R U2 R' U' R U' R'","anti"],
 ["Sune","R U R' U R U2 R'","sune"],
 ["Inverse Sexy","U R U' R'","inverse"],
 ["Sexy Move","R U R' U'","sexy"],
 ["Sledgehammer","R' F R F'","sledge"],
 ["Cụm xoay góc","R' D' R D","twist"]
].map(([label,formula,tone])=>({label,moves:formula.split(' '),tone,highlighted:true}));
function formulaChunks(formula) {
 const moves=String(formula||'').trim().split(/\s+/).filter(Boolean);
 const spec=FORMULA_PATTERNS[moves.join(' ')];
 if(spec && spec.chunks.flatMap(c=>c.moves).join(' ')===moves.join(' '))return spec.chunks;
 const matchAt=i=>KNOWN_MOVEMENTS.find(c=>c.moves.every((m,j)=>moves[i+j]===m));
 const chunks=[];
 for(let i=0;i<moves.length;){
   const hit=matchAt(i);
   if(hit){chunks.push({...hit});i+=hit.moves.length;continue;}
   const start=i++;
   while(i<moves.length&&i-start<4&&!matchAt(i))i++;
   const group=moves.slice(start,i);
   chunks.push({moves:group,label:group.length===1?group[0]:'Cụm '+(chunks.length+1)});
 }
 return chunks;
}
function formulaPatternHTML(formula, escapeHTML, named = false) {
  const chunks = formulaChunks(formula);
  return chunks.map((chunk,i) => {
    const turns = chunk.moves.map(displayTurn).join(' ');
    return `${i ? '<i aria-hidden="true">·</i>' : ''}
      <span class="formula-readable-chunk ${chunk.highlighted ? 'formula-pattern' : 'formula-plain'}${chunk.tone ? ' pll-chunk pll-'+chunk.tone : ''}">${escapeHTML(turns)}${named && chunk.highlighted && chunk.moves.length > 1 ? `<small>${escapeHTML(chunk.label)}</small>` : ''}</span>`;
  }).join('');
}
