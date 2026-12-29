/* 第10講　細胞分裂（コピーして、分ける）と、発展の減数分裂
   図の細胞は染色体が4本（長い2本1組・短い2本1組）。赤＝母から、青＝父から */
(()=>{
const {INK,RED,BLUE,GREEN,PURPLE,GRAY,mix,n,ease,clamp,seg,bg,g,text,tag,head,line,arrow}=AN;
const D=ANIME_DRAW, R="#d2455f", B="#2f6fc4", BROWN="#8a5200";
const CH=[[26,R],[26,B],[15,R],[15,B]]; /* 長さの半分と色 */
const pt=(a,b)=>n(a)+" "+n(b);
/* 染色分体1本。bend：動く向きへのまがり */
const stick=(x,y,L,c,o={})=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${n(o.a||0)})">`+[["#fff",5],[c,0]].map(([k,w])=>line(`M${n(-(o.b||0))} ${-L}Q${n(o.b||0)} 0 ${n(-(o.b||0))} ${L}`,k,(o.w||9)+w)).join("")+`</g>`;
/* 染色体。sep：2本の間のはなれ具合（左右）。a：回す角度 */
const chrom=(x,y,L,c,sep=0,a=0)=>{const r=a*Math.PI/180,d=4.5+sep,far=clamp(sep/20);
  return [-1,1].map(q=>stick(x+q*d*Math.cos(r),y+q*d*Math.sin(r),L,c,{a,b:q*mix(-3.5,7,far)})).join("")+(sep<3?`<circle cx="${n(x)}" cy="${n(y)}" r="4.5" fill="${INK}"/>`:"")};
/* 細い糸 → 太い染色体。c：0＝糸、1＝染色体　cp：コピーの進み具合 */
const thread=(x,y,L,col,c,cp,t,i,k=1)=>{const N=26,A=[],w=mix(3.2,9,c);
  for(let j=0;j<=N;j++){const u=j/N-.5;const X=u*L*3.4*k,Y=(15*Math.sin(u*17+i*1.7+t*.8)+7*Math.sin(u*31+i))*k;A.push([mix(X,0,c),mix(Y,u*2*L,c)])}
  const p=(q,m)=>{const M=Math.max(1,Math.round(m*N));return "M"+A.slice(0,M+1).map(([a,b],j)=>pt(x+a+q*mix(0,4.5+3*Math.abs(j/N-.5)*2,c),y+b+q*mix(3.6*k,0,c))).join("L")};
  if(cp<=0)return line(p(0,1),col,w*k);
  return line(p(-1,1),col,w*k)+line(p(1,cp),col,w*k)+(cp<1?`<circle cx="${n(x+A[Math.round(cp*N)][0])}" cy="${n(y+A[Math.round(cp*N)][1])}" r="${n(9*k)}" fill="#ffd34d" stroke="${INK}" stroke-width="2"/>`:"")};
/* 細胞：重なっただ円を1つの形に見せる */
const blob=E=>E.map(([x,y,a,b])=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}" fill="#fff0de" stroke="#eda66b" stroke-width="8"/>`).join("")+E.map(([x,y,a,b])=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}" fill="#fff0de"/>`).join("");
const nuc=(x,y,r,o=1)=>g(o,`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="#ece2fb" stroke="${PURPLE}" stroke-width="4"/>`);
const spin=(px,py,x,y,o)=>g(clamp(o),line(`M${pt(px,py)}L${pt(x,y)}`,"#8b9aa8",2));
const pole=(x,y,o)=>g(clamp(o),`<circle cx="${n(x)}" cy="${n(y)}" r="6" fill="#5f6f7e"/>`);

/* 体細胞分裂　s 0-1：前期　1-2：中期　2-3：後期　3-4：終期 */
const P0=[[206,148],[272,152],[212,216],[270,218]],PM=[[240,110],[240,172],[240,222],[240,262]];
const mit=(t,s)=>{
  const c=seg(s,0),al=seg(s,1),sp=seg(s,2),fi=seg(s,3),px=mix(108,86,sp),so=Math.min(c,1-fi*3)*.9,cx=mix(0,112,fi);
  let x=blob(fi>0?[[240-cx,180,mix(182,100,fi),112],[240+cx,180,mix(182,100,fi),112]]:[[240,180,mix(156,182,sp),mix(122,112,sp)]]);
  x+=nuc(240,180,84,1-c*1.15)+pole(px,180,so)+pole(480-px,180,so);
  if(fi>0)x+=nuc(128,180,62,fi)+nuc(352,180,62,fi);
  CH.forEach(([L,col],i)=>{const X=mix(P0[i][0],PM[i][0],al),Y=mix(P0[i][1],PM[i][1],al);
    if(c<1){x+=thread(X,Y,L*.86,col,c,1,t,i,mix(.62,1,c));return}
    const f=[[112,152],[146,160],[118,208],[146,206]][i];
    if(al>.4){x+=spin(px,180,X-sp*88,Y,so)+spin(480-px,180,X+sp*88,Y,so)}
    if(fi>0)[0,1].forEach(q=>{const fx=mix(240+(q?1:-1)*92.5,f[0]+q*224,fi),fy=mix(Y,f[1],fi);x+=fi<.6?stick(fx,fy,L,col,{b:(q?7:-7)*(1-fi),w:9}):thread(fx,fy,L*.7,col,1-(fi-.6)/.4,0,t,i,mix(.5,1,1-(fi-.6)/.4))});
    else x+=chrom(X,Y,L,col,sp*88)});
  return x};
D.u10_mit=(t,s,o)=>bg()+mit(t,s)+(o.mid?line("M240 62V298",GRAY,2,'stroke-dasharray="6 7"')+tag(240,318,"まん中（赤道面）",INK,18):"")+(o.lb?g(clamp(s*3-o.lb[2]),tag(o.lb[0],o.lb[1],o.lb[3],INK,18)):"")+head(o.cap,o.c||RED);

/* 時期の4こま　s i→i+1：順に出る */
D.u10_four=(t,s,o)=>bg()+head(o.cap)+[["前期","見えてくる",.95],["中期","まん中",2],["後期","はなれる",2.75],["終期","2つに",4]].map(([a,b,m],i)=>{const x=8+(i%2)*236,y=50+Math.floor(i/2)*146;
  return g(.12+.88*seg(s,i),`<rect x="${x}" y="${y}" width="228" height="140" rx="16" fill="#fff" stroke="${s>i&&s<=i+1?RED:"#d8d0c4"}" stroke-width="${s>i&&s<=i+1?5:3}"/><g transform="translate(${x-(i===3?1:12)} ${y-6}) scale(${i===3?.33:.36} .42)">${mit(t,m)}</g>`+text(x+184,y+58,a,{s:24,c:RED})+text(x+(i===3?178:180),y+92,b,{s:17}))}).join("");

/* 1個が2個に　m："ok"そのまま　"half"：分けただけ　"copy"：s 0-1でコピー、1-2で分ける　o.eq：同じDNA */
D.u10_split=(t,s,o)=>{
  const k=o.m==="copy"?seg(s,1):seg(s,0),cp=o.m==="copy"?seg(s,0):0,d=mix(0,112,k);
  let x=bg()+blob(k>0?[[240-d,186,mix(130,96,k),104],[240+d,186,mix(130,96,k),104]]:[[240,186,130,104]]);
  if(o.m==="ok")x+=nuc(240-d,186,44)+(k>0?nuc(240+d,186,44):"");
  if(o.m!=="ok")CH.forEach(([L,c],i)=>{const X=[190,222,258,290][i],Y=186+(i%2?-10:10);
    if(o.m==="half"){const q=i===0||i===3?-1:1;x+=stick(mix(X,240+q*112+(i<2?-22:22),k),Y,L,c)}
    else [-1,1].forEach(q=>{if(q<0||cp>0)x+=g(q<0?1:cp,stick(mix(X+q*6*cp,240+q*112+[-48,-16,18,48][i],k),Y,L,c))})});
  if(o.m==="half")x+=g(clamp(k*3-2),tag(128,316,"半分しかない",RED,19)+tag(352,316,"半分しかない",RED,19));
  if(o.m==="copy")x+=k>0?g(clamp(k*3-2),tag(128,316,"4本",GREEN,19)+tag(352,316,"4本",GREEN,19)):g(cp,tag(240,316,"コピーして、2本ずつ",GREEN,19));
  return x+head(o.cap,o.c)};

/* 細胞周期の輪　s 0-1：G₁期　1-2：S期　2-3：G₂期　3-4：分裂期 */
D.u10_ring=(t,s,o)=>{
  const P=[["G₁期",.32,"#7fb3d5","準備"],["S期",.27,"#e5533c","コピー"],["G₂期",.23,"#e8a33d","分裂の準備"],["分裂期",.18,"#2f9e44","分ける"]],C=[152,190],r=86;
  const at=(a,q)=>[C[0]+q*Math.sin(a*2*Math.PI),C[1]-q*Math.cos(a*2*Math.PI)];let a=0,x=bg()+head(o.cap,o.c),pos=0;
  P.forEach(([nm,w,c],i)=>{const b=a+w,on=s>i&&s<=i+1||o.on&&o.on.includes(i),p=at(a+.006,r),q=at(b-.006,r),m=at((a+b)/2,r);
    x+=`<path d="M${pt(...p)}A${r} ${r} 0 ${w>.5?1:0} 1 ${pt(...q)}" fill="none" stroke="${c}" stroke-width="${on?50:36}" opacity="${on||o.all?1:.42}"/>`+text(m[0],m[1]+7,nm,{s:nm.length>2?18:20,c:"#17161a"});
    if(s>=i&&s<=i+1)pos=mix(a,b,s-i);a=b});
  const h=at(pos,r+38);if(!o.on)x+=`<circle cx="${n(h[0])}" cy="${n(h[1])}" r="9" fill="${INK}"/>`;
  x+=text(152,184,"細胞",{s:20})+text(152,208,"周期",{s:20});
  /* 右：そのときの染色体 */
  x+=`<rect x="288" y="64" width="180" height="252" rx="18" fill="#fff" stroke="#d8d0c4" stroke-width="3"/>`;
  if(o.inter)return x+text(378,120,"間期",{s:30,c:PURPLE})+text(378,162,"分裂していない",{s:19})+text(378,190,"ときのこと",{s:19})+text(378,240,"G₁期・S期・G₂期",{s:19})+g(.5+.5*Math.sin(t*4),tag(378,284,"この中でコピー",RED,18));
  const i=Math.min(3,Math.max(0,Math.ceil(s)-1)),cp=clamp(s-1);
  x+=text(378,104,P[i][0],{s:28,c:i===1?RED:INK})+text(378,134,P[i][3],{s:21});
  if(s<=3)x+=thread(378,214,30,R,0,cp,t,0,1.35)+text(378,296,cp<=0?"1本":cp<1?"コピー中":"2本（同じもの）",{s:19,c:cp>=1?GREEN:INK});
  else{const k=ease(s-3);x+=chrom(378,214,34,R,k*44)+text(378,296,k>.6?"分かれた":"2本を分ける",{s:19,c:GREEN})}
  return x};

/* 核の中を大きく　s 0→1：コピー　o.bar：DNAの量 */
D.u10_nuc=(t,s,o)=>{
  const cp=seg(s,0),X=o.bar?168:240;let x=bg("#fff0de")+nuc(X,190,134)+head(o.cap,o.c||PURPLE)+tag(X,72,"核の中",PURPLE,18);
  [[-46,-52],[44,-30],[-34,24],[36,62]].forEach(([a,b],i)=>{x+=thread(X+a,190+b,CH[i][0],CH[i][1],0,cp,t,i,1.02)});
  if(o.bar){const h=mix(80,160,seg(s,1));x+=line("M344 300H462",INK,4)+`<rect x="366" y="${n(300-h)}" width="74" height="${n(h)}" fill="#e5533c"/>`+line("M352 220H454",GRAY,2,'stroke-dasharray="5 6"')+text(403,n(290-h)*1,seg(s,1)>.9?"2":seg(s,1)<=0?"1":"",{s:28,c:RED})+tag(403,82,"DNAの量",INK,18)}
  else if(cp>=1)x+=g(1,tag(240,316,"同じものが2本ずつ、くっついている",GREEN,18));
  return x};

/* 染色体を大きく */
D.u10_x=(t,s,o)=>{const k=seg(s,0);
  return bg()+head(o.cap,o.c||RED)+`<g transform="translate(240 186) scale(2.7)">${chrom(0,0,34,R,0)}</g>`+
    g(k,tag(110,126,"もとの1本",INK,19)+arrow(168,132,212,142,INK,4)+tag(372,126,"コピー",GREEN,19)+arrow(332,132,268,142,GREEN,4)+tag(384,196,"ここで、くっつく",INK,18)+arrow(304,190,258,186,INK,4)+tag(240,316,"コピーは、S期で終わっている",RED,19))};

/* ---------- 発展：減数分裂 ---------- */
/* 数の足し算　o.n：卵・精子の本数 */
D.u10_num=(t,s,o)=>{const k=seg(s,0),ok=o.n===23,Y=170;
  const egg=(x,c,a)=>`<circle cx="${n(x)}" cy="${Y}" r="50" fill="#fff" stroke="${c}" stroke-width="5"/>`+text(x,Y+8,o.n+"本",{s:26,c})+text(x,Y+80,a,{s:21,c});
  const sp=line(`M250 ${Y}`+[1,2,3,4,5].map(j=>`L${250+j*7} ${n(Y+j*1.6*Math.sin(j*1.5+t*6))}`).join(""),B,5);
  return bg()+head(o.cap,o.c)+`<g transform="translate(${o.solo?100:0} 0)">${egg(66,R,"卵")+text(133,Y+12,"＋",{s:30})+sp+egg(200,B,"精子")}</g>`+
    g(k,arrow(292,Y,326,Y,INK,6)+`<circle cx="396" cy="${Y}" r="64" fill="${ok?"#e8f5ec":"#fdecec"}" stroke="${ok?GREEN:RED}" stroke-width="6"/>`+text(396,Y+10,o.n*2+"本",{s:32,c:ok?GREEN:RED})+text(396,Y+98,ok?"もとと同じ数":"多すぎる！",{s:21,c:ok?GREEN:RED}))+tag(240,314,"人のからだの細胞は、46本",INK,18)};

/* 2本で1組　s 0-1：長い組　1-2：短い組　2-3：父と母 */
D.u10_pair=(t,s,o)=>{const bx=(x,k,a)=>g(k,`<rect x="${x}" y="88" width="176" height="156" rx="18" fill="#fff" stroke="${GRAY}" stroke-width="3" stroke-dasharray="8 6"/>`+text(x+88,232,a,{s:19}));
  const S=(x,L,c)=>`<g transform="translate(${x} 150) scale(1.35)">${stick(0,0,L,c)}</g>`;
  return bg()+head(o.cap)+bx(50,seg(s,0),"1組")+bx(254,seg(s,1),"1組")+S(108,30,R)+S(168,30,B)+S(312,18,R)+S(372,18,B)+
    g(seg(s,2),tag(130,284,"赤：母から",R,20)+tag(350,284,"青：父から",B,20))};

/* 減数分裂　s 0-1：コピー　1-2：太くなってペアになる　2-3：ペアでならぶ　3-4：ペアが分かれる　4-5：2個の細胞　5-6：ならび直す　6-7：2本がはなれる　7-8：4個の細胞 */
D.u10_mei=(t,s,o)=>{
  const k=[0,1,2,3,4,5,6,7].map(i=>seg(s,i)),bx=mix(0,116,k[4]);
  let E=k[4]<=0?[[240,184,mix(152,182,k[3]),mix(120,112,k[3])]]:[-1,1].flatMap(q=>k[7]<=0?[[240+q*bx,184,mix(182,100,k[4]),mix(112,116,Math.max(k[4],k[6]))]]:[-1,1].map(v=>[240+q*116,184+v*mix(0,66,k[7]),mix(100,86,k[7]),mix(116,58,k[7])]));
  let x=bg()+blob(E)+nuc(240,184,84,1-k[1]*1.2);
  const a0=[[204,152],[274,166],[214,216],[270,214]],a1=[[222,140],[256,140],[256,222],[222,222]],a2=[[225,136],[255,136],[255,226],[225,226]],side=[-1,1,1,-1];
  const s1=Math.min(k[2],1-k[4]),s2=Math.min(k[5],1-k[7]);
  CH.forEach(([L,c],i)=>{let X=mix(mix(a0[i][0],a1[i][0],k[1]),a2[i][0],k[2]),Y=mix(mix(a0[i][1],a1[i][1],k[1]),a2[i][1],k[2]);
    if(k[1]<1){x+=thread(X,Y,L*.86,c,k[1],k[0],t,i,mix(.62,1,k[1]));return}
    const q=side[i];X+=q*k[3]*95;const h=240+q*116,lng=i<2?-34:34;
    X=mix(X,h+lng*.75,k[4]);Y=mix(Y,184,k[4]);X=mix(X,h+lng,k[5]);
    if(k[2]>.4&&k[4]<1)x+=spin(q<0?mix(108,80,k[3]):mix(372,400,k[3]),184,X,Y,s1);
    if(k[5]>.4&&k[7]<1)[-1,1].forEach(v=>{x+=spin(h,184+v*96,X,184+v*k[6]*56,s2)});
    if(k[7]>0)[-1,1].forEach(v=>{const w=1-k[7];x+=stick(X*1-(lng*.25*k[7]),184+v*mix(60.5,66,k[7]),L,c,{a:90*w,b:v*7*w})});
    else x+=chrom(X,Y,L,c,k[6]*56,90*k[5])});
  if(o.pair)x+=g(clamp(k[1]*3-2),[[140,46],[222,34]].map(([y,h])=>`<rect x="198" y="${y-h}" width="84" height="${h*2}" rx="14" fill="none" stroke="${GREEN}" stroke-width="4" stroke-dasharray="7 5"/>`).join(""));
  if(o.nums)x+=[-1,1].flatMap(q=>[-1,1].map(v=>tag(240+q*(o.far?116:116)+q*66,184+v*66,"2本",GREEN,18))).join("")+tag(240,184,"もとは4本",INK,18);
  if(o.foot)x+=g(clamp(t-(o.foot[1]||0)),tag(240,318,o.foot[0],o.foot[2]||INK,18));
  return x+head(o.cap,o.c||RED)};

/* くらべる表　s 0-1：体細胞分裂　1-2：減数分裂 */
D.u10_cmp=(t,s,o)=>{const r=[["分かれる回数","1回","2回"],["できる細胞","2個","4個"],["染色体の数","同じ","半分"],["コピー","1回","1回"]];
  return bg()+head(o.cap)+[[176,"体細胞分裂",BLUE,"#eff6fd",0],[326,"減数分裂",RED,"#fdf1f1",1]].map(([x,a,c,f,i])=>g(.12+.88*seg(s,i),`<rect x="${x}" y="56" width="142" height="268" rx="16" fill="${f}" stroke="${c}" stroke-width="${s>i&&s<=i+1?5:3}"/>`+text(x+71,90,a,{s:21,c})+r.map((v,j)=>text(x+71,142+j*52,v[1+i],{s:27,c:j===3?INK:c})).join(""))).join("")+
    r.map((v,j)=>text(14,140+j*52,v[0],{a:"start",s:20})+line(`M14 ${160+j*52}H466`,"#d8d0c4",1.5)).join("")};

ANIME[10]={
  title:"細胞分裂：コピーして、分ける", sub:"いつコピーする？　前期・中期・後期・終期（約2分）",
  sum:[["間期","分裂していない時期で、G₁期・S期・G₂期に分かれる。"],["S期","核の中で、DNAがコピーされる時期。"],["前期","染色体が太く短くなって見えてきて、核膜が消える。"],["中期","染色体が、まん中（赤道面）にならぶ。"],["後期","くっついていた2本がはなれて、両はしへ動く。"],["終期","核が2つでき、細胞も2つに分かれる。"]],
  more:{name:"iden",base:"https://realizefield.github.io/seibutu/koe/",page:"https://realizefield.github.io/seibutu/4-2_gensuu-bunretsu.html",secs:{m:[[1,"減数分裂（発展）"]]}},
  lines:[
    {t:"からだの細胞は、1個が2個に分かれて、ふえます。これを、[[体細胞分裂]]といいます。",sc:"u10_split",k:[[1.4,0],[3.1,1]],o:{cap:"1個が、2個に",m:"ok"}},
    {t:"でも、ただ半分にしたら、中の染色体も、半分になってしまいます。",sc:"u10_split",k:[[.6,0],[2.4,1]],o:{cap:"ただ、分けただけだと…",m:"half",c:RED}},
    {t:"だから、分かれる前に、染色体のDNAを、コピーしておくのです。",sc:"u10_split",k:[[1.6,0],[3.6,1],[4.3,1],[6,2]],hold:1500,o:{cap:"先に、コピーしておく",m:"copy",c:GREEN}},
    {t:"コピーは、いつするのでしょう。それは、分裂していない、[[間期]]です。",sc:"u10_ring",k:[[0,0]],o:{cap:"コピーは、間期",on:[0,1,2],inter:1}},
    {t:"間期は、3つに分かれます。[[G₁期]]は準備。[[S期]]で、コピー。[[G₂期]]は、分裂の準備です。",sc:"u10_ring",k:[[2.3,0],[3.6,1],[3.9,1],[5.4,2],[5.6,2],[7.8,3]],o:{cap:"コピーするのは、S期",c:RED}},
    {t:"S期の、核の中を見てみましょう。染色体は、細い糸のように、広がっています。",sc:"u10_nuc",k:[[0,0]],o:{cap:"S期：核の中でコピー"}},
    {t:"1本の糸が、そっくり同じ2本になります。でも、まだ、くっついたままです。",sc:"u10_nuc",k:[[.3,0],[2.8,1]],o:{cap:"1本が、同じ2本になる"}},
    {t:"だから、S期が終わると、DNAの量は、2倍になっています。",sc:"u10_nuc",k:[[0,1],[2.2,1],[4.4,2]],o:{cap:"DNAの量は、2倍",bar:1,c:RED}},
    {t:"ここから、分裂期です。[[前期]]。染色体が、太く短くなって、見えてきます。核膜は、消えます。",sc:"u10_mit",k:[[3.2,0],[6.4,1]],hold:900,o:{cap:"前期：染色体が見えてくる"}},
    {t:"見えてきた染色体は、もう、2本がくっついた形です。コピーは、前期より前に、終わっているのです。",sc:"u10_x",k:[[1.2,0],[2.6,1]],o:{cap:"もう、2本になっている"}},
    {t:"[[中期]]。染色体が、細胞のまん中に、ならびます。",sc:"u10_mit",k:[[.9,1],[3.8,2]],o:{cap:"中期：まん中にならぶ",mid:1}},
    {t:"[[後期]]。くっついていた2本がはなれて、[[紡錘糸]]に引かれ、両はしへ動きます。",sc:"u10_mit",k:[[.9,2],[5,3]],hold:900,o:{cap:"後期：はなれて、両はしへ"}},
    {t:"[[終期]]。両はしに、核が1つずつできて、細胞も、2つに分かれます。",sc:"u10_mit",k:[[1,3],[5.2,4]],hold:900,o:{cap:"終期：2つになる"}},
    {t:"できた2つの細胞は、もとの細胞と、同じDNAをもっています。",sc:"u10_mit",k:[[0,4]],o:{cap:"どちらも、もとと同じDNA",c:GREEN,lb:[240,318,0,"DNAの量も、もとにもどる"]}},
    {t:"覚え方です。前期は、見えてくる。中期は、まん中。後期は、はなれる。終期は、2つになる。",sc:"u10_four",k:[[1.2,0],[2.6,1],[3.2,1],[4.4,2],[4.9,2],[6,3],[6.6,3],[8,4]],o:{cap:"4つの時期の覚え方"}},
    {t:"まとめます。S期でコピーして、分裂期で分ける。コピーは、分裂の前。ここが、大事です。",sc:"u10_ring",k:[[.9,1],[2.2,2],[2.5,3],[3.7,4]],o:{cap:"S期でコピー → 分裂期で分ける",c:RED}}
  ]
};
ANIME["10b"]={
  title:"減数分裂：半分にする分かれ方", sub:"卵や精子ができるとき（約1分半）", ext:1,
  sum:[["体細胞分裂","1回分かれて2個になり、染色体の数はもとと同じ。"],["減数分裂","2回分かれて4個になり、染色体の数は半分。","げんすうぶんれつ"],["S期","どちらの分裂でも、コピーは、はじめに1回だけ。"]],
  lines:[
    {t:"ここからは、発展です。卵や精子をつくるときの分裂を、減数分裂といいます。",say:"ここからは、発展です。らんや精子をつくるときの分裂を、減数分裂といいます。",sc:"u10_num",k:[[0,0]],o:{cap:"発展：卵や精子をつくる分裂",n:23,solo:1}},
    {t:"人のからだの細胞には、染色体が46本あります。もし、卵と精子も46本だったら、合わさって、92本になってしまいます。",say:"人のからだの細胞には、染色体が46本あります。もし、らんと精子も46本だったら、合わさって、92本になってしまいます。",sc:"u10_num",k:[[7.6,0],[8.8,1]],o:{cap:"46本のまま、合わさると…",n:46,c:RED}},
    {t:"だから、卵と精子は、半分の23本にしておくのです。",say:"だから、らんと精子は、半分の23本にしておくのです。",sc:"u10_num",k:[[2.8,0],[4,1]],o:{cap:"半分にしておく",n:23,c:GREEN}},
    {t:"染色体は、同じ形のものが、2本で1組です。1本は母から、もう1本は父から、もらいました。",sc:"u10_pair",k:[[1.2,0],[2.7,1],[3.3,2],[4.2,2],[6.6,3]],o:{cap:"図では、2組で4本"}},
    {t:"はじめに、S期でコピーします。ここまでは、体細胞分裂と同じです。",sc:"u10_mei",k:[[.9,0],[2.6,1]],o:{cap:"S期でコピー（1回だけ）",c:PURPLE}},
    {t:"ちがうのは、ここからです。同じ形の2本が、となりにならんで、ペアになります。",sc:"u10_mei",k:[[2,1],[5.4,2]],o:{cap:"母からと父からが、ペアになる",pair:1}},
    {t:"1回目の分裂。ペアが、分かれます。染色体の数は、ここで、半分になります。",sc:"u10_mei",k:[[0,2],[1.4,3],[1.7,3],[3.4,4],[3.6,4],[5.6,5]],hold:900,o:{cap:"1回目：ペアが分かれる",foot:["4本 → 2本ずつ",4.6,RED]}},
    {t:"次は、2回目の分裂です。その前に、コピーは、しません。",sc:"u10_mei",k:[[.8,5],[2.6,6]],o:{cap:"もう、コピーはしない",foot:["コピーなしで、2回目へ",2.6]}},
    {t:"くっついていた2本が、はなれて、4個の細胞になります。",sc:"u10_mei",k:[[.2,6],[2.2,7],[2.5,7],[4,8]],hold:1000,o:{cap:"2回目：2本がはなれる"}},
    {t:"どの細胞も、染色体の数は、もとの半分です。",sc:"u10_mei",k:[[0,8]],o:{cap:"4個とも、半分の数",nums:1,c:GREEN}},
    {t:"卵と精子が合わさると、また、もとの数にもどります。",say:"らんと精子が合わさると、また、もとの数にもどります。",sc:"u10_num",k:[[.9,0],[2.6,1]],o:{cap:"合わさると、もとの数",n:23,c:GREEN}},
    {t:"くらべましょう。体細胞分裂は、1回分かれて、2個。染色体の数は、同じです。",sc:"u10_cmp",k:[[1.2,0],[1.9,1]],o:{cap:"2つの分裂をくらべる"}},
    {t:"減数分裂は、2回分かれて、4個。染色体の数は、半分です。コピーは、どちらも、1回だけです。",sc:"u10_cmp",k:[[0,1],[.2,1],[1,2]],o:{cap:"2つの分裂をくらべる"}}
  ]
};
})();
