/* 年度別の類題で使う図・グラフ・表（SVG）。すべてこのページのために新しくかいたもの */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const bx=s=>esc(s).replace(/【(.{1,2})】/g,"<b class=\"bx\">$1</b>");
const I="#24232b",G="#8a8794",COL=["#2d6cc0","#d6273a","#2f7d5b","#b07a12"];
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.z||14}" fill="${o.c||I}" text-anchor="${o.a||"middle"}" font-weight="${o.w||500}">${esc(s)}</text>`;
const L=(x1,y1,x2,y2,o={})=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c||I}" stroke-width="${o.w||1.5}"${o.d?` stroke-dasharray="${o.d}"`:""}${o.m?` marker-end="url(#ya)"`:""}/>`;
const R=(x,y,w,h,f="#fff",s=I,r=0,sw=1.5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const C=(x,y,r,f="#fff",s=I,sw=1.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
const P=(d,f="none",s=I,w=1.5,x="")=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" ${x}/>`;
const poly=(p,f,s=I)=>P("M"+p.map(q=>q.join(" ")).join("L")+"Z",f,s,1.2);
const svg=(w,h,b,cap,wide)=>`<figure class="fig${wide?" wide":""}"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(cap.replace(/[【】]/g,""))}"><defs><marker id="ya" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="${I}"/></marker></defs>${b}</svg><figcaption>${bx(cap)}</figcaption></figure>`;
/* 表。1列目は見出し */
const tb=(cap,h,rows)=>`<figure class="fig tbl"><figcaption>${esc(cap)}</figcaption><div class="scroll"><table><tr>${h.map(x=>`<th>${esc(x)}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map((x,i)=>i?`<td>${bx(x)}</td>`:`<th>${bx(x)}</th>`).join("")}</tr>`).join("")}</table></div></figure>`;
const frame=(W,H,l,b,yt,Y,yl,xl)=>yt.map(v=>L(l,Y(v),W-14,Y(v),{c:"#e2dfd8",w:1})+T(l-7,Y(v)+5,v,{a:"end",z:13})).join("")+L(l,28,l,H-b)+L(l,H-b,W-14,H-b)+T(6,17,yl,{a:"start",z:13})+(xl?T((l+W)/2,H-6,xl,{z:13}):"");
/* 棒グラフ */
function bar(cap,{cats,ser,yt,yl,xl="",val=true}){const W=440,H=280,l=52,b=ser.length>1||xl?62:44,mx=yt[yt.length-1],Y=v=>H-b-(H-b-46)*v/mx,g=(W-14-l)/cats.length,w=Math.min(46,g*.72/ser.length);
  let s=frame(W,H,l,b,yt,Y,yl,ser.length>1?"":xl);
  cats.forEach((c,i)=>{const x0=l+g*(i+.5)-w*ser.length/2;s+=T(l+g*(i+.5),H-b+19,c,{z:13});ser.forEach((r,k)=>{const v=r.v[i];s+=R(x0+k*w,Y(v),w-2,Y(0)-Y(v),COL[k],COL[k],0,1)+(val?T(x0+k*w+w/2-1,Y(v)-5,v,{z:12}):"")})});
  if(ser.length>1)ser.forEach((r,k)=>{const x=l+20+k*190;s+=R(x,H-26,14,14,COL[k],COL[k])+T(x+20,H-14,r.n,{a:"start",z:13})});
  return svg(W,H,s,cap)}
/* 折れ線・曲線グラフ。p は [x,y] の並び */
function line(cap,{ser,xt,yt,yl,xl,extra,smooth,xn}){const W=440,H=280,l=56,b=46,x0=xt[0],x1=xt[xt.length-1],y0=yt[0],y1=yt[yt.length-1],X=v=>l+(W-24-l)*(v-x0)/(x1-x0),Y=v=>H-b-(H-b-36)*(v-y0)/(y1-y0);
  let s=frame(W,H,l,b,yt,Y,yl,xl)+xt.map((v,i)=>L(X(v),H-b,X(v),H-b+5)+T(X(v),H-b+19,xn?xn[i]:v,{z:13})).join("");
  ser.forEach((r,k)=>{const q=r.p.map(a=>[X(a[0]),Y(a[1])]);let d="M"+q[0].join(" ");for(let i=1;i<q.length;i++){if(smooth){const m=(q[i-1][0]+q[i][0])/2;d+=`C${m} ${q[i-1][1]} ${m} ${q[i][1]} ${q[i].join(" ")}`}else d+="L"+q[i].join(" ")}
    s+=P(d,"none",COL[k],2.6,r.d?'stroke-dasharray="7 5"':"");if(!smooth&&!r.nd)s+=q.map(a=>C(a[0],a[1],3.6,COL[k],COL[k])).join("");
    if(r.n)s+=T(X(r.at[0]),Y(r.at[1]),r.n,{c:COL[k],w:900,z:15})});
  (extra||[]).forEach(e=>{if(e.v!=null)s+=L(X(e.v),36,X(e.v),H-b,{c:G,d:"4 4"})+T(X(e.v),32,e.n,{z:14,w:900});else s+=T(X(e.x),Y(e.y),e.n,{z:14,w:900})});
  return svg(W,H,s,cap)}
/* 箱と矢印の図 n:{名前:[x,y,文字,色]}  e:[[から,まで,文字,点線,ずらす]] */
function flow(cap,w,h,n,e){const B={};let s="";for(const k in n){const [x,y,t]=n[k],ls=t.split("\n"),bw=n[k][4]||Math.max(...ls.map(a=>[...a].length))*15+18,bh=ls.length*18+14;B[k]={x,y,bw,bh,ls,c:n[k][3]||"#fff"}}
  const edge=(p,q,sh)=>{const dx=q.x-p.x,dy=q.y-p.y,t=Math.min(dx?(p.bw/2+3)/Math.abs(dx):9,dy?(p.bh/2+3)/Math.abs(dy):9);return [p.x+dx*t+sh[0],p.y+dy*t+sh[1]]};
  (e||[]).forEach(([a,b,t,d,sh,lo=[0,0]])=>{const o=sh||[0,0],p=edge(B[a],B[b],o),q=edge(B[b],B[a],o);s+=L(p[0],p[1],q[0],q[1],{m:1,w:2,d:d?"6 4":0});if(t){const v=Math.abs(q[0]-p[0])<40;s+=T((p[0]+q[0])/2+(v?8:0)+lo[0],(p[1]+q[1])/2+(v?5:-8)+lo[1],t,{z:13,a:v?"start":"middle",c:"#2d6cc0",w:700})}});
  for(const k in B){const b=B[k];s+=R(b.x-b.bw/2,b.y-b.bh/2,b.bw,b.bh,b.c,I,7);b.ls.forEach((t,i)=>s+=T(b.x,b.y-b.bh/2+21+i*18,t,{w:700}))}
  return svg(w,h,s,cap)}
/* 細胞周期の輪 parts:[[名前,時間]] */
function ring(cap,parts){const tot=parts.reduce((a,p)=>a+p[1],0),cx=170,cy=136,r=100,q=58,f=["#dcecf7","#fde9ea","#e6f4ec","#fbf1dc"];let a=-Math.PI/2,s="";const pt=(r,a)=>[(cx+r*Math.cos(a)).toFixed(1),(cy+r*Math.sin(a)).toFixed(1)].join(" ");
  parts.forEach((p,i)=>{const b=a+2*Math.PI*p[1]/tot,g=b-a>Math.PI?1:0,m=(a+b)/2;s+=P(`M${pt(r,a)}A${r} ${r} 0 ${g} 1 ${pt(r,b)}L${pt(q,b)}A${q} ${q} 0 ${g} 0 ${pt(q,a)}Z`,f[i%4]);const sm=b-a<.5,[x,y]=pt(sm?122:79,m).split(" ");s+=T(+x,+y+5,p[0],{w:900,z:sm?14:15});a=b});
  return svg(340,250,s+T(cx,cy-2,"細胞周期",{w:700})+P(`M${cx-24} ${cy+16}h44`,"none",I,1.8,'marker-end="url(#ya)"'),cap)}
/* 細胞あたりのDNA量と細胞数 */
const hist=(cap,n=["X","Y","Z"])=>svg(400,240,P("M60 200L88 200C108 198 112 60 128 60C144 60 146 168 166 170L236 172C256 170 258 112 274 112C290 112 296 198 312 200Z","#dcecf7","#2d6cc0",2)+L(60,30,60,200)+L(60,200,380,200)+T(128,219,"1")+T(274,219,"2")+T(60,219,"0")+T(220,236,"細胞1個あたりのDNA量（相対値）",{z:13})+T(6,20,"細胞の数",{a:"start",z:13})+T(128,50,n[0],{w:900,z:16})+T(201,158,n[1],{w:900,z:16})+T(274,102,n[2],{w:900,z:16}),cap);
/* DNAの部品 ○リン酸 ⬠糖 ▭塩基 */
const ph=(x,y)=>C(x,y,8,"#fbf1dc"),su=(x,y)=>poly([[x,y-10],[x+10,y-2],[x+6,y+9],[x-6,y+9],[x-10,y-2]],"#dcecf7"),ba=(x,y,w=26)=>R(x,y-6,w,12,"#fde9ea");
function strand(x,y,n,dir,ord="ps",w=26){let s="";for(let i=0;i<n;i++){const yy=y+i*46;s+=L(x,yy,x,yy+(i<n-1?46:22));const a=ord==="ps";s+=L(x,yy+(a?22:0),x+dir*20,yy+(a?22:0));s+=ba(dir>0?x+16:x-16-w,yy+(a?22:0),w)+(a?ph(x,yy)+su(x,yy+22):su(x,yy+22)+ph(x,yy))}return s}
const dnaN=cap=>svg(300,210,strand(80,24,4,1,"ps",46)+strand(220,24,4,-1,"ps",46)+T(20,204,"",{}),cap);
function dna4(cap){const lab=(x,t)=>T(x,170,t,{w:900,z:16});let s="";
  s+=strand(24,20,3,1,"ps",18)+strand(96,20,3,-1,"ps",18)+lab(60,"①");                       /* 正しい形 */
  s+=strand(134,20,3,1,"sp",18)+strand(206,20,3,-1,"sp",18)+lab(170,"②");           /* 塩基がリン酸につく */
  s+=strand(262,20,3,1)+lab(280,"③");                                         /* 1本鎖 */
  s+=strand(368,20,3,-1)+strand(392,20,3,1)+lab(380,"④");                     /* 塩基が外 */
  return svg(440,180,s,cap)}
/* 心臓（正面から見た図） */
const heart=(cap,n)=>svg(400,280,P("M110 70C90 150 130 225 205 255C280 225 310 150 290 70Z","#fff","#24232b",2)+P("M122 82H192V136H120Z","#dcecf7")+P("M208 82H278V136H208Z","#fde9ea")+P("M124 146H192V226C158 206 134 180 124 146Z","#dcecf7")+P("M208 146H262C254 178 236 204 208 218Z","#fde9ea")+
  L(145,24,145,80,{w:2,m:1})+T(98,24,"大静脈",{z:13})+L(180,150,180,24,{w:2,m:1})+T(186,20,"肺動脈",{z:13,a:"start"})+L(330,104,282,104,{w:2,m:1})+T(362,108,"肺静脈",{z:13})+L(226,150,226,40,{w:2,m:1})+T(236,44,"大動脈",{z:13,a:"start"})+
  T(150,115,n[0],{w:900})+T(156,176,n[1],{w:900})+T(248,115,n[2],{w:900})+T(232,176,n[3],{w:900})+T(60,262,"右（本人の右）",{z:12})+T(346,262,"左（本人の左）",{z:12}),cap);
/* ネフロン */
const neph=cap=>svg(440,240,P("M14 46H70C86 46 84 30 98 32C112 34 108 50 96 52C82 55 84 72 98 72C114 72 128 62 122 48C120 40 130 28 146 28H420","none","#d6273a",5)+
  P("M58 58C58 88 78 100 100 100C124 100 146 88 146 58","none","#b07a12",4)+P("M100 101V180H340V120H380","none","#b07a12",7)+P("M380 60V210","none","#b07a12",9)+L(380,208,380,232,{m:1,w:2})+
  T(30,34,"動脈",{z:13})+T(98,18,"糸球体",{z:13})+T(4,108,"ボーマンのう",{z:13,a:"start"})+T(220,204,"細尿管",{z:13})+T(390,108,"集合管",{z:13,a:"start"}).replace(/x="390"/,'x="391"')+T(300,20,"毛細血管",{z:13})+
  L(100,76,100,96,{w:2,m:1,c:"#2d6cc0"})+T(160,92,"P",{w:900,z:16,c:"#2d6cc0"})+L(152,87,108,87,{c:G,w:1})+L(240,174,240,36,{w:2,m:1,c:"#2d6cc0"})+T(256,110,"Q",{w:900,z:16,c:"#2d6cc0"}),cap);
/* 気候とバイオーム（おおよその範囲） */
function biome(cap,marks=[],hide=[]){const X=t=>58+(t+15)*8,Y=p=>262-p*.05,q=a=>a.map(([t,p])=>[X(t),Y(p)]);let s="";
  [["ツンドラ","#e8eef5",[[-15,0],[-5,0],[-5,900],[-15,200]],-10,180],["砂漠","#f6ecd2",[[-5,0],[30,0],[30,450],[19,350],[-5,150]],24,190],["ステップ","#f3e3b0",[[-5,150],[19,350],[19,600],[13,500],[5,500],[-5,300]],8.5,385],["サバンナ","#efd58a",[[19,350],[30,450],[30,1300],[20,1100],[19,600]],25,720],["硬葉樹林","#dfe3a8",[[13,500],[19,600],[20,1100],[13,1000]],16.5,740],["針葉樹林","#bcd8cf",[[-5,300],[5,500],[5,1900],[-5,900]],0,850],["夏緑樹林","#cfe8b8",[[5,500],[13,500],[13,2700],[5,1900]],9,1300],["照葉樹林","#a9d39a",[[13,1000],[20,1100],[20,3400],[13,2700]],16.5,2000],["亜熱帯多雨林","#8fc6a0",[[20,1800],[25,2400],[25,3900],[20,3400]],22.5,2900],["熱帯多雨林","#6fb58a",[[25,2400],[30,2600],[30,4400],[25,3900]],27.5,3250],["雨緑樹林","#c9d98a",[[20,1100],[30,1300],[30,2600],[25,2400],[20,1800]],25.5,1750]].forEach(([n,c,p,t,v])=>{s+=poly(q(p),c);const m=hide.find(h=>h[0]===n),tx=m?m[1]:n,z=m?16:n==="亜熱帯多雨林"||n==="熱帯多雨林"?10:11;
    if(!m&&n==="亜熱帯多雨林")s+=T(X(t),Y(v)-4,"亜熱帯",{z})+T(X(t),Y(v)+8,"多雨林",{z});else if(!m&&n==="熱帯多雨林")s+=T(X(t),Y(v)-4,"熱帯",{z})+T(X(t),Y(v)+8,"多雨林",{z});else s+=T(X(t),Y(v)+4,tx,{z,w:m?900:700})});
  s+=[0,1000,2000,3000,4000].map(v=>T(52,Y(v)+5,v,{a:"end",z:12})).join("")+[-10,0,10,20,30].map(v=>T(X(v),280,v,{z:12})).join("")+L(58,30,58,262)+L(58,262,430,262)+T(4,18,"年降水量（mm）",{a:"start",z:13})+T(240,297,"年平均気温（℃）",{z:13});
  marks.forEach(([n,t,p])=>s+=C(X(t),Y(p),5,"#d6273a","#fff")+T(X(t)+13,Y(p)-6,n,{w:900,z:16,c:"#d6273a"}));return svg(440,302,s,cap)}
/* 日本のバイオームと標高（模式図） */
function japan(cap,n){const X=t=>50+(t-28)*20.5,Y=m=>240-m*.062;let s="";[["#fff",3300,3300,3300,3300],["#d9cfe6",2900,2500,1700,1300],["#bcd8cf",2300,1700,700,0],["#cfe8b8",1500,800,0,0],["#a9d39a",300,0,0,0]];
  const lim=[["#eee6f5",[[28,3300],[46,3300],[46,1400],[28,3100]]],["#bcd8cf",[[28,3100],[46,1400],[46,0],[42.5,0],[28,2300]]],["#cfe8b8",[[28,2300],[42.5,0],[38,0],[28,1200]]],["#a9d39a",[[28,1200],[38,0],[31,0],[28,300]]],["#7fc29a",[[28,300],[31,0],[28,0]]]];
  lim.forEach(([c,p])=>s+=poly(p.map(([t,m])=>[X(t),Y(m)]),c));
  s+=T(X(40),Y(2700),n[0],{w:900})+T(X(40),Y(1150),n[1],{w:900})+T(X(34.5),Y(720),n[2],{w:900})+T(X(31.3),Y(350),n[3],{w:900})+L(X(28.8),Y(80),X(28.8),256)+T(X(28.8)+4,270,n[4],{w:900,a:"start",z:13});
  s+=[0,1000,2000,3000].map(v=>T(44,Y(v)+5,v,{a:"end",z:12})).join("")+[30,35,40,45].map(v=>T(X(v),256,v+"°",{z:12})).join("")+T(4,18,"標高（m）",{a:"start",z:13})+T(320,274,"緯度（北緯）",{z:13});return svg(440,282,s,cap)}
/* 生態ピラミッド rows：上から [文字,幅] */
const pyr=(cap,rows)=>svg(400,rows.length*42+16,rows.map(([t,w],i)=>R(200-w/2,8+i*42,w,38,["#fde9ea","#fbf1dc","#dcecf7","#e6f4ec"][i+4-rows.length])+T(200,32+i*42,t,{w:700})).join(""),cap);
/* 系統樹 tips：下から枝分かれする順。marks[i]：i番目の枝分かれの後の幹につく特徴 */
function tree(cap,tips,marks){const n=tips.length,x0=40,dx=(400-x0*2)/(n-1);let s="";const bx=i=>x0+dx*(n-1)*(i+1)/n*.0+40+i*dx*.62,by=i=>232-(i+1)*42*3/Math.max(3,n-1);
  const tx=i=>i===0?30:30+i*(340/(n-1)),b=i=>[110+i*(220/(n-1)),226-(i+1)*(150/(n-1))];
  s+=L(90,250,b(0)[0],b(0)[1],{w:3});for(let i=0;i<n-1;i++){const p=b(i);s+=L(p[0],p[1],tx(i)+10,46,{w:3});const e=i<n-2?b(i+1):[tx(n-1),46];s+=L(p[0],p[1],e[0],e[1],{w:3})}
  tips.forEach((t,i)=>s+=T(tx(i)+(i<n-1?10:0),34,t,{w:700}));
  marks.forEach((m,i)=>{if(!m)return;const p=i?b(i-1):[90,250],q=b(i),x=(p[0]+q[0])/2,y=(p[1]+q[1])/2;s+=C(x,y,6,"#d6273a")+T(x+13,y+9,m,{a:"start",z:13,w:700,c:"#d6273a"})});
  return svg(420,262,s+T(82,258,"共通の祖先",{a:"end",z:12}).replace('x="82"','x="78"'),cap)}
/* 試験管 [[上の文字,泡(0/1),下の文字]] */
const tubes=(cap,a)=>svg(a.length*140+10,210,a.map(([t,f,d],i)=>{const x=i*140+75;let s=P(`M${x-22} 34V130A22 22 0 0 0 ${x+22} 130V34`,"#fff")+P(`M${x-21} 80V130A21 21 0 0 0 ${x+21} 130V80Z`,"#dcecf7","#dcecf7");if(f)[[-9,96],[6,84],[-4,72],[10,104],[0,112],[-12,80]].forEach(p=>s+=C(x+p[0],p[1],4));s+=R(x-10,132,20,10,"#c98b5b");return s+T(x,22,t,{w:900,z:16})+d.split("\n").map((v,k)=>T(x,172+k*17,v,{z:12.5})).join("")}).join(""),cap);
/* 森林の層 */
function forest(cap,n){let s="";const tr=(x,h,r,c)=>L(x,220,x,220-h+r,{w:5,c:"#8b6a45"})+C(x,220-h+r,r,c,"#4d7d57");[70,150,232].forEach(x=>s+=tr(x,180,42,"#a9d39a"));[108,196].forEach(x=>s+=tr(x,104,22,"#bfe0a8"));[52,132,170,250].forEach(x=>s+=tr(x,50,13,"#cfe8b8"));for(let x=36;x<275;x+=17)s+=P(`M${x} 220l-4 -12M${x} 220l4 -13`,"none","#4d7d57",2);
  s+=L(24,220,284,220,{w:2});[[60,n[0]],[128,n[1]],[180,n[2]],[214,n[3]]].forEach(([y,t])=>s+=L(290,y,306,y,{c:G})+T(312,y+5,t,{a:"start",w:700}));return svg(420,236,s,cap)}
module.exports={tb,bar,line,flow,ring,hist,dnaN,dna4,heart,neph,biome,japan,pyr,tree,tubes,forest};
