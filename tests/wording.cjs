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
for(const f of ['lesson-data','cfop-lessons','cfop-ui','lesson-cues','formula-patterns','reference','navigation','sim3d','formulas','learn','learn-data'].map(n=>`assets/${n}.js`))scan(f,read(f));
const html=read('chi-tiet.html'),guide=read('guide.html');
// The page must stay light: the picture-only copy lives in guide.html, never inside the pages people open first.
if(html.length>150000)failures.push('chi-tiet.html is '+html.length+' characters; keep embedded pictures out of it');
const start=guide.indexOf('id="staticGuide"'),end=guide.indexOf('</main>',start);
scan('guide.html',guide.slice(start,end).replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/data:[^"]*/g,''));
scan('index.html',read('index.html'));scan('chi-tiet.html',html.slice(html.indexOf('<body>')));scan('practice.html',read('practice.html'));scan('cong-thuc.html',read('cong-thuc.html'));

// One diagram function only.
const nav=read('assets/navigation.js');
if(/function (?:oll|pll)Diagram/.test(nav))failures.push('navigation.js: draw top views with topDiagram() in cube-core.js');

// The OLL finder must show what its captions say.
const source=['cube-core.js','cfop-lessons.js','lesson-data.js'].map(f=>read('assets/'+f)).join('\n');
const bad=new Function(source+`
 const out=[],D={'0,1,0':'U','1,0,0':'R','-1,0,0':'L','0,0,1':'F','0,0,-1':'B'};
 const want={'oll-h':'FBBF','oll-pi':'FBLL',sune:'FRBU',antisune:'RBLU','oll-diagonal':'URUF','oll-u':'FUUF','oll-t':'RUUL'};
 const cases=METHODS[1].steps.find(s=>s.id==='cfop-oll').cases;
 if(cases.map(c=>c.id).join()!==Object.keys(want).join())out.push('OLL order must be 0, 1, 2 yellow corners');
 for(const c of cases){
  const seen=topCorners.map(p=>D[cubie(apply(c.start,c.spot.turn),p).find(k=>k.c==='Y').n]).join('');
  if(seen!==want[c.id])out.push(c.id+': finder shows '+seen+', expected '+want[c.id]);
  if(!lessonGoalReached(c,apply(c.start,c.moves)))out.push(c.id+': formula');
 }
 return out;`)();
failures.push(...bad);
// Every step keeps the page shape.
failures.push(...new Function(source+`
 const out=[];
 for(const m of METHODS)for(const st of m.steps){
  if(st.id==='intro')continue;
  const where=m.id+' '+st.id;
  if(!st.desc&&!st.goal?.[0])out.push(where+': opening sentence missing');
  if(!['f2l','cfop-pll-edges','white-cross','finish'].includes(st.id)&&!st.prep?.length)out.push(where+': "Chuẩn bị" missing');
  if(st.cases.length>1&&!['f2l','cfop-pll-edges'].includes(st.id)&&!/[?]$/.test(st.ask||''))out.push(where+': question missing');
  for(const c of st.cases){
   if(!c.setup)out.push(where+' '+c.id+': start not described');
   if(c.moves.length&&(!c.steps.length||!c.result||!c.tip))out.push(where+' '+c.id+': steps, result or "if it went wrong" missing');
   if(c.label.split(' ').length<3)out.push(where+' '+c.id+': name "'+c.label+'" does not stand alone');
  }
 }
 return out;`)());
console.log({wordingChecked:checked,failures:failures.length});
if(failures.length){console.log(failures.join('\n'));process.exitCode=1;}
