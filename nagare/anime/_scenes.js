/* 動く解説の共通の場面 "G"。絵を、部品のならび（o.i）で書く。
   部品 [種類, 出る番号, …]　番号は進み具合 s の i→i+1 で現れる。-1＝はじめから。[a,b]＝a で出て b で消える
     e：絵文字 [x,y,字,大きさ]　t：文字 [x,y,字,大きさ,色,そろえ]　g：札 [x,y,字,色,大きさ]
     a：矢印 [x1,y1,x2,y2,色,太さ]　f：流れる粒 [[点…],色または絵文字,数,速さ,大きさ]　b：箱 [x,y,w,h,ぬり,線]
     l：のびる線 [d,色,太さ,点線]　br：のびる棒 [x,底y,幅,高さ,色]　x：ばつ印 [x,y,大きさ]　h：光 [x,y,半径]
     p：図の部品 [名前,x,y,倍率,設定]（下の AN.P）　mv：動く [[点…],[部品…]] */
(()=>{
const {INK,RED,BLUE,GREEN,PURPLE,PINK,GRAY,COL,mix,n,ease,clamp,seg,bg,g,text,tag,head,line,arrow}=AN;
const LIT="#ffd34d",BROWN="#8a5200",ORANGE="#e07b1a";
const glow=(t,x,y,a,b)=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b||a)}" fill="${LIT}" opacity="${n(.55+.25*Math.sin(t*5))}"/>`;
const el=(x,y,a,b,f,c,w=3)=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
const rc=(x,y,w,h,r,f,c,sw=3)=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${f}" stroke="${c}" stroke-width="${sw}"/>`;
const at=(pts,u)=>{const L=pts.slice(1).map((p,i)=>Math.hypot(p[0]-pts[i][0],p[1]-pts[i][1])),S=L.reduce((a,b)=>a+b,0);let d=clamp(u)*S;for(let i=0;i<L.length;i++){if(d<=L[i]||i===L.length-1){const k=L[i]?Math.min(1,d/L[i]):0;return [mix(pts[i][0],pts[i+1][0],k),mix(pts[i][1],pts[i+1][1],k)]}d-=L[i]}return pts[0]};
const T=(x,y,k,s)=>`<g transform="translate(${n(x)} ${n(y)}) scale(${k||1})">${s}</g>`;
/* ---- 図の部品（原点を中心にかく） ---- */
const mito=(x,y,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a})">${el(0,0,19,10,"#f9b98a","#c05c1c",2.5)}${line("M-12 0L-7 -5L-2 5L3 -5L8 5L12 0","#c05c1c",2)}</g>`;
const chl=(x,y,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a})">${el(0,0,19,11,"#8fd08a","#23794a",2.5)}${[-8,0,8].map(i=>line(`M${i} -4V4`,"#23794a",3.5)).join("")}</g>`;
const nuc=(x,y,r)=>el(x,y,r,r,"#e3d6f8",PURPLE)+line(`M${x-r*.5} ${y}q${r*.25} ${-r*.6} ${r*.5} 0t${r*.5} 0`,RED,2.5);
const golgi=(x,y)=>[0,1,2].map(i=>line(`M${x-15+i*2} ${y-7+i*7}q${15-i*2} 8 ${30-i*4} 0`,"#c9862a",4)).join("");
const dots=(A,c="#b8326a",r=3)=>A.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join("");
const org=(t,o,L)=>L.map(([k,s,x,y,a,b])=>(o.hi&&[].concat(o.hi).includes(k)?glow(t,x,y,a,b):"")+g(o.only&&!o.only.includes(k)?.22:1,s)).join("");
const face=(x,y,r)=>[-1,1].map(d=>`<circle cx="${n(x+d*r*.32)}" cy="${n(y-r*.08)}" r="${n(r*.1)}" fill="${INK}"/>`).join("")+line(`M${n(x-r*.22)} ${n(y+r*.26)}Q${n(x)} ${n(y+r*.45)} ${n(x+r*.22)} ${n(y+r*.26)}`,INK,2.2);
const P={
  animal:(t,o)=>(o.hi==="mem"?el(0,0,107,87,LIT,LIT,6):"")+el(0,0,100,80,"#fff0de","#e08a45",5)+org(t,o,[["nuc",nuc(0,-6,28),0,-6,38],["mito",mito(-58,-28,-25)+mito(56,30,20),-58,-28,28,20],["golgi",golgi(-52,28),-52,28,26,18],["cen",line("M44 -42h14M51 -49v14","#2563a8",6),51,-42,17],["ribo",dots([[-24,44],[-8,52],[12,46],[-76,2],[72,-8],[30,56]]),0,49,38,12]]),
  plant:(t,o)=>org(t,o,[["wall",rc(-108,-88,216,176,14,"#dff0d2","#4f8f3a",9),0,0,122,102]])+rc(-98,-78,196,156,10,"#f6fbef","#e08a45",3)+org(t,o,[["vac",rc(-34,-52,96,104,26,"#cfe8fb","#4a90c8"),14,0,60,62],["nuc",nuc(-66,-36,22),-66,-36,31],["chl",chl(-68,18,10)+chl(-60,56,-8)+chl(78,-60,80)+chl(80,8,80),-68,18,30,20],["mito",mito(30,65,0),30,65,27,17],["golgi",golgi(-26,65),-26,65,20,14],["ribo",dots([[-88,-8],[-44,-64],[76,50],[84,58]]),78,54,14]]),
  bact:(t,o)=>line("M96 0q18 -22 34 0t34 0","#7a6a52",4)+org(t,o,[["wall",rc(-100,-52,196,104,52,"#f1e6c8","#a88532",8),0,0,112,64]])+rc(-91,-43,178,86,43,"#fffaf0","#e08a45",3)+org(t,o,[["dna",line("M-46 -8c18 -34 34 30 52 0s34 -24 40 4s-30 26 -50 12s-46 16 -42 -16",RED,4),0,0,60,30],["ribo",dots([[-70,-12],[-66,14],[-30,28],[10,-30],[62,-16],[66,14],[36,28]]),60,0,18,26]]),
  mito:(t,o)=>T(0,0,1.6,mito(0,0)), chl:(t,o)=>T(0,0,1.6,chl(0,0)), nuc:(t,o)=>nuc(0,0,30), golgi:(t,o)=>T(0,0,1.5,golgi(0,0)),
  cell:(t,o)=>el(0,0,30,26,o.f||"#fff0de",o.c||"#e08a45")+(o.no?"":nuc(0,0,11))+(o.face?face(0,0,26):""),
  virus:(t,o)=>[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return line(`M${n(Math.cos(a)*12)} ${n(Math.sin(a)*12)}L${n(Math.cos(a)*21)} ${n(Math.sin(a)*21)}`,"#4b3a63",3.5)}).join("")+el(0,0,14,14,"#b9a3dc","#4b3a63"),
  /* 酵素と基質。o.br：こわれた形 */
  enz:(t,o)=>(o.br?`<path d="M-46 8C-60 -10 -30 -34 -14 -18C0 -34 22 -6 40 -22C58 -8 34 18 46 34C20 50 0 24 -18 40C-40 44 -30 22 -46 8Z" fill="#d7d3cb" stroke="${GRAY}" stroke-width="4"/>`:`<path d="M-50 -22Q-50 -34 -36 -34H-22L0 2L22 -34H36Q50 -34 50 -22V26Q50 42 34 42H-34Q-50 42 -50 26Z" fill="${o.f||"#a9d3f5"}" stroke="${o.c||BLUE}" stroke-width="4"/>`+(o.face===0?"":`<g transform="translate(0 20)">${face(0,-2,26)}</g>`)),
  sub:(t,o)=>o.sq?rc(-19,-34,38,34,4,"#f3b6b6",RED):`<path d="M-21 -36H21L0 -1Z" fill="#ffd98a" stroke="${ORANGE}" stroke-width="3.5" stroke-linejoin="round"/>`,
  half:(t,o)=>`<path d="${o.r?"M2 -34H21L2 -2Z":"M-2 -34H-21L-2 -2Z"}" fill="#ffd98a" stroke="${ORANGE}" stroke-width="3.5" stroke-linejoin="round"/>`,
  atp:(t,o)=>{const m=o.n==null?3:o.n;return line(`M-62 0H${-18+m*40-40+18}`,INK,4)+rc(-104,-20,46,40,9,"#e3d6f8",PURPLE)+text(-81,7,"A",{s:20,c:PURPLE})+`<path d="M-34 -21L-13 -5L-21 19H-47L-55 -5Z" fill="#cfe8fb" stroke="${BLUE}" stroke-width="3"/>`+text(-34,8,"糖",{s:16,c:BLUE})+Array.from({length:m},(_,i)=>el(8+i*40,0,17,17,"#ffe48a","#94690a")+text(8+i*40,7,"P",{s:19,c:"#94690a"})).join("")},
  p:()=>el(0,0,17,17,"#ffe48a","#94690a")+text(0,7,"P",{s:19,c:"#94690a"}),
  leaf:(t,o)=>`<path d="M-92 10C-60 -62 40 -66 96 -8C44 62 -54 66 -92 10Z" fill="${o.f||"#9fd694"}" stroke="${GREEN}" stroke-width="4"/>`+line("M-120 18L-92 10Q0 0 84 -6M-40 5L-14 -30M-10 2L18 -32M20 0L46 -26M-34 5L-10 38M-4 2L22 34",GREEN,3),
  stoma:(t,o)=>`<path d="M-30 0Q0 -30 30 0Q0 -13 -30 0Z" fill="#e6f7d8" stroke="${GREEN}" stroke-width="3"/><path d="M-30 0Q0 30 30 0Q0 13 -30 0Z" fill="#e6f7d8" stroke="${GREEN}" stroke-width="3"/>`,
  sun:(t)=>[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4+t*.3;return line(`M${n(Math.cos(a)*25)} ${n(Math.sin(a)*25)}L${n(Math.cos(a)*36)} ${n(Math.sin(a)*36)}`,"#f2a51f",5)}).join("")+el(0,0,19,19,LIT,"#f2a51f"),
  /* 木：round＝陽樹 　tri＝針葉樹・とがった木　dark＝陰樹 */
  tree:(t,o)=>rc(-6,-34,12,36,2,"#a9764a",BROWN,2)+(o.tri?`<path d="M0 -112L32 -64H18L40 -30H-40L-18 -64H-32Z" fill="${o.f||"#4e9a6a"}" stroke="#1f5b3a" stroke-width="3" stroke-linejoin="round"/>`:o.dark?el(0,-68,34,42,o.f||"#3f8a55","#1f5b3a"):el(0,-70,30,38,o.f||"#a9d86e","#5b9428")),
  shrub:(t,o)=>el(-10,-14,16,15,o.f||"#8cc66a","#4f8f3a",2.5)+el(12,-15,17,16,o.f||"#8cc66a","#4f8f3a",2.5),
  grass:(t,o)=>line(`M0 0Q-3 -20 -14 -28M0 0Q0 -24 ${n(3+2*Math.sin(t*2))} -38M0 0Q5 -18 16 -25`,o.c||"#5b9428",4),
  moss:(t,o)=>el(0,-3,18,5,"#9ab87a","#5f7d3e",2),
  sprout:(t,o)=>line("M0 0V-15","#4f8f3a",3.5)+el(-7,-18,8,5,o.f||"#a9d86e","#4f8f3a",2)+el(7,-18,8,5,o.f||"#a9d86e","#4f8f3a",2),
  /* 血液 */
  rbc:(t,o)=>el(0,0,24,24,o.f||"#e8605f","#a32a2f")+el(0,0,10,10,o.f2||"#f0908c","none",0)+Array.from({length:o.o||0},(_,i)=>{const a=i*Math.PI/2+.8;return `<circle cx="${n(Math.cos(a)*22)}" cy="${n(Math.sin(a)*22)}" r="7" fill="#7cc6f5" stroke="${BLUE}" stroke-width="2"/>`}).join(""),
  wbc:(t,o)=>el(0,0,27,27,"#ece7fb",PURPLE)+line("M-10 -6q8 -10 12 2t10 6",PURPLE,9)+"", plt:()=>`<path d="M-8 -5L2 -9L9 -1L5 8L-6 7Z" fill="#ffd98a" stroke="${ORANGE}" stroke-width="2.5"/>`,
  o2:()=>`<circle r="8" fill="#7cc6f5" stroke="${BLUE}" stroke-width="2.5"/>`,
  phage:(t,o)=>`<path d="M0 -44L22 -30V-6L0 8L-22 -6V-30Z" fill="${o.f||"#cfe0f5"}" stroke="${BLUE}" stroke-width="4"/>`+(o.dna===0?"":line("M-9 -26q9 -9 18 0t-9 10t-4 10",RED,4))+line("M0 8V34M0 34L-22 24L-30 44M0 34L22 24L30 44",BLUE,4),
  sbug:(t,o)=>el(0,0,30,23,"#fbe0e6",PINK,2.5)+el(0,0,17,12,o.dead?"#cfcbc4":"#f08aa6",o.dead?GRAY:PINK)+(o.dead?line("M-8 -5L-2 1M-2 -5L-8 1M3 -5L9 1M9 -5L3 1",INK,2):face(0,0,15)),
  rbug:(t,o)=>el(0,0,18,13,"#a9d3f5",BLUE)+face(0,0,15),
  helix:(t,o)=>AN.helix(-(o.l||160)/2,0,o.l||160,o.amp||22,o.tn||2,o.still?0:t),
  /* ヌクレオチド */
  nt:(t,o)=>line("M-52 0H34",INK,4)+el(-58,0,18,18,"#ffe48a","#94690a")+text(-58,6,"P",{s:18,c:"#94690a"})+`<path d="M-10 -24L15 -6L6 22H-26L-35 -6Z" fill="#cfe8fb" stroke="${BLUE}" stroke-width="3"/>`+text(-10,8,"糖",{s:18,c:BLUE})+rc(32,-20,52,40,8,"#fff",COL[o.b||"A"])+text(58,8,o.b||"A",{s:25,c:COL[o.b||"A"]}),
  /* ニューロン。o.u：興奮の位置 0〜1 */
  neuron:(t,o)=>[[-34,-26],[-42,2],[-30,28],[2,-38]].map(([x,y])=>line(`M0 0L${x} ${y}M${x*.7} ${y*.7}L${x*1.1} ${y*.55}`,"#c9862a",6)).join("")+line("M10 0H190","#c9862a",9)+[36,76,116,156].map(x=>rc(x,-9,30,18,8,"#ffeec4","#c9862a",2)).join("")+line("M190 0L206 -16M190 0H210M190 0L206 16","#c9862a",6)+[[206,-16],[212,0],[206,16]].map(([x,y])=>el(x,y,6,6,"#ffd98a","#c9862a",2)).join("")+el(0,0,24,22,"#ffe2ad","#c9862a")+el(0,0,9,9,"#e3d6f8",PURPLE,2.5)+(o.go?(()=>{const u=(t*.6)%1;return `<circle cx="${n(mix(10,200,u))}" cy="0" r="13" fill="${LIT}" stroke="${RED}" stroke-width="3"/>`})():""),
  liver:(t,o)=>`<path d="M-90 -10C-86 -56 -20 -60 30 -48C70 -44 98 -40 92 -24C80 0 40 2 14 22C-14 46 -86 50 -90 -10Z" fill="#c0594a" stroke="#7c2a20" stroke-width="4"/>`+line("M8 -50Q0 -20 14 20","#7c2a20",3)+(o.face===0?"":T(-36,-4,1.5,face(0,0,20))),
  kidney:(t,o)=>`<path d="M10 -58C-50 -62 -58 56 8 58C40 58 34 26 14 14C2 6 2 -8 14 -16C36 -30 40 -56 10 -58Z" fill="#c96a55" stroke="#7c2a20" stroke-width="4"/>`,
  drop:(t,o)=>`<path d="M0 -20C12 -2 15 4 15 9A15 15 0 0 1 -15 9C-15 4 -12 -2 0 -20Z" fill="${o.f||"#8fcdf5"}" stroke="${o.c||BLUE}" stroke-width="3"/>`,
  /* 心臓（向かって左が右心房・右心室）。o.hi で部屋が光る */
  heart:(t,o)=>{const b=1+.025*Math.sin(t*6),R="#ef8b88",V="#93b4e0",h=k=>o.hi&&[].concat(o.hi).includes(k)?LIT:null;return T(0,0,n(b*100)/100,`<path d="M0 118C-96 74 -112 -10 -92 -58C-74 -96 -24 -94 0 -70C24 -94 74 -96 92 -58C112 -10 96 74 0 118Z" fill="#c9524c" stroke="#7c2a20" stroke-width="4"/>`+rc(-76,-66,64,46,18,h("ra")||V,"#7c2a20")+rc(12,-66,64,46,18,h("la")||R,"#7c2a20")+`<path d="M-80 -8H-12V74C-54 56 -78 26 -80 -8Z" fill="${h("rv")||V}" stroke="#7c2a20" stroke-width="3"/><path d="M10 -8H70C68 22 46 46 10 64Z" fill="${h("lv")||R}" stroke="#7c2a20" stroke-width="3"/>`+(o.lb===0?"":text(-44,-36,"右心房",{s:18})+text(44,-36,"左心房",{s:18})+text(-44,22,"右心室",{s:18})+text(40,16,"左心室",{s:17}))+(o.pm?glow(t,-62,-58,12)+el(-62,-58,6,6,RED,"#fff",2):""))},
  /* グラフの軸 */
  ax:(t,o)=>arrow(0,0,0,-(o.h||210),INK,4)+arrow(0,0,o.w||380,0,INK,4),
  rot:(t,o)=>`<g transform="rotate(180)">${text(0,32,o.ch,{s:92})}</g>`,
  sub0:(t,o)=>el(0,0,9,9,o.c||RED,"#fff",3),
  nuc0:()=>el(0,0,92,92,"#efe7fb",PURPLE,5),
  ba:(t,o)=>AN.base(0,0,o.b,o.hi||0,o.z||40),
  hex:()=>`<path d="M0 -20L18 -10V10L0 20L-18 10V-10Z" fill="#ffd98a" stroke="${ORANGE}" stroke-width="3.5"/>`,
  fat:()=>el(0,0,20,18,"#ffe9a8","#c9a02a"),
  prot:()=>line("M-26 8Q-30 -18 -8 -14T10 6T28 -12",PURPLE,15)+line("M-26 8Q-30 -18 -8 -14T10 6T28 -12","#cdbcf0",8),
  /* ネフロン。左上に腎小体、右へ細尿管、右はしに集合管 */
  neph:(t,o)=>line("M352 70V330","#d9b25a",30)+line("M352 70V330","#ffeeb0",22)+(o.cap?line("M30 118H100M186 176V268Q186 290 238 280T292 250V170Q292 150 322 160V310","#f3a9a4",9):"")+line("M160 140H214V250H262V120H350","#d9924a",26)+line("M160 140H214V250H262V120H350","#ffeeb0",18)+el(122,140,52,48,"#dceffb",BLUE,4)+line("M20 118H86M20 164H86",RED,10)+line("M86 118C120 92 150 112 142 130C132 150 100 116 98 138C96 158 146 136 144 156C140 178 104 176 86 164",RED,8),
  uni:()=>Array.from({length:14},(_,i)=>{const a=i*Math.PI/7;return line(`M0 0L${n(Math.cos(a)*23)} ${n(Math.sin(a)*23)}`,"#3c2a55",3)}).join("")+el(0,0,13,12,"#5b4182","#3c2a55"),
  plk:()=>el(0,0,8,6,"#7fb23e","#4f7a1e",2), poi:()=>el(0,0,6,6,"#8b5bd0","#4b2a86",2),
  fish:(t,o)=>`<path d="M-50 0C-20 -34 24 -30 50 0C24 30 -20 34 -50 0ZM46 0L76 -22V22Z" fill="${o.f||"#8fb0a0"}" stroke="#3f5f55" stroke-width="4" stroke-linejoin="round"/>`+(o.dead?line("M-34 -10l10 10m0 -10l-10 10",INK,3):`<circle cx="-28" cy="-5" r="4.5" fill="${INK}"/>`),
  deadfish:()=>T(0,0,.9,P.fish(0,{dead:1,f:"#c9c7c2"})), bass:()=>T(0,0,1.2,P.fish(0,{f:"#7f9a5e"}))+line("M-30 6Q0 -4 48 2","#3f4f2a",5),
  curve:(t,o)=>line(o.d,o.c||RED,o.w||6),
};
const item=(it,t,s)=>{const [k,st,...v]=it;
  const a=Array.isArray(st)?st[0]:st,z=Array.isArray(st)?st[1]:null;let o=a<0?1:seg(s,a);if(z!=null)o*=1-seg(s,z);
  if(k==="mv"){if(a<0)return "";const [x,y]=at(v[0],seg(s,a));return (z!=null&&s>=z+1)?"":g(z!=null?1-seg(s,z):1,T(x,y,1,v[1].map(i=>item(i,t,s)).join("")))}
  if(o<=0)return "";
  switch(k){
    case "e":return g(o,text(v[0],v[1]+(v[3]||40)*.36,v[2],{s:v[3]||40}));
    case "t":return g(o,text(v[0],v[1],v[2],{s:v[3]||20,c:v[4]||INK,a:v[5]}));
    case "g":return g(o,tag(v[0],v[1],v[2],v[3]||INK,v[4]||19));
    case "a":{const u=.35+.65*o;return g(Math.min(1,o*2),arrow(v[0],v[1],mix(v[0],v[2],u),mix(v[1],v[3],u),v[4]||INK,v[5]||5))}
    case "b":return g(o,rc(v[0],v[1],v[2],v[3],16,v[4]||"#fff",v[5]||GRAY));
    case "l":return `<path d="${v[0]}" ${v[3]?"":`pathLength="100" stroke-dasharray="${n(o*100)} 200"`} fill="none" stroke="${v[1]||INK}" stroke-width="${v[2]||5}" stroke-linecap="round" stroke-linejoin="round" ${v[3]?`stroke-dasharray="7 7" opacity="${n(o)}"`:""}/>`;
    case "br":{const h=v[3]*o;return `<rect x="${v[0]}" y="${n(v[1]-h)}" width="${v[2]}" height="${n(h)}" fill="${v[4]||RED}" stroke="${INK}" stroke-width="2"/>`}
    case "x":{const r=(v[2]||60)/2;return g(o,line(`M${v[0]-r} ${v[1]-r}L${v[0]+r} ${v[1]+r}M${v[0]+r} ${v[1]-r}L${v[0]-r} ${v[1]+r}`,"#fff",13)+line(`M${v[0]-r} ${v[1]-r}L${v[0]+r} ${v[1]+r}M${v[0]+r} ${v[1]-r}L${v[0]-r} ${v[1]+r}`,RED,7))}
    case "h":return g(o,glow(t,v[0],v[1],v[2],v[3]));
    case "f":{const N=v[2]||3;return g(o,Array.from({length:N},(_,i)=>{const u=(t*(v[3]||.35)+i/N)%1,[x,y]=at(v[0],u),q=Math.min(1,u*6,(1-u)*6);return g(q,/^#/.test(v[1])?`<circle cx="${n(x)}" cy="${n(y)}" r="${v[4]||7}" fill="${v[1]}" stroke="${INK}" stroke-width="1.5"/>`:text(x,y+(v[4]||20)*.36,v[1],{s:v[4]||20}))}).join(""))}
    case "p":return g(o,T(v[1],v[2],v[3]||1,P[v[0]](t,v[4]||{},s)));
  }
  throw new Error("部品の種類がない："+k)};
ANIME_DRAW.G=(t,s,o)=>bg(o.bg)+o.i.map(i=>item(i,t,s)).join("")+(o.cap?head(o.cap,o.c):"");
AN.P=P;
})();
