const topEdges=[[0,1,1],[1,1,0],[0,1,-1],[-1,1,0]], topCorners=[[1,1,1],[1,1,-1],[-1,1,-1],[-1,1,1]], bottomEdges=topEdges.map(p=>[p[0],-1,p[2]]);
const lowerSolved=s=>s.filter(k=>k.p[1]<1).every(k=>sticker(solved(),k.p,k.n)===k.c);
const firstSolved=s=>s.filter(k=>k.p[1]===-1).every(k=>sticker(solved(),k.p,k.n)===k.c);
const isSolved=s=>s.every(k=>sticker(solved(),k.p,k.n)===k.c);
const pattern=s=>topEdges.map(p=>sticker(s,p,[0,1,0])==='Y'?1:0).join('');
const edgeMatches=s=>topEdges.map(p=>posCorrect(s,p)?1:0).join('');
const cornerMatches=s=>topCorners.map(p=>posCorrect(s,p)?1:0).join('');
const fromEnd=(ms,end=solved())=>apply(end,inverse(ms));
const sexy="R U R' U'", right="U R U' R' U' F' U F", left="U' L' U L U F U' F'", cross="F R U R' U' F'", edges="R U R' U R U2 R' U", corners="U R U' L' U R' U' L";
/* CASES shared by the lessons, the formula page and the practice page.
   A case has a start state, a move list, and the words the practice page shows next to it. */
const toCase=(id,label,setup,steps,moves,start,result,tip,formula,groups)=>({id,label,setup,steps,moves:split(moves),start,result,tip,formula,groups});
const ds=apply(solved(),"R U R' U' U2 R U R' U'");
const daisy=fromEnd('F2 R2 B2 L2',ds);
// The last step is done with the yellow side down: the same four moves as step 2, twice or four times per corner.
const flipState=s=>s.map(k=>({...k,p:[-k.p[0],-k.p[1],k.p[2]],n:[-k.n[0],-k.n[1],k.n[2]]}));
const lastSequence=[...repeat(sexy,4),'D',...repeat(sexy,2),"D'"];
function yawState(s,q){return s.map(k=>({...k,p:rotate(k.p,1,q*Math.PI/2).map(Math.round),n:rotate(k.n,1,q*Math.PI/2).map(Math.round)}));}
function conjugate(s,alg,q){return yawState(apply(yawState(s,q),alg),-q);}
const oppStart=apply(fromEnd([...split(edges),'U2',...split(edges)]),'U');
const yellowDotSeq=[...split(cross),'U2',...split(cross),...split(cross)];
// After step 6: every corner in its place, two of them still showing yellow on a side. Yellow side up.
const cornerGoal=flipState(apply(flipState(solved()),inverse(lastSequence)));
const edgeGoal=apply(cornerGoal,corners);
const crossGoal=apply(cornerGoal,edges);
const whiteCornerGoal=apply(solved(),right);
const METHODS=[{id:'beginner',steps:[
{id:'white-cross',cases:[
toCase('daisy','Chưa có bông hoa','Cầm mặt vàng ở trên. Tìm 4 viên cạnh có màu trắng (viên cạnh là viên có 2 màu). Đưa từng viên lên nằm quanh ô tâm vàng, ô trắng nằm ở mặt trên (U). Xong sẽ giống một bông hoa: nhụy vàng, 4 cánh trắng.',['Trước khi xoay một mặt bên, nhìn viên cạnh ở tầng trên (U) của mặt đó. Nếu nó đã là cánh hoa trắng, xoay tầng trên để đưa nó đi chỗ khác.','Viên cần tìm ở tầng giữa: nó nằm giữa hai mặt bên. Một mặt có ô trắng của nó, mặt kia có ô màu còn lại. Xoay mặt có ô màu còn lại, theo chiều đẩy viên đó lên tầng trên. Trong hình, ô trắng ở mặt trước (F), nên xoay mặt phải: R.','Viên cần tìm ở tầng dưới (D), ô trắng nằm ở mặt dưới: xoay nửa vòng mặt bên có viên đó.','Viên cần tìm ở tầng trên hoặc tầng dưới, mà ô trắng nằm ở mặt bên: xoay mặt bên đó một nước. Viên sẽ vào tầng giữa, rồi làm như dòng 2.'],['R'],turn(daisy,"R'"),'Quanh ô tâm vàng có đủ 4 ô trắng. Giờ đưa từng cánh xuống.','Phần này không có công thức. Trong hình đã có sẵn 3 cánh, chỉ còn 1 viên ở tầng giữa.','Ví dụ: R'),
toCase('transfer','Đã có bông hoa','Mỗi cánh hoa còn một màu nữa, nằm ở mặt bên, ngay trên một ô tâm. Trước khi đưa cánh hoa xuống, màu đó phải giống ô tâm này.',['Chọn một cánh hoa. Xoay tầng trên (U) đến khi màu ở mặt bên của nó giống ô tâm ngay dưới. Trong hình, xoay U.','Xoay nửa vòng mặt vừa khớp. Cánh hoa xuống mặt dưới (D), nằm cạnh ô tâm trắng. Trong hình là mặt trước: F2.','Làm lại như vậy với 3 cánh còn lại. Trong hình, 3 cánh kia đã khớp sẵn, nên chỉ cần R2, B2, L2.'],['U','F2','R2','B2','L2'],turn(daisy,"U'"),'Lật khối lên xem. Mặt trắng có dấu cộng, và ở cả 4 mặt bên, ô nằm sát mặt trắng cùng màu với ô tâm.','Có mặt bên bị lệch màu? Xoay nửa vòng tất cả các mặt bị lệch để đưa các viên đó lên lại trước. Rồi khớp màu và đưa xuống từng viên.', 'U · F2 · R2 · B2 · L2')]},
{id:'white-corners',cases:[
...[[1,'Trắng bên phải (R)','ở mặt phải (R)','Làm R U R\' U\' một lần.'],[3,'Trắng trên đỉnh (U)','ở mặt trên (U)','Làm R U R\' U\' 3 lần liền. Sau lần 1 và lần 2, góc chưa vào đúng là bình thường.'],[5,'Trắng phía trước (F)','ở mặt trước (F)','Làm R U R\' U\' 5 lần liền. Giữa chừng góc chưa vào đúng là bình thường.']].map(([n,label,where,turns])=>toCase('corner-'+n,label,'Góc nằm ở tầng trên, phía trước, bên phải. Ô trắng nằm '+where+'.',[turns+' Giữ nguyên cách cầm.'],repeat(sexy,n),fromEnd(repeat(sexy,n),whiteCornerGoal),'Góc nằm ở tầng dưới, phía trước, bên phải. Ô trắng ở mặt dưới (D), hai màu kia giống mặt trước (F) và mặt phải (R).','Tầng trên (U) còn góc trắng thì lắp tiếp góc đó. Hết góc trắng ở trên mà mặt trắng chưa kín, hoặc hàng dưới của mặt bên nào chưa cùng màu với ô tâm? Tìm góc ở tầng dưới (D) có màu khác ô tâm. Xoay cả khối để góc đó ở phía trước, bên phải. Làm R U R\' U\' một lần là nó lên tầng trên, rồi lắp lại.',sexy,Array.from({length:n},(_,i)=>({at:i*4,label:'Lần '+(i+1)+' trong '+n}))))]},
{id:'middle',cases:[
toCase('right','Giống mặt phải (R)','Viên cạnh nằm ở tầng trên, phía trước. Màu ở mặt trước (F) đã khớp, màu trên đỉnh giống mặt phải (R). Trong hình là viên xanh lá, đỏ. Nó cần xuống chỗ nằm giữa mặt trước và mặt phải.',['Giữ nguyên cách cầm, làm hết 8 nước. Giữa chừng tầng trắng bị lệch, làm xong 8 nước nó tự về lại.'],right,fromEnd(right,crossGoal),'Viên cạnh nằm ở tầng giữa, giữa mặt trước (F) và mặt phải (R). Cả hai màu đều giống ô tâm bên cạnh.','Tầng trên còn viên cạnh không có màu vàng thì lắp tiếp viên đó.',right),
toCase('left','Giống mặt trái (L)','Viên cạnh nằm ở tầng trên, phía trước. Màu ở mặt trước (F) đã khớp, màu trên đỉnh giống mặt trái (L). Trong hình là viên xanh lá, cam. Nó cần xuống chỗ nằm giữa mặt trước và mặt trái.',['Giữ nguyên cách cầm, làm hết 8 nước. Giữa chừng tầng trắng bị lệch, làm xong 8 nước nó tự về lại.'],left,fromEnd(left,crossGoal),'Viên cạnh nằm ở tầng giữa, giữa mặt trước (F) và mặt trái (L). Cả hai màu đều giống ô tâm bên cạnh.','Tầng trên còn viên cạnh không có màu vàng thì lắp tiếp viên đó.',left),
toCase('eject','Không tìm thấy viên nào','Viên cạnh nào ở tầng trên cũng có màu vàng, nhưng tầng giữa vẫn có viên sai: nằm nhầm chỗ, hoặc đúng chỗ mà hai màu bị ngược. Xoay cả khối để viên sai nằm giữa mặt trước (F) và mặt phải (R). Trong hình, viên xanh lá, đỏ bị ngược màu.',['Làm 8 nước giống hệt trường hợp “Giống mặt phải (R)”. Viên sai lên tầng trên, một viên có màu vàng tạm vào thế chỗ.','Tìm viên vừa lên, rồi khớp màu và lắp lại.'],right,apply(solved(),[...split(right),'U2',...split(right)]),'Viên sai đã lên tầng trên (U). Tầng giữa chưa xong, bạn còn phải lắp lại viên này.','Cả 4 viên ở tầng giữa đều đúng màu thì bước này xong rồi.',right)]},
{id:'yellow-cross',cases:[
toCase('dot','Không có ô vàng nào','Chỉ có ô tâm màu vàng, 4 ô sát nó đều không vàng. Cầm mặt nào ở phía trước cũng được.',['Làm công thức lần 1. Nhìn lại mặt trên (U): giờ có 2 ô vàng nằm cạnh nhau, cùng ô tâm tạo thành chữ L.','Xoay tầng trên để 2 ô vàng đó nằm ở phía sau và bên trái. Trong hình, xoay U2.','Làm công thức thêm 2 lần liền. Lần đầu ra đường ngang, lần sau ra dấu cộng.'],yellowDotSeq,fromEnd(yellowDotSeq,crossGoal),'Mặt trên (U) có dấu cộng vàng. Màu ở các mặt bên có thể còn lệch, bước sau mới sửa.','Sau mỗi lần làm công thức, nhìn lại mặt trên. Không giống mô tả thì xoay tầng trên (U) cho giống rồi làm tiếp.',cross,[{at:0,label:'Lần 1: ra chữ L'},{at:6,label:'Xoay chữ L về phía sau, bên trái'},{at:7,label:'Lần 2: ra đường ngang'},{at:13,label:'Lần 3: ra dấu cộng'}]),
toCase('L','2 ô vàng cạnh nhau','Hai ô vàng nằm cạnh nhau, cùng ô tâm tạo thành chữ L. Xoay tầng trên (U) để 2 ô đó nằm ở phía sau và bên trái.',['Làm công thức 2 lần liền, giữ nguyên cách cầm. Lần 1 ra đường ngang, lần 2 ra dấu cộng.'],repeat(cross,2),fromEnd(repeat(cross,2),crossGoal),'Mặt trên (U) có dấu cộng vàng. Màu ở các mặt bên có thể còn lệch, bước sau mới sửa.','Sau lần 1 mà vẫn là chữ L? Lúc đầu 2 ô vàng chưa nằm ở phía sau và bên trái. Xoay tầng trên (U) cho đúng rồi làm lại từ lần 1. Nếu ra đường thẳng nằm dọc, xoay U để nó nằm ngang rồi làm lần 2.',cross,[{at:0,label:'Lần 1: ra đường ngang'},{at:6,label:'Lần 2: ra dấu cộng'}]),
toCase('line','2 ô vàng đối diện nhau','Hai ô vàng nằm hai bên ô tâm, tạo thành một đường thẳng. Xoay tầng trên (U) để đường thẳng nằm ngang, từ trái sang phải.',['Làm công thức 1 lần.'],cross,fromEnd(cross,crossGoal),'Mặt trên (U) có dấu cộng vàng. Màu ở các mặt bên có thể còn lệch, bước sau mới sửa.','Không ra dấu cộng? Kiểm tra lại đường thẳng đã nằm ngang chưa.',cross)]},
{id:'yellow-edges',cases:[
toCase('adjacent','2 mặt khớp nằm cạnh nhau','Xoay cả khối để hai mặt đã khớp nằm ở phía sau (B) và bên phải (R). Hai mặt chưa khớp lúc này ở phía trước và bên trái.',['Làm hết 8 nước, kể cả nước U cuối cùng. Giữa chừng hai tầng dưới bị lệch là bình thường, làm hết công thức thì chúng tự về lại. Hai viên cạnh ở phía trước và bên trái sẽ đổi chỗ cho nhau.'],edges,fromEnd(edges,edgeGoal),'Cả 4 mặt bên đều khớp: ô giữa hàng trên cùng màu với ô tâm.','Chưa khớp hết? Xoay tầng trên (U) tới khi có 2 mặt khớp rồi làm lần nữa.',edges),
toCase('opposite','2 mặt khớp nằm đối diện nhau','Xoay cả khối để hai mặt đã khớp nằm ở phía trước (F) và phía sau (B).',['Làm hết 8 nước. Giữa chừng hai tầng dưới bị lệch là bình thường, làm hết công thức thì chúng tự về lại.','Xoay tầng trên (U) và đếm lại. Xoay U\' là hai mặt khớp nằm cạnh nhau.','Chọn trường hợp “2 mặt khớp nằm cạnh nhau” và làm tiếp.'],[...split(edges),"U'"],apply(fromEnd([...split(edges),'U2',...split(edges)],edgeGoal),'U'),'Có 2 mặt khớp nằm cạnh nhau. Bước này chưa xong, làm tiếp trường hợp “2 mặt khớp nằm cạnh nhau”.','Xoay U\' mà không thấy 2 mặt khớp nằm cạnh nhau? Lúc đầu cầm chưa đúng. Đưa hai mặt khớp về phía trước và phía sau rồi làm lại.',edges,[{at:0,label:'Làm công thức'},{at:8,label:'Xoay tầng trên cho 2 mặt khớp'}])]},
{id:'yellow-corners',cases:[
toCase('one','Có 1 góc đúng chỗ','Xoay cả khối để góc đúng nằm ở phía trước, bên phải. Trong hình là góc có màu vàng, xanh lá, đỏ.',['Làm hết 8 nước. Giữa chừng hai tầng dưới bị lệch là bình thường, làm hết công thức thì chúng tự về lại.','Góc đó về lại chỗ cũ, ba góc kia đổi chỗ cho nhau.','Kiểm tra lại cả 4 góc. Ba góc kia vẫn sai thì làm công thức thêm một lần, giữ nguyên cách cầm.'],corners,fromEnd(corners,cornerGoal),'Cả 4 góc đều đúng chỗ. Ô vàng có thể còn nằm ở mặt bên, bước 7 sẽ xoay.','Làm 2 lần vẫn sai? Có thể góc bạn chọn chưa đúng chỗ. So lại 3 màu của nó.',corners),
toCase('none','Chưa góc nào đúng chỗ','Cầm mặt nào ở phía trước cũng được, miễn mặt vàng ở trên.',['Làm hết 8 nước. Giữa chừng hai tầng dưới bị lệch là bình thường, làm hết công thức thì chúng tự về lại.','Sẽ có 1 góc về đúng chỗ.','Tìm góc đó, rồi làm tiếp trường hợp “Có 1 góc đúng chỗ”.'],corners,conjugate(apply(cornerGoal,corners),corners,1),'Có 1 góc đúng chỗ. Bước này chưa xong, làm tiếp trường hợp “Có 1 góc đúng chỗ”.','Nhớ chỉ so đủ 3 màu. Ô vàng còn nằm ở mặt bên vẫn tính là đúng chỗ.',corners)]},
{id:'finish',cases:[
toCase('finish','Xoay góc vàng','Mặt vàng ở dưới. Tìm một góc ở tầng dưới (D) còn thấy ô vàng ở mặt bên. Xoay cả khối để góc đó ở phía trước, bên phải. Từ đây đến hết bài, giữ nguyên cách cầm này.',['Lặp R U R\' U\' tới khi góc này hết thấy ô vàng. Ô vàng đang ở mặt phải (R) thì làm 2 lần, đang ở mặt trước (F) thì làm 4 lần.','Phần còn lại lúc này trông rối tung. Đừng sửa, cuối bài nó tự về lại.','Chỉ xoay tầng dưới (D) để đưa góc tiếp theo còn thấy vàng về phía trước, bên phải. Lặp R U R\' U\' cho góc đó như trên. Trong hình, xoay D rồi làm 2 lần.','Khi không góc nào còn thấy vàng, xoay tầng dưới cho các mặt bên khớp màu.'],lastSequence,yawState(apply(flipState(solved()),inverse(lastSequence)),0),'Cả 6 mặt đều kín màu. Bạn đã giải xong!','Hết thấy vàng mà khối vẫn rối? Có thể bạn quên một nước hoặc đổi cách cầm giữa chừng. Lúc này không sửa ngược được. Quay lại bước 1, xem bước nào còn đúng, rồi làm tiếp từ bước đầu tiên bị sai.',sexy,[{at:0,label:'Góc thứ nhất, lần 1 trong 4'},{at:4,label:'Góc thứ nhất, lần 2 trong 4'},{at:8,label:'Góc thứ nhất, lần 3 trong 4'},{at:12,label:'Góc thứ nhất, lần 4 trong 4'},{at:16,label:'Đưa góc thứ hai tới'},{at:17,label:'Góc thứ hai, lần 1 trong 2'},{at:21,label:'Góc thứ hai, lần 2 trong 2'},{at:25,label:'Xoay tầng dưới cho khớp màu'}])]}]}];
METHODS.push(createCfopMethod());
function practiceGroups(){
 const cases=(m,id)=>METHODS[m].steps.find(s=>s.id===id).cases;
 const f=cases(1,'f2l');
 return [
 {id:'f2l-ready',title:'F2L · bốn trường hợp dễ nhất',cases:f.filter(c=>c.pattern==='basic')},
 {id:'f2l-setup',title:'F2L · đưa về trường hợp dễ rồi lắp',cases:f.filter(c=>c.pattern!=='basic')},
 {id:'beginner',title:'Cơ bản · tầng dưới và tầng giữa',cases:['white-cross','white-corners','middle'].flatMap(id=>cases(0,id))},
 {id:'yellow',title:'Tầng trên · cách cơ bản',cases:['yellow-cross','yellow-edges','yellow-corners','finish'].flatMap(id=>cases(0,id))},
 {id:'oll',title:'OLL · mặt vàng',cases:cases(1,'cfop-oll')},
 {id:'pll',title:'PLL · xếp tầng trên',cases:['cfop-pll-corners','cfop-pll-edges'].flatMap(id=>cases(1,id))}
 ].map(g=>({...g,cases:g.cases.map(c=>({...c,moves:c.moves.join(' ')}))}));
}
function lessonGoalReached(c,s){
 const cross=()=>bottomEdges.every(p=>pieceSolved(s,p));
 const yellow=()=>s.filter(k=>k.n[1]===1).every(k=>k.c==='Y');
 const corners=()=>topCorners.every(p=>posCorrect(s,p));
 const edges=()=>topEdges.every(p=>pieceSolved(s,p));
 const preserve=(y)=>c.start.filter(k=>k.p[1]<=y&&pieceSolved(c.start,k.p)).every(k=>pieceSolved(s,k.p));
 if(c.id==='daisy')return topEdges.every(p=>sticker(s,p,[0,1,0])==='W');
 if(c.id==='transfer')return cross();
 if(c.id.startsWith('corner-'))return cross()&&pieceSolved(s,[1,-1,1])&&preserve(-1);
 if(c.id==='right'||c.id==='left')return firstSolved(s)&&pieceSolved(s,[c.id==='left'?-1:1,0,1])&&preserve(0);
 if(c.id==='eject'){const target=cubie(c.start,[1,0,1]).map(k=>k.c).sort().join('');return firstSolved(s)&&topEdges.some(p=>cubie(s,p).map(k=>k.c).sort().join('')===target);}
 if(c.id.startsWith('f2l-')){const x=c.slot==='left'?-1:1;return cross()&&pieceSolved(s,[x,-1,1])&&pieceSolved(s,[x,0,1])&&preserve(0);}
 if(['dot','L','line'].includes(c.id))return lowerSolved(s)&&pattern(s)==='1111';
 if(c.id==='adjacent')return lowerSolved(s)&&edges();
 if(c.id==='opposite'){const a=topEdges.map(p=>pieceSolved(s,p));return lowerSolved(s)&&pattern(s)==='1111'&&(a.every(Boolean)||a.some((v,i)=>v&&a[(i+1)%4]));}
 if(c.id==='one')return lowerSolved(s)&&edges()&&corners();
 if(c.id==='none')return lowerSolved(s)&&edges()&&topCorners.some(p=>posCorrect(s,p));
 if(c.id==='sune'||c.id==='antisune'||c.id.startsWith('oll-'))return lowerSolved(s)&&yellow();
 if(['pll-adjacent','pll-diagonal'].includes(c.id))return lowerSolved(s)&&yellow()&&topCorners.every(p=>pieceSolved(s,p));
 if(c.id==='finish')return s.every(k=>k.c===sticker(s,k.n,k.n)); // held with the yellow side down
 if(c.id.startsWith('pll-'))return isSolved(s);
 return false;
}
globalThis.RubikLessonData={METHODS,practiceGroups,lessonGoalReached};
