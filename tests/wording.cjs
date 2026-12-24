// Fails when lesson text or diagrams break the wording and picture rules in AGENTS.md.
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const BANNED=[
 [/ngửa/i,'"ngửa" → "nằm ở mặt trên (U)"'],
 [/úp xuống/i,'"úp xuống" → "nằm ở mặt dưới (D)"'],
 [/(?:ô|ô \p{L}+|miếng \p{L}+|đang|còn|vẫn|cùng) nhìn (?:về phía|về đâu|sang|ra(?! hai)|lên)/iu,'a tile does not "nhìn"; say which face it is on'],
 [/hướng (?:lên|xuống|sang|ra) (?:trên|dưới|phải|trái|trước|sau)/i,'say which face the tile is on'],
 [/\bmiếng\b/i,'"miếng" → "ô"'],
 [/sticker/i,'"sticker" → "ô"'],
 [/ô giữa(?! hàng)/i,'"ô giữa" → "ô tâm" (or "ô giữa hàng trên")'],
 [/(?<!ô |viên |trung )(?<!\p{L})tâm(?!\p{L})/iu,'"tâm" → "ô tâm"'],
 [/[Cc]ăn (?:U|tầng|màu|cho)/,'"căn" → "xoay tầng trên (U) đến khi…"'],
 [/khe đích|hướng cầm|động tác/i,'use "khe", "cách cầm", "nước"'],
 [/cạnh (?:đúng|lệch|sai)\b(?! chỗ)|cần sang (?:phải|trái)|cơ bản \d+(?! bước)/i,'name what is visible, not a verdict or a number'],
 [/(?<![\p{L}])khe(?![\p{L}])/iu,'use "chỗ trống"'],
 [/(?<![\p{L}])lượt(?![\p{L}])/iu,'use "lần" or "nước"'],
 [/khớp hình|trùng ô tâm/i,'say which tile and which face'],
 [/\bcube\b/i,'"cube" → "khối"'],
 [/(?:trước|sau|trên|dưới)[–-](?:trước|phải|trái)/i,'"trước–phải" → "góc trước phải"']
];
const vietnamese=/[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const failures=[];let checked=0;
function scan(file,text){
 text.split('\n').forEach((line,i)=>{
  if(/^\s*(\/\/|\/\*|\*)/.test(line))return;
  // Glossary headings may name the English term; code and tags are not shown to learners.
  const parts=line.replace(/<dt>.*?<\/dt>/g,'').split(/<[^>]*>|['"`]/);
  for(const part of parts){
   if(!vietnamese.test(part))continue;checked++;
   for(const [rule,why] of BANNED)if(rule.test(part))failures.push(`${file}:${i+1} ${why}\n    ${part.trim().slice(0,140)}`);
  }
 });
}
for(const f of ['lesson-data','cfop-lessons','formula-patterns','lesson-kit','lessons-basic','lessons-cfop','board','site','sim3d'].map(n=>`assets/${n}.js`))scan(f,read(f));
const guide=read('guide.html');
scan('guide.html',guide.slice(guide.indexOf('<body')).replace(/<svg[\s\S]*?<\/svg>/g,''));
for(const f of ['index.html','practice.html','cong-thuc.html'])scan(f,read(f).slice(read(f).indexOf('<body')));

// The formulas live inside index.html, the old address still leads there, and the static copy is up to date.
for(const [f,link] of [['index.html','#cong-thuc'],['cong-thuc.html','index.html#cong-thuc'],['practice.html','index.html#cong-thuc']])if(!read(f).includes(`href="${link}"`))failures.push(`${f}: link to ${link} missing`);
if(require('../tools/build-guide.cjs').build()!==guide)failures.push('guide.html is out of date: run node tools/build-guide.cjs');

// A practice case is picked from a list, so its name must say what the learner sees.
const source=['cube-core.js','cfop-lessons.js','lesson-data.js'].map(f=>read('assets/'+f)).join('\n');
failures.push(...new Function(source+`
 const out=[],names=new Set();
 for(const g of practiceGroups())for(const c of g.cases){
  if(!c.setup||!c.steps.length||!c.result||!c.tip)out.push(c.id+': start, steps, result or "if it went wrong" missing');
  if(names.has(g.id+c.label))out.push(c.id+': the name "'+c.label+'" is used twice');
  names.add(g.id+c.label);
 }
 return out;`)());
console.log({wordingChecked:checked,failures:failures.length});
if(failures.length){console.log(failures.join('\n'));process.exitCode=1;}
