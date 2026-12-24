// Writes guide.html: every lesson as plain words and pictures, for browsers without JavaScript.
// Run after changing a lesson: node tools/build-guide.cjs
const fs = require('node:fs'), path = require('node:path');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, 'assets', f), 'utf8');
function build() {
  const source = ['cube-core.js', 'cfop-lessons.js', 'lesson-data.js', 'formula-patterns.js', 'lesson-kit.js', 'lessons-basic.js', 'lessons-cfop.js'].map(read).join('\n');
  const body = new Function(source + `
    const LESSONS = [...BASIC_LESSONS, ...CFOP_LESSONS];
    const letters = '<ul class="read">' + ['R', "R'", 'L', "L'", 'U', "U'", 'D', "D'", 'F', "F'", 'B', "B'"].map(m => '<li><b>' + Kit.nice(m) + '</b>' + Kit.words(m) + '</li>').join('') + '</ul>';
    // Nothing turns here, so buttons become plain blocks and "tap" hints go away.
    const still = (html, id) => html
      .replace(/<div data-pad><\\/div>/g, letters)
      .replace(/<button type="button" class="play"[\\s\\S]*?<\\/button>/g, '')
      .replace(/<i aria-hidden="true"><\\/i>/g, '')
      .replace(/<button type="button"([^>]*)>/g, (_, a) => '<div' + (a.match(/ class="[^"]*"/) || [' class="line"'])[0] + '>').replace(/<\\/button>/g, '</div>')
      .replace(/ data-[a-z]+(="[^"]*")?/g, '')
      .replace(/ Bấm hình để xem nó xoay\\./g, '').replace(/ Bấm từng chữ để xem\\./g, '')
      .replace(/ id="([^"]+)"/g, ' id="' + id + '-$1"').replace(/href="#([\\w-]+)\\/([\\w-]+)"/g, 'href="#$1-$2"')
      .replace(/<(\\/?)h3/g, '<$1h4').replace(/<(\\/?)h2/g, '<$1h3');
    return LESSONS.map(l => '<section class="lesson" id="' + l.id + '"><h2>' + (l.step ? 'Bước ' + l.step + '. ' : '') + l.name + '</h2>' + still(Kit.still(l), l.id) + '<p><a href="#muc-luc">Về mục lục</a></p></section>').join('\\n').replace(/^/, '<ol class="toc" id="muc-luc">' + LESSONS.map(l => '<li><a href="#' + l.id + '">' + (l.step ? 'Bước ' + l.step + ': ' : '') + l.name + '</a></li>').join('') + '</ol>\\n');
  `)();
  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Học giải khối Rubik 3×3 · Bản chỉ có chữ và hình</title>
<meta name="robots" content="noindex">
<link rel="stylesheet" href="assets/header.css">
<link rel="stylesheet" href="assets/site.css">
</head>
<body class="still">
<header class="top"><div><a class="top-brand" href="index.html">RUBIK</a><nav aria-label="Các trang"><a href="index.html">Bản có khối xoay</a></nav></div></header>
<main>
<h1>Học giải khối Rubik</h1>
<p>Bản chỉ có chữ và hình, đọc được cả khi trình duyệt tắt JavaScript.</p>
${body}
</main>
</body>
</html>
`;
}
module.exports = { build };
if (require.main === module) { fs.writeFileSync(path.join(root, 'guide.html'), build()); console.log('guide.html', fs.statSync(path.join(root, 'guide.html')).size); }
