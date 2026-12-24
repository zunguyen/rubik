const FACE={U:{axis:1,sign:1,dir:-1,color:'Y',name:'Top'},D:{axis:1,sign:-1,dir:1,color:'W',name:'Bottom'},R:{axis:0,sign:1,dir:-1,color:'R',name:'Right'},L:{axis:0,sign:-1,dir:1,color:'O',name:'Left'},F:{axis:2,sign:1,dir:-1,color:'G',name:'Front'},B:{axis:2,sign:-1,dir:1,color:'B',name:'Back'}};
const COL={muted:'#c3c9cf',pale:'#fdf5d6',Y:'#f5cc35',W:'#fafafa',R:'#e84e49',O:'#f29442',G:'#35ae67',B:'#4286d7'};
const V=(axis,s)=>[0,1,2].map(a=>a===axis?s:0);
function solved(){let s=[];for(const [f,d] of Object.entries(FACE)) for(let a=-1;a<=1;a++) for(let b=-1;b<=1;b++){const p=[0,0,0],axes=[0,1,2].filter(i=>i!==d.axis);p[d.axis]=d.sign;p[axes[0]]=a;p[axes[1]]=b;s.push({p,n:V(d.axis,d.sign),c:d.color});}return s;}
const split=s=>Array.isArray(s)?s:s.trim().split(/\s+/).filter(Boolean);
function rotate(v,a,t){const c=Math.cos(t),s=Math.sin(t);let [x,y,z]=v;return a===0?[x,y*c-z*s,y*s+z*c]:a===1?[x*c+z*s,y,-x*s+z*c]:[x*c-y*s,x*s+y*c,z];}
function params(m){const d=FACE[m[0]];return {...d,angle:d.dir*Math.PI/2*(m.includes('2')?2:m.includes("'")?-1:1)};}
function turn(s,m){const {axis,sign,angle}=params(m);return s.map(k=>k.p[axis]!==sign?k:{...k,p:rotate(k.p,axis,angle).map(Math.round),n:rotate(k.n,axis,angle).map(Math.round)});}
function apply(s,ms){return split(ms).reduce(turn,s);}
function inv(m){return m.includes('2')?m:m.includes("'")?m[0]:m+"'";}
function inverse(ms){return split(ms).slice().reverse().map(inv);}
function repeat(ms,n){return Array.from({length:n},()=>split(ms)).flat();}
function sticker(s,p,n){return s.find(k=>k.p.every((v,i)=>v===p[i])&&k.n.every((v,i)=>v===n[i]))?.c;}
function cubie(s,p){return s.filter(k=>k.p.every((v,i)=>v===p[i]));}
function posCorrect(s,p){return cubie(s,p).map(k=>k.c).sort().join('')===cubie(solved(),p).map(k=>k.c).sort().join('');}
function pieceSolved(s,p){return cubie(s,p).every(k=>sticker(solved(),p,k.n)===k.c);}

const MARKS={destination:{color:'#7631b0',symbol:'◎',label:'Đích'},ok:{color:'#12664e',symbol:'✓',label:'Đúng'},fix:{color:'#a64818',symbol:'!',label:'Cần xử lý'},target:{color:'#155cb3',symbol:'★',label:'Viên đang giải'},neutral:{color:'#155cb3',symbol:'•',label:'Vị trí đang theo dõi'}};
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), add=(a,b)=>a.map((v,i)=>v+b[i]), mul=(a,k)=>a.map(v=>v*k), crossV=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], norm=a=>mul(a,1/Math.hypot(...a));
function cubeMarkup(cube,yaw=.64,pitch=.48,anim=null,marks=new Map(),showFaceLabels=false){let camera=[Math.cos(pitch)*Math.sin(yaw),Math.sin(pitch),Math.cos(pitch)*Math.cos(yaw)],xaxis=norm(crossV([0,1,0],camera)),yaxis=crossV(camera,xaxis),scale=49,cx=170,cy=140;const project=p=>[cx+dot(p,xaxis)*scale,cy-dot(p,yaxis)*scale];let faces=[];let lookup=new Map(cube.map(k=>[k.p.join(',')+'|'+k.n.join(','),k.c]));for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){if(x===0&&y===0&&z===0)continue;let p=[x,y,z],moving=anim&&p[anim.axis]===anim.sign,rot=v=>moving?rotate(v,anim.axis,anim.angle*anim.progress):v;for(let axis=0;axis<3;axis++)for(let sign of [-1,1]){let n=V(axis,sign),normal=rot(n);if(dot(normal,camera)<.015)continue;/* inner faces only show while a layer turns */if(!anim&&p[axis]!==sign)continue;let center=add(p,mul(n,.482)),axes=[0,1,2].filter(i=>i!==axis);const polygon=size=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>rot(add(add(center,V(axes[0],a*size)),V(axes[1],b*size))));faces.push({depth:dot(rot(center),camera),poly:polygon(anim?.482:.5),sticker:lookup.get(p.join(',')+'|'+n.join(',')),inner:polygon(.418),shade:axis===1?1:axis===2?.96:.87,moving,mark:marks.get(p.join(',')),normal:n,center:rot(center)});}}faces.sort((a,b)=>a.depth-b.depth);const poly=(pts,fill,stroke='',opacity=1)=>`<polygon points="${pts.map(project).map(p=>p.map(n=>n.toFixed(2)).join(',')).join(' ')}" fill="${fill}" ${stroke?`stroke="${stroke}" stroke-width=".7"`:''} ${opacity!==1?`opacity="${opacity}"`:''}/>`;let out='';for(let f of faces){out+=poly(f.poly,'#272b2e','#171a1c');if(f.sticker){out+=poly(f.inner,COL[f.sticker]);if(f.shade<1)out+=poly(f.inner,'#000','',1-f.shade);if(f.mark){const pts=f.inner.map(project).map(p=>p.map(n=>n.toFixed(2)).join(',')).join(' '),m=MARKS[f.mark];out+=`<polygon class="piece-outline" points="${pts}" fill="none" stroke="white" stroke-width="3.8" stroke-linejoin="round"/><polygon points="${pts}" fill="none" stroke="${m.color}" stroke-width="1.8" stroke-linejoin="round"/>`;if(f.normal[1]===1){const [xx,yy]=project(f.center);out+=`<circle cx="${xx}" cy="${yy}" r="8" fill="white" stroke="${m.color}" stroke-width="1.2"/><text x="${xx}" y="${yy+3.6}" text-anchor="middle" font-size="10" font-weight="700" fill="${m.color}">${m.symbol}</text>`;}}}}if (showFaceLabels) {
 for (const [face, label] of Object.entries(CUBE_FACE_LABELS)) {
   const { axis, sign } = FACE[face];
   if (dot(V(axis, sign), camera) < .35) continue;
   const [x, y] = project(V(axis, sign * 1.49));
   out += `<text class="cube-face-label" x="${x}" y="${y}" aria-hidden="true">${label}</text>`;
 }
}
return out;}

/* The only top-view diagram on the site: the cube seen from above, front at the bottom of the picture.
   Colour just the pieces the learner must look at, fade the rest.
   focus: 'yellow-edges' | 'yellow-corners' (where is the yellow tile?) | 'side-corners' | 'side-edges' (which side colour?).
   rings: positions to outline in pink.
   lamps: faces whose two corner tiles are outlined ("hai đèn pha").
   centres: draw the colour of each side's centre outside the edge tile, so the two can be compared. */
const TOP_PALE='#fbeeb8',TOP_GREY='#c3c9cf',TOP_PINK='#e6006e';
function topDiagram(state,focus,rings=[],{lamps='',centres=false}={}){
 const corners=focus.endsWith('corners'),yellow=focus.startsWith('yellow'),at=v=>22+(v+1)*32;
 const tile=(x,y,w,h,fill,line='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill}"${line}/>`;
 const lit=w=>` stroke="${TOP_PINK}" stroke-width="${w}"`,faceOf=n=>Object.keys(FACE).find(f=>n[FACE[f].axis]===FACE[f].sign);
 let out='',top='';
 for(let z=-1;z<=1;z++)for(let x=-1;x<=1;x++){
  const p=[x,1,z],X=at(x),Y=at(z),isCorner=x!==0&&z!==0,isEdge=!isCorner&&(x!==0||z!==0),on=corners?isCorner:isEdge,up=sticker(state,p,[0,1,0]);
  const centre=!isCorner&&!isEdge;
  if(yellow&&(on||(centre&&!corners)))out+=tile(X,Y,30,30,up==='Y'?COL.Y:TOP_GREY);
  else out+=tile(X,Y,30,30,yellow&&!corners?'#e6e9ec':TOP_PALE);
  if(!on)continue;
  let box=[X,Y,X+30,Y+30];
  for(const n of [[x,0,0],[0,0,z]]){
   if(!n[0]&&!n[2])continue;
   const c=sticker(state,p,n),f=faceOf(n);
   if(yellow&&(c!=='Y'||!corners))continue;
   const w=n[0]?10:26,h=n[2]?10:26,sx=n[0]?(n[0]>0?X+34:X-14):X+2,sy=n[2]?(n[2]>0?Y+34:Y-14):Y+2;
   out+=tile(sx,sy,w,h,COL[c],lamps.includes(f)?lit(3.5):'');
   if(centres)out+=tile(n[0]?sx+n[0]*13:sx-34,n[2]?sy+n[2]*13:sy-34,n[0]?10:94,n[2]?10:94,COL[sticker(state,n,n)]);
   box=[Math.min(box[0],sx),Math.min(box[1],sy),Math.max(box[2],sx+w),Math.max(box[3],sy+h)];
  }
  if(rings.some(r=>r.join()===p.join()))top+=`<rect x="${box[0]-2}" y="${box[1]-2}" width="${box[2]-box[0]+4}" height="${box[3]-box[1]+4}" rx="5" fill="none"${lit(3.5)}/>`;
 }
 return `<svg class="flat" viewBox="${centres?'-10 -10 160 160':'3 3 134 134'}" role="img" aria-label="Nhìn từ trên xuống, mặt trước ở cạnh dưới của hình">${out}${top}</svg>`;
}
