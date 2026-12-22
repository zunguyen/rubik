const topEdges=[[0,1,1],[1,1,0],[0,1,-1],[-1,1,0]], topCorners=[[1,1,1],[1,1,-1],[-1,1,-1],[-1,1,1]], bottomEdges=topEdges.map(p=>[p[0],-1,p[2]]);
const lowerSolved=s=>s.filter(k=>k.p[1]<1).every(k=>sticker(solved(),k.p,k.n)===k.c);
const firstSolved=s=>s.filter(k=>k.p[1]===-1).every(k=>sticker(solved(),k.p,k.n)===k.c);
const isSolved=s=>s.every(k=>sticker(solved(),k.p,k.n)===k.c);
const pattern=s=>topEdges.map(p=>sticker(s,p,[0,1,0])==='Y'?1:0).join('');
const edgeMatches=s=>topEdges.map(p=>posCorrect(s,p)?1:0).join('');
const cornerMatches=s=>topCorners.map(p=>posCorrect(s,p)?1:0).join('');
const fromEnd=(ms,end=solved())=>apply(end,inverse(ms));
const sexy="R U R' U'", right="U R U' R' U' F' U F", left="U' L' U L U F U' F'", cross="F R U R' U' F'", edges="R U R' U R U2 R' U", corners="U R U' L' U R' U' L", twist="R' D' R D";
/* LESSON DATA: Add more methods to METHODS, with steps and cases using the same schema.
   A case has an initial state, a move list, a human explanation, and a result. */
const toCase=(id,label,setup,steps,moves,start,result,tip,formula,groups)=>({id,label,setup,steps,moves:split(moves),start,result,tip,formula,groups});
const ds=apply(solved(),"R U R' U' U2 R U R' U'");
const daisy=fromEnd('F2 R2 B2 L2',ds);
const twistSequence=[...repeat(twist,2),'U',...repeat(twist,4),"U'"];
function yawState(s,q){return s.map(k=>({...k,p:rotate(k.p,1,q*Math.PI/2).map(Math.round),n:rotate(k.n,1,q*Math.PI/2).map(Math.round)}));}
function conjugate(s,alg,q){return yawState(apply(yawState(s,q),alg),-q);}
const oppStart=apply(fromEnd([...split(edges),'U2',...split(edges)]),'U');
const yellowDotSeq=[...split(cross),'U2',...split(cross),...split(cross)];
const finalTwistStart=fromEnd(twistSequence);
const cornerGoal=finalTwistStart;
const edgeGoal=apply(cornerGoal,corners);
const crossGoal=apply(cornerGoal,edges);
const whiteCornerGoal=apply(solved(),right);
const METHODS=[{id:'beginner',name:'Cách 1 · Cơ bản 7 bước',steps:[
{id:'intro',short:'Bắt đầu',title:'Hiểu khối Rubik',en:'Pieces & notation',desc:'Làm quen với viên tâm, cạnh, góc và cách đọc công thức.',cases:[toCase('notation','Tập 4 động tác','Giữ tâm vàng ở trên, tâm trắng ở dưới. Chọn mặt trước làm mốc.',['Tâm: 1 màu, xác định màu của từng mặt.','Cạnh: 2 màu; góc: 3 màu. Mỗi viên chỉ có một vị trí đúng.','Thử xoay từng bước của R U R\' U\'. Lặp lại đủ 6 lần sẽ trở về khối đã giải.'],sexy,solved(),'Bạn hiểu mỗi chữ là một mặt, dấu nháy là xoay ngược và số 2 là xoay 180°.','Chiều kim đồng hồ luôn tính khi nhìn thẳng vào chính mặt được xoay. Khi xem từ mặt trước, dùng hướng mũi tên trong chú giải.',sexy)]},
{id:'white-cross',short:'Thập trắng',title:'Tạo dấu thập trắng',en:'White cross',desc:'Đưa bốn viên cạnh trắng về đúng vị trí; chưa cần giải các góc.',cases:[
toCase('daisy','Tạo bông hoa','Tâm vàng ở trên. Tìm các viên cạnh có màu trắng, đưa chúng lên quanh tâm vàng.',['Xem ví dụ: viên trắng–đỏ đang ở tầng giữa, bên phải.','Ô cạnh bên phải của tâm vàng đang trống. Xoay R để đưa viên trắng lên.','Lặp lại với các cạnh trắng khác. Nếu ô đích đã có cạnh trắng, dùng U để tạo ô trống trước.'],['R'],turn(daisy,"R'"),'Bốn viên cạnh trắng bao quanh tâm vàng (hình bông hoa).','Không có một công thức cố định cho mọi vị trí. Xem trạng thái từng viên và dùng các mặt bên để đưa nó lên. Ví dụ chỉ minh họa một cạnh ở tầng giữa.','Ví dụ: R'),
toCase('transfer','Đưa xuống mặt trắng','Khi đã có bông hoa, nhìn màu bên hông của từng cánh hoa và so với tâm mặt đó.',['Xoay tầng trên (U hoặc U\') đến khi màu của một cánh hoa khớp tâm mặt bên. Trong ví dụ, dùng U để căn.','Xoay mặt bên vừa khớp 180° (F2 trong ví dụ) để đưa cạnh trắng xuống dưới.','Tiếp tục căn và xoay 180° cho ba cạnh còn lại. Ví dụ đã căn sẵn các cạnh còn lại: R2, B2, L2.'],['U','F2','R2','B2','L2'],turn(daisy,"U'"),'Mặt dưới có dấu thập trắng; màu bên hông của 4 cạnh trắng đều trùng tâm.','Nếu chỉ thấy dấu thập trắng nhưng các màu bên hông lệch tâm, hãy sửa trước khi chuyển bước.', 'U · F2 · R2 · B2 · L2')]},
{id:'white-corners',short:'Góc trắng',title:'Hoàn thành tầng trắng',en:'White corners',desc:'Giữ mặt trắng hướng xuống dưới. Lắp bốn viên góc trắng vào đúng chỗ.',cases:[
...[[1,'Trắng bên phải','Màu trắng của góc hướng sang phải.'],[3,'Trắng ở trên','Màu trắng của góc hướng lên trên.'],[5,'Trắng phía trước','Màu trắng của góc hướng ra phía trước.']].map(([n,label,text])=>toCase('corner-'+n,label,'Tìm viên góc trắng–xanh lá–đỏ (ví dụ). Đưa nó đến vị trí trên, trước, bên phải, ngay phía trên ô đích. '+text,['So hai màu còn lại của viên góc với hai tâm bên cạnh khe đích; chỉ cần đúng cặp màu, chưa cần từng ô quay đúng hướng.','Giữ nguyên hướng cầm; thực hiện đủ R U R\' U\'.','Nếu chưa đúng, lặp lại nguyên công thức cho đến khi viên góc trắng nằm đúng. Ví dụ này cần '+n+' lượt.'],repeat(sexy,n),fromEnd(repeat(sexy,n),whiteCornerGoal),'Viên góc nằm đúng ở tầng dưới, mặt trắng hướng xuống và hai màu bên khớp tâm.','Nếu góc trắng bị kẹt ở tầng dưới sai chỗ, đặt nó ở góc trước-phải-dưới rồi làm R U R\' U\' để đưa lên. Sau đó căn lại. Sau cả bốn góc, hàng dưới cùng của cả bốn mặt bên phải đúng.',sexy,Array.from({length:n},(_,i)=>({at:i*4,label:'Lượt '+(i+1)+' / '+n}))))]},
{id:'middle',short:'Tầng giữa',title:'Giải tầng giữa',en:'Middle layer',desc:'Chỉ xử lý bốn viên cạnh không có màu vàng. Mặt trắng tiếp tục ở dưới.',cases:[
toCase('right','Đưa sang phải','Tìm một viên cạnh tầng trên không có màu vàng. Xoay U để màu mặt bên trùng tâm mặt trước. Màu ở trên trùng tâm bên phải.',['Ví dụ: viên xanh lá–đỏ. Xanh lá hướng về mặt trước, đỏ ở trên.','Đích là khe cạnh giữa mặt trước và mặt phải.','Giữ nguyên hướng cầm và thực hiện đủ 8 động tác.'],right,fromEnd(right,crossGoal),'Viên cạnh được đưa từ tầng trên xuống đúng khe giữa trước–phải.','Nếu màu ở trên khớp tâm bên trái, dùng trường hợp Đưa sang trái. Lặp lại cho các cạnh còn lại.',right),
toCase('left','Đưa sang trái','Tìm một viên cạnh tầng trên không có màu vàng. Căn màu bên hông với tâm mặt trước. Màu ở trên trùng tâm bên trái.',['Ví dụ: viên xanh lá–cam. Xanh lá hướng về mặt trước, cam ở trên.','Đích là khe cạnh giữa mặt trước và mặt trái.','Giữ nguyên hướng cầm và thực hiện đủ 8 động tác.'],left,fromEnd(left,crossGoal),'Viên cạnh được đưa xuống đúng khe giữa trước–trái.','Đừng xoay cả khối trong công thức. Sau khi lắp đủ 4 cạnh, hai hàng dưới của cả bốn mặt bên phải đúng màu.',left),
toCase('eject','Cạnh bị kẹt','Nếu tầng trên chỉ còn cạnh vàng nhưng tầng giữa chưa đúng, có cạnh nằm sai chỗ hoặc bị lật ngược.',['Đặt khe sai ở trước–phải, giữ trắng dưới và vàng trên.','Dùng công thức đưa cạnh sang phải để đẩy viên sai ra tầng trên.','Tìm lại cạnh không vàng, căn với tâm rồi áp dụng trường hợp trái/phải.'],right,apply(solved(),right),'Viên đang ở khe trước–phải được đẩy lên tầng trên; hãy tìm lại và căn viên cần lắp.','Ví dụ minh họa cách đẩy một cạnh sai ra, chưa hoàn tất tầng giữa. Bạn phải thực hiện thêm thao tác căn và lắp lại.',right)]},
{id:'yellow-cross',stage:'Tầng cuối',short:'Tạo thập vàng',title:'Tạo dấu thập vàng',en:'Yellow cross',recognition:'Nhìn từ trên: chưa đủ bốn ô cạnh vàng quanh tâm.',desc:'Chỉ nhìn bốn viên cạnh ở mặt trên. Bỏ qua các góc vàng.',cases:[
toCase('dot','Dấu chấm','Nếu cả bốn viên cạnh đều không có vàng hướng lên, bạn đang ở trường hợp dấu chấm. Các góc có thể có màu vàng: cứ bỏ qua.',['Thực hiện công thức F R U R\' U\' F\' một lượt.','Nếu được chữ L, căn L về phía sau và trái. Trong ví dụ này dùng U2.','Thực hiện lại công thức để được đường ngang, rồi thêm một lượt để tạo dấu thập.'],yellowDotSeq,fromEnd(yellowDotSeq,crossGoal),'Dấu thập vàng xuất hiện ở mặt trên. Chưa cần màu bên hông khớp tâm.','Cứ sau một lượt hãy nhìn lại mẫu vàng và căn lại. U2 ở đây là bước căn riêng của ví dụ, không phải một phần của công thức.',cross,[{at:0,label:'Lượt 1 · Tạo chữ L'},{at:6,label:'Căn chữ L'},{at:7,label:'Lượt 2 · Tạo đường ngang'},{at:13,label:'Lượt 3 · Tạo dấu thập'}]),
toCase('L','Chữ L','Nhìn từ trên xuống, giữ hai cạnh vàng ở phía sau và bên trái (góc trên-trái của sơ đồ).',['Thực hiện công thức F R U R\' U\' F\'.','Kiểm tra đường thẳng vàng nằm ngang (trái–phải). Căn U nếu cần.','Thực hiện công thức lần nữa.'],repeat(cross,2),fromEnd(repeat(cross,2),crossGoal),'Mặt trên có dấu thập vàng.','Chỉ quan tâm cạnh. Nếu mẫu chữ L đang quay hướng khác, dùng U, U\' hoặc U2 để căn trước.',cross,[{at:0,label:'Lượt 1 · Chữ L → đường ngang'},{at:6,label:'Lượt 2 · Đường ngang → dấu thập'}]),
toCase('line','Đường ngang','Nếu có hai cạnh vàng đối diện nhau, xoay U cho đường vàng nằm ngang từ trái sang phải.',['Giữ mặt vàng ở trên.','Thực hiện đủ công thức 6 động tác một lượt.'],cross,fromEnd(cross,crossGoal),'Tạo xong dấu thập vàng.','Nếu đã có dấu thập, bỏ qua bước này.',cross)]},
{id:'yellow-edges',stage:'Tầng cuối',short:'Khớp màu cạnh vàng',title:'Khớp màu bên hông của cạnh vàng',en:'Position yellow edges',recognition:'Đã có thập vàng; ô giữa hàng trên còn lệch màu tâm.',desc:'Đã có dấu thập vàng. Nhìn bên hông: ở mỗi mặt bên, so ô giữa hàng trên với ô tâm ngay bên dưới. Bước này xong khi cả bốn mặt đều khớp.',cases:[
toCase('adjacent','Hai cạnh liền nhau','Xoay U để tìm hai cạnh đúng màu tâm nằm cạnh nhau. Xoay cả khối (vẫn giữ vàng ở trên) để hai cạnh đúng nằm ở mặt phải và mặt sau.',['Hai cạnh trước và trái đang cần đổi chỗ.','Thực hiện đủ công thức 8 động tác. Lưu ý U cuối cùng cũng là một phần công thức.','Kiểm tra cả bốn cạnh vàng với tâm các mặt bên.'],edges,fromEnd(edges,edgeGoal),'Cả bốn cạnh vàng đã khớp màu tâm ở bên hông.','Nếu cả bốn cạnh đã đúng, bỏ qua. Nếu chỉ có hai cạnh đúng đối diện, chọn trường hợp kế tiếp.',edges),
toCase('opposite','Hai cạnh đối diện','Giữ vàng ở trên. Xoay U để tìm hai cạnh đúng màu tâm. Nếu chúng đối diện nhau, xoay cả khối để chúng nằm ở F (trước) và B (sau); không xoay riêng U sau khi căn.',['Thực hiện công thức đổi cạnh một lần.','Xoay U để tìm cặp cạnh đúng liền nhau. Ví dụ này dùng U\'.','Xoay cả khối để cặp đúng ở mặt phải và sau, rồi dùng trường hợp Hai cạnh liền nhau.'],[...split(edges),"U'"],apply(fromEnd([...split(edges),'U2',...split(edges)],edgeGoal),'U'),'Tìm được hai cạnh đúng nằm liền nhau. Chuyển sang trường hợp liền nhau để hoàn tất.','Bước căn U\' chỉ đúng cho ví dụ mẫu. Trên Rubik thật hãy kiểm tra màu tâm để chọn U, U\' hoặc U2.',edges,[{at:0,label:'Đổi cạnh'},{at:8,label:'Căn lại tầng trên'}])]},
{id:'yellow-corners',stage:'Tầng cuối',short:'Khớp 3 màu góc vàng',title:'Đưa từng góc vàng về chỗ khớp ba màu',en:'Position yellow corners',recognition:'Bốn cạnh đã khớp tâm; có góc nằm sai chỗ.',desc:'Đưa mỗi viên góc về đúng “nhà”. Ví dụ, nhà của viên vàng–đỏ–xanh lá nằm giữa ba mặt có ô giữa màu vàng, đỏ và xanh lá. Miếng vàng có thể còn nhìn sang bên. Bước 7 mới xoay miếng vàng lên.',cases:[
toCase('one','Có góc đúng','Tìm viên góc có đúng ba màu của ba ô giữa quanh nó. Ví dụ, viên vàng–đỏ–xanh lá đúng chỗ khi nằm giữa ba mặt đó, dù miếng vàng còn nhìn sang bên.',['Giữ mặt vàng ở trên. Xoay cả khối trong tay để góc ✓ nằm giữa mặt trên, mặt trước và mặt phải.','Chạy đủ 8 nước. Ba góc có số 1, 2, 3 sẽ đổi chỗ cho nhau. Góc ✓ có thể di chuyển trong lúc xoay, rồi về chỗ cũ khi hết 8 nước.','So lại ba màu của cả bốn góc. Nếu ba góc kia vẫn sai chỗ, giữ cách cầm đó và chạy thêm một lượt.'],corners,fromEnd(corners,cornerGoal),'Cả 4 góc đã đúng chỗ. Sang bước 7 để xoay miếng vàng lên trên.','Để đưa góc ✓ về vị trí làm mốc, xoay cả khối trong tay. Vặn riêng tầng trên sẽ làm lệch các cạnh đã căn ở bước 5.',corners),
toCase('none','Không có góc đúng','So ba màu của mỗi viên góc với ba ô giữa quanh nó. Nếu cả bốn viên đều sai chỗ, giữ mặt vàng ở trên và chọn mặt nào nhìn về bạn cũng được.',['Chạy hết 8 nước một lần để đưa một góc về đúng chỗ.','Tìm góc có đủ ba màu của ba ô giữa quanh nó. Trong ví dụ, góc này có dấu ✓ sau khi xoay.','Xoay cả khối để góc ✓ nằm ở phía gần bạn, bên tay phải. Chọn Có góc đúng và làm tiếp.'],corners,conjugate(apply(cornerGoal,corners),corners,1),'Đã có một góc đúng chỗ. Dùng góc đó làm mốc ở tình huống Có góc đúng.','Chỉ so đủ ba màu của viên góc với ba ô giữa. Miếng vàng có thể quay sang bên ở bước này.',corners)]},
{id:'finish',stage:'Tầng cuối',short:'Làm kín mặt vàng',title:'Xoay góc cho mặt trên vàng kín',en:'Orient yellow corners',recognition:'Các góc đã đúng chỗ; có miếng vàng còn quay sang bên.',desc:'Các viên góc đã về đúng “nhà” ở bước 6. Giờ xoay từng viên để miếng vàng hướng lên. Khi hết góc cần xoay, căn tầng trên cho các hàng bên khớp màu nếu cần.',cases:[
toCase('finish','Giải góc cuối','Giữ mặt vàng ở trên. Tìm một góc tầng trên có sticker vàng hướng sang bên, không hướng lên. Xoay cả khối để góc đó nằm ở vị trí trên–trước–phải (U–F–R). Chọn đây làm vị trí xử lý cố định; từ lúc bắt đầu không đổi hướng cầm.',['Lặp R\' D\' R D đủ 2 hoặc 4 lần cho đến khi màu vàng của góc đang xử lý hướng lên. Ví dụ: góc đầu cần 2 lượt.','Khi miếng vàng của góc đầu đã hướng lên, giữ nguyên hướng cầm và chỉ xoay tầng trên. Làm vậy để đưa góc tiếp theo còn miếng vàng quay sang bên vào cùng chỗ. Ví dụ dùng U.','Lặp cụm bốn nước cho góc mới, đếm lại từ lượt 1. Trong ví dụ, góc thứ hai cần 4 lượt. Khi xong mọi góc, căn tầng trên nếu cần.'],twistSequence,fromEnd(twistSequence),'Rubik hoàn chỉnh: cả sáu mặt đồng màu.','CẢNH BÁO: Rubik trông như bị xáo trộn trong quá trình này. Đừng sửa tầng dưới, không đổi hướng cầm. Luôn thực hiện đủ 4 động tác, kể cả D cuối.',twist,[{at:0,label:'Góc 1 · lượt 1/2'},{at:4,label:'Góc 1 · lượt 2/2'},{at:8,label:'Chỉ xoay tầng trên để đưa góc 2 vào chỗ xoay'},{at:9,label:'Góc 2 · lượt 1/4'},{at:13,label:'Góc 2 · lượt 2/4'},{at:17,label:'Góc 2 · lượt 3/4'},{at:21,label:'Góc 2 · lượt 4/4'},{at:25,label:'Căn tầng trên'}])]}]}];
METHODS.push(createCfopMethod(METHODS[0].steps));
const extraF2L=[
 ['f2l-paired','Đã ghép · lắp bên phải',"U R U' R'",'right'],
 ['f2l-paired-left','Đã ghép · lắp bên trái',"U' L' U L",'left'],
 ['f2l-basic-right','Đã ghép · lắp trực tiếp bên phải',"R U' R'",'right'],
 ['f2l-basic-left','Đã ghép · lắp trực tiếp bên trái',"L' U L",'left']
].map(([id,label,moves,slot])=>({...toCase(id,label,describeF2LStart(fromEnd(moves),slot),['Kiểm tra hai viên đã thành cặp: hai màu chung sát nhau và cùng hướng trên hai mặt.','Giữ nguyên hướng cầm; làm đủ công thức để mở khe, đưa cặp vào và đóng khe.'],moves,fromEnd(moves),'Cặp đã vào khe đích, trắng xuống dưới, hai màu bên khớp tâm.','Nếu chưa ghép, chọn bài Ghép góc và cạnh.',moves),slot,pairedAt:0}));
function practiceGroups(){
 const cases=(m,id)=>METHODS[m].steps.find(s=>s.id===id).cases;
 const f=cases(1,'f2l');
 return [
 {id:'f2l-ready',title:'F2L · ghép hoặc lắp trực tiếp',cases:[...extraF2L,...f.filter(c=>c.pairedAt===1)]},
 {id:'f2l-setup',title:'F2L · cần ghép trước khi lắp',cases:f.filter(c=>c.pairedAt!==1)},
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
 if(c.id==='finish'||c.id.startsWith('pll-'))return isSolved(s);
 return false;
}
globalThis.RubikLessonData={METHODS,practiceGroups,lessonGoalReached};
