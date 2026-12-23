// Each cue names the part to look at before copying the moves.
const LESSON_CUES = {
  notation: 'Để |mặt vàng ở trên|. |Mặt trước| là mặt nhìn về phía bạn.',
  daisy: 'Để |mặt vàng ở trên|. Tìm viên có |hai màu, một màu là trắng|.',
  transfer: 'Nhìn một cánh hoa trắng. Xoay tầng trên cho |màu bên hông| trùng |ô giữa ngay bên dưới|.',
  'corner-1': 'Để |mặt trắng ở dưới|. Đưa viên góc trắng về |góc trên, gần tay phải|.',
  'corner-3': 'Để |mặt trắng ở dưới|. Đưa viên có miếng trắng ngửa lên về |góc trên, gần tay phải|.',
  'corner-5': 'Để |mặt trắng ở dưới|. Đưa viên có miếng trắng nhìn về bạn tới |góc trên, gần tay phải|.',
  right: 'Căn màu viên cạnh với |ô giữa mặt trước|. Nếu màu ở trên khớp |mặt phải|, lắp sang phải.',
  left: 'Căn màu viên cạnh với |ô giữa mặt trước|. Nếu màu ở trên khớp |mặt trái|, lắp sang trái.',
  eject: 'Để |mặt trắng ở dưới|. Cầm sao cho viên bị kẹt nằm giữa |mặt trước và mặt phải|.',
  dot: 'Nhìn |mặt trên|. Chỉ nhìn bốn ô sát ô giữa để tìm dấu cộng vàng.',
  L: 'Nhìn |mặt trên|. Xoay tầng trên để hai ô vàng nằm |phía xa bạn và bên trái|.',
  line: 'Nhìn |mặt trên|. Xoay tầng trên cho vạch vàng nằm |ngang từ trái sang phải|.',
  adjacent: 'Giữ |vàng ở trên|. Đặt hai mặt đã khớp ở |bên phải và phía sau|.',
  opposite: 'Giữ |vàng ở trên|. So |ô giữa hàng trên| với ô ngay bên dưới ở hai mặt đối diện.',
  one: 'Góc ✓ đúng chỗ khi |3 màu khớp 3 ô giữa|. |Xoay cả khối| để góc đó nằm |ở trên, gần tay phải|. Xoay hết lượt, góc ✓ về chỗ cũ và ba góc kia đổi chỗ.',
  none: 'So |3 màu của góc với 3 ô giữa quanh nó|. Chưa có góc nào khớp? Để vàng ở trên và xoay một lượt để tìm góc ✓.',
  finish: 'Xoay viên góc |ở trên, gần tay phải| đến khi miếng vàng hướng lên. Đổi sang góc tiếp theo bằng cách |chỉ xoay tầng trên|.'
};


// Goals describe the real cube. Case results describe only the example on screen.
const LESSON_GOALS = {
  intro: ['Biết ô nào là tâm, viên nào là cạnh và viên nào là góc.', 'Bạn chỉ được viên giữa có 1 màu, viên ở mép có 2 màu và viên ở góc có 3 màu.'],
  'white-cross': ['Đưa 4 viên cạnh trắng xuống dưới để tạo dấu cộng trắng.', 'Có dấu cộng trắng ở mặt dưới. Màu bên hông của cả 4 viên đều trùng ô giữa ngay trên chúng.'],
  'white-corners': ['Lắp 4 viên còn thiếu vào các góc của mặt trắng.', 'Mặt trắng kín. Hàng sát đáy ở mỗi mặt bên đều cùng màu với ô giữa của mặt đó.'],
  middle: ['Lấp 4 chỗ trống giữa hai ô giữa của các mặt bên bằng các viên 2 màu.', 'Hai hàng dưới của mỗi mặt bên đều cùng màu với ô giữa của mặt đó.'],
  'yellow-cross': ['Tạo dấu cộng vàng trên mặt trên.', 'Bốn ô sát ô giữa tạo thành dấu cộng vàng. Để các góc lại cho bước sau.'],
  'yellow-edges': ['Căn 4 viên của dấu cộng vàng cho khớp màu các mặt bên.', 'Ở cả 4 mặt bên, ô giữa hàng trên trùng màu với ô giữa ngay dưới nó.'],
  'yellow-corners': ['Đưa 4 góc vàng về đúng chỗ. Bước 7 mới xoay miếng vàng lên.', 'Mỗi viên góc có đúng 3 màu của 3 ô giữa quanh nó. Miếng vàng có thể còn quay sang bên.'],
  finish: ['Xoay các góc đã ở đúng chỗ để miếng vàng hướng lên.', 'Mặt trên vàng kín. Căn lại tầng trên nếu cần để cả 6 mặt đều cùng màu trên từng mặt.']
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
  const directions = /(xoay cả khối|chỉ xoay tầng trên|mặt vàng ở trên|tâm vàng ở trên|mặt trắng ở dưới|trắng dưới và vàng trên|trên[–-]trước[–-]phải|trước[–-]phải|mặt (?:trước|sau|phải|trái|trên|dưới)|phía gần bạn, bên tay phải)/gi;
  return text.split(directions).map((part, i) => i % 2
    ? `<strong>${escapeHTML(part)}</strong>`
    : escapeHTML(part)).join('');
}
