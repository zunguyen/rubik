// Each cue names the part to look at before copying the moves.
const LESSON_CUES = {
  notation: 'Cầm |mặt vàng ở trên|. |Mặt trước (F)| là mặt quay về phía bạn.',
  daisy: 'Cầm |mặt vàng ở trên|. Tìm viên có |2 màu, một màu là trắng|.',
  transfer: 'Nhìn một cánh hoa trắng. Xoay tầng trên (U) đến khi |màu ở mặt bên| trùng |ô tâm ngay bên dưới|.',
  'corner-1': 'Cầm |mặt trắng ở dưới|. Đưa viên góc có ô trắng ở mặt phải (R) về |góc trên, gần bạn, bên tay phải|.',
  'corner-3': 'Cầm |mặt trắng ở dưới|. Đưa viên góc có ô trắng ở mặt trên (U) về |góc trên, gần bạn, bên tay phải|.',
  'corner-5': 'Cầm |mặt trắng ở dưới|. Đưa viên góc có ô trắng ở mặt trước (F) về |góc trên, gần bạn, bên tay phải|.',
  right: 'Khớp màu ở mặt bên của viên cạnh với |ô tâm trước|. Nếu ô ở mặt trên (U) trùng |ô tâm bên phải|, đưa viên sang phải.',
  left: 'Khớp màu ở mặt bên của viên cạnh với |ô tâm trước|. Nếu ô ở mặt trên (U) trùng |ô tâm bên trái|, đưa viên sang trái.',
  eject: 'Cầm |mặt trắng ở dưới|. Xoay cả khối để viên bị kẹt nằm giữa |mặt trước (F) và mặt phải (R)|.',
  dot: 'Nhìn |mặt trên (U)|. Chỉ để ý 4 ô sát ô tâm vàng.',
  L: 'Nhìn |mặt trên|. Xoay tầng trên (U) để 2 ô vàng nằm ở |mép xa bạn và mép trái|.',
  line: 'Nhìn |mặt trên|. Xoay tầng trên (U) để vạch vàng nằm |ngang từ trái sang phải|.',
  adjacent: 'Cầm |mặt vàng ở trên|. Xoay cả khối để 2 mặt đã khớp nằm ở |mặt phải (R) và mặt sau (B)|.',
  opposite: 'Cầm |mặt vàng ở trên|. Xoay cả khối để 2 mặt đã khớp nằm ở |mặt trước (F) và mặt sau (B)|.',
  one: 'Góc ✓ là góc có |đủ 3 màu của 3 ô tâm quanh nó|. |Xoay cả khối| để góc đó nằm ở |góc trên, gần bạn, bên tay phải|.',
  none: 'So |3 màu của mỗi góc với 3 ô tâm quanh nó|. Chưa góc nào đúng thì làm một lượt, rồi tìm góc ✓.',
  finish: 'Xoay viên ở |góc trên, gần bạn, bên tay phải| đến khi ô vàng lên mặt trên (U). Muốn đổi sang viên khác, |chỉ xoay tầng trên (U)|.'
};


// Goals describe the real cube. Case results describe only the example on screen.
const LESSON_GOALS = {
  intro: ['Biết đâu là ô tâm, viên cạnh và viên góc.', 'Ô tâm nằm chính giữa mặt. Viên cạnh có 2 màu, viên góc có 3 màu.'],
  'white-cross': ['Đưa 4 viên cạnh trắng xuống dưới để tạo dấu cộng trắng.', 'Có dấu cộng trắng ở mặt dưới (D). Màu ở mặt bên của cả 4 viên đều trùng ô tâm ngay trên chúng.'],
  'white-corners': ['Lắp 4 viên góc trắng vào 4 góc của mặt trắng.', 'Mặt trắng kín. Hàng dưới cùng của mỗi mặt bên cùng màu với ô tâm.'],
  middle: ['Lắp 4 viên cạnh không có màu vàng vào 4 khe ở tầng giữa.', 'Hai hàng dưới của mỗi mặt bên cùng màu với ô tâm.'],
  'yellow-cross': ['Tạo dấu cộng vàng ở mặt trên (U).', 'Bốn ô sát ô tâm vàng đều là màu vàng. Bốn ô góc để bước sau.'],
  'yellow-edges': ['Đổi chỗ các viên cạnh vàng cho khớp màu các mặt bên.', 'Ở cả 4 mặt bên, ô giữa hàng trên cùng màu với ô tâm ngay dưới nó.'],
  'yellow-corners': ['Đưa 4 viên góc vàng về đúng chỗ. Bước 7 mới đưa ô vàng lên mặt trên (U).', 'Mỗi viên góc có đủ 3 màu của 3 ô tâm quanh nó. Ô vàng có thể còn nằm ở mặt bên.'],
  finish: ['Xoay từng viên góc để ô vàng lên mặt trên (U).', 'Mặt trên vàng kín. Xoay tầng trên (U) nếu cần để cả 6 mặt đều một màu.']
};

function lessonGoalHTML(stepId, escapeHTML) {
  const lines = Array.isArray(stepId) ? stepId : LESSON_GOALS[stepId];
  // The case result already provides the completion check; avoid repeating it above the lesson.
  return lines?.[0] ? `<p>${escapeHTML(lines[0])}</p>` : '';
}

const CUBE_FACE_LABELS = { U: 'Trên', D: 'Dưới', F: 'Trước', B: 'Sau', L: 'Trái', R: 'Phải' };

function lessonCueHTML(caseId, escapeHTML) {
  const text = LESSON_CUES[caseId];
  if (!text) return '';
  return text.split('|').map((part, i) => i % 2
    ? `<strong>${escapeHTML(part)}</strong>`
    : escapeHTML(part)).join('');
}

function emphasizeCubeDirections(text, escapeHTML) {
  const directions = /(xoay cả khối|(?:chỉ )?xoay tầng trên(?: \(U\))?|mặt vàng ở trên|mặt trắng ở dưới|(?:góc|khe) (?:trước|sau) (?:phải|trái)|ô tâm (?:trước|phải|trái|phía sau|bên (?:phải|trái))|(?:mặt|tầng) (?:trước|sau|phải|trái|trên|dưới)(?: \([UDFBLR]\))?)/gi;
  return text.split(directions).map((part, i) => i % 2
    ? `<strong>${escapeHTML(part)}</strong>`
    : escapeHTML(part)).join('');
}
