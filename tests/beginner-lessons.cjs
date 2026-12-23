// The Cơ bản pages: every caption must be true for the cube drawn above it.
const fs=require('node:fs'),path=require('node:path');
const src=['cube-core.js','formula-patterns.js','cfop-lessons.js','lesson-data.js','beginner-lessons.js'].map(f=>fs.readFileSync(path.join(__dirname,'..','assets',f),'utf8')).join('\n');
const result=new Function('esc',src+`
 const failures=[];let checked=0;const ok=(name,value)=>{checked++;if(!value)failures.push(name)};
 const c=(s,p,n)=>sticker(s,p,n),{up,down,front,back,right:R,left:L,topFront,topRight,topBack,topLeft,corner,cornerBack,slot,slotLeft,home,bottomFront}=BL;
 let s=beginnerStates('white-cross');
 ok('middle: white in front',c(s.middle,slot,front)==='W');ok('R lifts it',c(s.middleUp,topRight,up)==='W');
 ok("mirror: white on the right, F' lifts it",c(apply(solved(),"F'"),slot,R)==='W'&&c(apply(solved(),"F' F'"),topFront,up)==='W');
 ok('bottom: white below',c(s.bottom,bottomFront,down)==='W');ok('F2 lifts it',c(s.bottomUp,topFront,up)==='W');
 ok('side: white in front, bottom layer',c(s.side,bottomFront,front)==='W');ok("F' brings it to the middle",c(s.sideNext,slot,front)==='W');
 ok('place taken',c(s.busy,topRight,up)==='W'&&c(s.busy,slot,front)==='W');ok('R would throw the petal away',c(apply(s.busy,'R'),topRight,up)==='W'&&blFollow(s.busy,topRight,'R').join()!==topRight.join());
 ok('place free',c(s.free,topRight,up)!=='W'&&c(s.free,topFront,up)==='W'&&c(s.free,slot,front)==='W');
 ok('daisy',topEdges.every(p=>c(s.daisyDone,p,up)==='W')&&c(s.daisyDone,topFront,front)==='G');ok('unmatched',c(s.unmatched,topRight,R)==='G');
 ok('one petal down',c(s.oneDown,bottomFront,down)==='W'&&c(s.oneDown,bottomFront,front)==='G');ok('wrong cross',c(s.wrong,bottomFront,down)==='W'&&c(s.wrong,bottomFront,front)!=='G');
 s=beginnerStates('white-corners');
 ok('white right / top / front',c(s.one,corner,R)==='W'&&c(s.three,corner,up)==='W'&&c(s.five,corner,front)==='W');
 for(const [state,n] of [[s.one,1],[s.three,3],[s.five,5]])for(let i=1;i<=n;i++)ok('corner '+n+' after '+i,firstSolved(apply(state,blTimes(sexy,i)))===(i===n));
 ok('U brings the corner over its place',blFollow(s.away,cornerBack,'U').join()===corner.join());
 ok('stuck corner is home but twisted',cubie(s.stuck,home).map(k=>k.c).sort().join()==='G,R,W'&&c(s.stuck,home,down)!=='W');ok('stuck corner goes up',s.stuckPlace[1]===1&&cubie(s.stuckUp,s.stuckPlace).some(k=>k.c==='W'));
 s=beginnerStates('middle');
 ok('has yellow / no yellow',cubie(s.unmatched,topFront).some(k=>k.c==='Y')&&!cubie(s.unmatched,topRight).some(k=>k.c==='Y'));
 ok('green on red, then green on green',c(s.unmatched,topRight,R)==='G'&&c(s.right,topFront,front)==='G');ok('red top, orange top',c(s.right,topFront,up)==='R'&&c(s.left,topFront,up)==='O');
 const home2=(state,p)=>cubie(state,p).every(k=>sticker(solved(),k.p,k.n)===k.c);
 ok('right formula',home2(apply(s.right,right),slot)&&firstSolved(apply(s.right,right)));ok('left formula',home2(apply(s.left,left),slotLeft)&&firstSolved(apply(s.left,left)));
 ok('stuck: every top edge has yellow',topEdges.every(p=>cubie(s.stuck,p).some(k=>k.c==='Y')));ok('stuck edge is flipped',c(s.stuck,slot,front)==='R'&&c(s.stuck,slot,R)==='G');ok('stuck edge goes up',s.stuckPlace[1]===1&&firstSolved(s.stuckUp));
 s=beginnerStates('yellow-cross');
 ok('dot, L, line, cross',[s.dot,s.L,s.line,s.done].map(pattern).join()==='0000,0011,0101,1111');
 ok('dot becomes an L',['1100','0110','0011','1001'].includes(pattern(apply(s.dot,cross))));ok('L becomes a line',pattern(apply(s.L,cross))==='0101');ok('two layers stay',lowerSolved(s.done));
 s=beginnerStates('yellow-edges');
 ok('right and back match',edgeMatches(s.adjacent)==='0110');ok('all match',edgeMatches(s.done)==='1111'&&lowerSolved(s.done));ok('front and back match',edgeMatches(s.opposite)==='1010');ok('then front and right match',edgeMatches(s.oppositeNext)==='1100'&&lowerSolved(s.oppositeNext));
 s=beginnerStates('yellow-corners');
 ok('one corner, front right',cornerMatches(s.one)==='1000');ok('all corners',cornerMatches(s.done)==='1111'&&lowerSolved(s.done));ok('no corner',cornerMatches(s.none)==='0000');ok('then one corner, seen from the left',s.place.join()==='-1,1,1');
 ok('wrong corner is red, blue, yellow',cubie(s.none,corner).map(k=>k.c).sort().join()==='B,R,Y');
 const twice=apply(s.one,inverse(corners));ok('sometimes twice',cornerMatches(twice)==='1000'&&cornerMatches(apply(twice,blTimes(corners,2)))==='1111');
 s=beginnerStates('finish');
 ok('yellow right, 2 times',c(s.first,corner,R)==='Y'&&c(apply(s.first,twist),corner,up)!=='Y'&&c(s.firstDone,corner,up)==='Y');
 ok('yellow front, 4 times',c(s.second,corner,front)==='Y'&&[1,2,3].every(i=>c(apply(s.second,blTimes(twist,i)),corner,up)!=='Y')&&c(s.secondDone,corner,up)==='Y');
 ok('next corner comes from behind',c(s.firstDone,cornerBack,up)!=='Y'&&blFollow(s.firstDone,cornerBack,'U').join()===corner.join());ok('solved',isSolved(s.done));
 // Every step renders, keeps its numbering, and every practice button opens a real case.
 for(const step of METHODS[0].steps){
  if(step.id==='intro')continue;
  const html=beginnerGuide(step);
  ok(step.id+' title',Boolean(BEGINNER_TITLES[step.id]));ok(step.id+' leftovers',!/undefined|NaN|null/.test(html));ok(step.id+' numbers',(html.match(/data-n="(\\d)"/g)||[]).every((m,i)=>m==='data-n="'+(i+1)+'"'));
  const cases=[...html.matchAll(/data-f2l-practice="(\\d+)"/g)].map(m=>+m[1]);ok(step.id+' practice buttons',step.cases.every((_,i)=>cases.includes(i))&&cases.every(i=>i<step.cases.length));
 }
 return {checked,failures};`)(v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'));
console.log(result);if(result.failures.length)process.exitCode=1;
