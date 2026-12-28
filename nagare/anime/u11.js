/* 第11講　DNA → mRNA → tRNA
   お手本のDNA TACAAACCG → mRNA AUGUUUGGC → tRNA UAC・AAA・CCG → メチオニン・フェニルアラニン・グリシン */
(()=>{
const {INK,RED,BLUE,GREEN,PURPLE,PINK,GRAY,mix,n,seg,bg,g,text,tag,head,line,arrow,base,helix,ribo,AMI,amino,trna}=AN;
const DNA="TACAAACCG", PAIR="ATGTTTGGC", RNA="AUGUUUGGC", ANTI=["UAC","AAA","CCG"];
const D=ANIME_DRAW;

/* 3つの名前と仕事　s：1〜3＝仕事が順に出る */
D.u11_trio=(t,s,o)=>{
  const it=[["DNA",RED,"設計図"],["mRNA",GREEN,"設計図の写し"],["tRNA",BLUE,"アミノ酸を運ぶ"]];
  return bg()+head(o.cap,INK)+it.map(([a,c,job],i)=>{
    const y=98+i*92,k=seg(s,i),now=s>i&&s<=i+1,dx=o.q?6*Math.sin(t*3+i*2):0;
    let ic=i===0?helix(48,y,104,20,1.5,t):i===1?line(`M48 ${y}`+[1,2,3,4,5,6,7,8].map(j=>`L${48+j*13} ${n(y+8*Math.sin(j*1.4+t*3))}`).join(""),GREEN,9):`<g transform="translate(100 ${y+25}) scale(.52)">${trna(0,0,"UAC",0)}</g>`;
    return `<rect x="24" y="${y-42}" width="432" height="84" rx="18" fill="${now?"#fff3c4":"#fff"}" stroke="${c}" stroke-width="${now?5:3}"/>`+ic+
      `<g transform="translate(${n(dx)} 0)">${text(222,y+10,a,{s:30,c})}</g>`+(o.q?text(370,y+12,"？",{s:36,c:GRAY}):g(k,text(368,y+7,job,{s:21})))}).join("");
};

/* 細胞　s 0→1：mRNAが核からリボソームへ */
D.u11_cell=(t,s,o)=>{
  const gl=.45+.25*Math.sin(t*4),m=seg(s,0);
  let x=bg("#fffdf9")+`<ellipse cx="240" cy="188" rx="228" ry="144" fill="#fff0de" stroke="#eda66b" stroke-width="5"/>`;
  x+=(o.hi==="nuc"?`<circle cx="138" cy="188" r="106" fill="#ffd34d" opacity="${n(gl)}"/>`:"")+`<circle cx="138" cy="188" r="96" fill="#ece2fb" stroke="${PURPLE}" stroke-width="5"/>`;
  if(o.mrna)x+=line("M233 174V202","#ece2fb",6);
  x+=helix(72,176,132,20,2,t)+tag(138,226,"DNA",RED)+tag(138,118,"核",PURPLE);
  x+=ribo(372,176,1.05,o.mrna&&m>.95?gl:0)+tag(372,104,"リボソーム",PINK);
  if(o.lock)x+=line("M196 258A92 92 0 0 0 230 188",RED,0)+`<g transform="translate(234 188) scale(${n(1+.08*Math.sin(t*5))})"><rect x="-17" y="-4" width="34" height="28" rx="6" fill="#f2b632" stroke="${INK}" stroke-width="2.5"/><path d="M-10 -4V-13A10 10 0 0 1 10 -13V-4" fill="none" stroke="${INK}" stroke-width="4"/></g>`+tag(330,262,"外には出しません",RED);
  if(o.mrna){const X=mix(98,326,m),y=mix(258,196,m);x+=line("M"+[0,1,2,3,4,5,6,7,8].map(j=>n(X+j*11)+" "+n(y+5*Math.sin(j*1.3+t*4))).join("L"),GREEN,8)+tag(X+46,y+32,"mRNA",GREEN)}
  return x+head(o.cap,o.hi==="nuc"?PURPLE:GREEN);
};

/* 転写　s 0→1：DNAが開く　1+i→2+i：i番目の塩基を写す　10→11：もう片方の鎖がうすくなり、写しが目立つ */
D.u11_tx=(t,s,o)=>{
  const op=seg(s,0),out=seg(s,10),X=i=>112+i*41,yT=mix(150,96,op),yM=mix(170,154,op),yP=mix(186,250,op);
  let x=bg("#f5effd")+line(`M92 ${n(yT-24)}H460`,RED,7)+text(14,yT+7,"DNA",{a:"start",s:20,c:RED});
  x+=g(1-.7*out,line(`M92 ${n(yP+24)}H460`,"#e39aa3",7)+[...PAIR].map((b,i)=>base(X(i),yP,b)).join(""));
  let last=-1;[...RNA].forEach((b,i)=>{if(s>1+i)last=i});
  const act=o.hi!=null?o.hi:s<10?last:-1;
  x+=[...DNA].map((b,i)=>base(X(i),yT,b,i===act?.9:0)).join("");
  const done=Math.min(9,Math.max(0,s-1));
  if(done>0)x+=line(`M92 ${n(yM+24)}H${n(92+Math.min(1,done/9)*368)}`,GREEN,7)+text(14,yM+7,"mRNA",{a:"start",s:20,c:GREEN});
  [...RNA].forEach((b,i)=>{const k=seg(s,1+i);if(k>0)x+=g(Math.min(1,k*1.6),base(X(i),mix(yM+62,yM,k),b,i===act?.9:0))});
  if(o.noT){const k=AN.ease((t-.3)/.5),v=AN.ease((t-o.noT)/.5);
    x+=g(k,`<rect x="108" y="196" width="324" height="118" rx="18" fill="#fff" stroke="${INK}" stroke-width="3"/>`+text(150,263,"A",{s:34,c:AN.COL.A})+text(188,261,"の相手",{s:20,a:"start"})+
      base(302,254,"T",0,46)+line("M280 232L324 276M324 232L280 276",RED,4)+g(v,arrow(334,254,354,254,INK,4)+base(390,254,"U",.8,46)))}
  else if(o.rule)x+=`<rect x="60" y="292" width="360" height="38" rx="19" fill="#fff" stroke="${GRAY}" stroke-width="2"/>`+["TA","AU","CG","GC"].map((p,i)=>text(108+i*88,318,`<tspan fill="${AN.COL[p[0]]}">${p[0]}</tspan> → <tspan fill="${AN.COL[p[1]]}">${p[1]}</tspan>`,{s:20})).join("");
  return x+head(o.cap,o.c||PURPLE);
};

/* mRNA が tRNA に変わるのではない　s −1→0：矢印　0→1：×印　1→2：tRNAが別の所からアミノ酸を運んでくる */
D.u11_other=(t,s,o)=>{
  const no=seg(s,0),k=seg(s,1),b=5*Math.sin(t*3);
  let x=bg()+head(o.cap,o.c||RED);
  x+=g(1-k,line("M34 170"+[1,2,3,4,5,6,7,8].map(j=>`L${34+j*15} ${n(170+8*Math.sin(j*1.4+t*3))}`).join(""),GREEN,10)+tag(94,214,"mRNA",GREEN,22)+g(seg(s,-1),arrow(178,170,262,170,GRAY,7))+g(no,line("M196 146L244 194M244 146L196 194",RED,10)));
  const X=mix(370,250,k),Y=mix(226,246,k),z=mix(1,1.25,k);
  x+=`<g transform="translate(${n(X)} ${n(Y+(k>0?b*k:0))}) scale(${z.toFixed(2)})">${trna(0,0,"UAC",0)}</g>`;
  x+=k<.5?tag(370,272,"tRNA",BLUE,22):g(k,tag(108,140,"アミノ酸","#8a6200",20)+arrow(166,134,214,126,"#8a6200",4)+tag(352,206,"tRNA",BLUE,22)+tag(250,308,"下の3文字で、行き先が決まる",BLUE,18));
  return x;
};

/* 3つで1組　s i→i+1：i番目の組 */
D.u11_codon=(t,s,o)=>{
  const X=c=>108+c*132;let x=bg("#f3faf5")+line("M36 206H444",GREEN,8)+tag(74,292,"mRNA",GREEN,20);
  [0,1,2].forEach(c=>{const k=seg(s,c),up=14*Math.sin(Math.PI*k);
    if(k>0)x+=g(k,`<rect x="${X(c)-62}" y="${n(148-up)}" width="124" height="58" rx="14" fill="#ffe9a3" stroke="#b07a12" stroke-width="4"/>`+tag(X(c),n(118-up)*1,"コドン","#8a6200",18));
    [...RNA.slice(c*3,c*3+3)].forEach((b,j)=>{x+=base(X(c)+(j-1)*mix(41,37,k),177-up,b,0,34)})});
  return x+head(o.cap,GREEN);
};

/* 翻訳　s 0-1：1つめのtRNA　1-2：2つめ　2-3：アミノ酸がつながる　3-4：1つめがはなれる　4-5：3つめ　5-6：つながる　6-7：2つめがはなれる　7-8：完成 */
D.u11_tl=(t,s,o)=>{
  const X=c=>96+c*124,A=[seg(s,0),seg(s,1),seg(s,4)],B=[0,seg(s,2),seg(s,5)],L=[seg(s,3),seg(s,6),seg(s,7)],fin=seg(s,7);
  const rx=X(.5*seg(s,1)+.5*seg(s,3)+seg(s,4)*.5);
  let x=bg("#fff6ea")+g(1-.8*fin,`<ellipse cx="${n(rx)}" cy="176" rx="132" ry="88" fill="#fbd3e0" stroke="${PINK}" stroke-width="3"/><ellipse cx="${n(rx)}" cy="284" rx="122" ry="34" fill="#f6b3c9" stroke="${PINK}" stroke-width="3"/>`+(s<=1?tag(396,176,"リボソーム",PINK,18):""));
  x+=g(1-.65*fin,line("M20 298H460",GREEN,8)+text(28,328,"mRNA",{a:"start",s:20,c:GREEN})+[0,1,2].map(c=>{const on=o.look===c&&t>.6||A[c]>.95&&L[c]<.05&&(B[c+1]||0)<.3&&s<7?.9:0;return [...RNA.slice(c*3,c*3+3)].map((b,j)=>base(X(c)+(j-1)*35,272,b,on,30)).join("")}).join(""));
  ANTI.forEach((abc,c)=>{const a=A[c],l=L[c];if(a<=0||l>=1)return;const on=a>.95&&l<.05&&(B[c+1]||0)<.3?.9:0;
    x+=g(Math.min(1,a*2)*(1-l),trna(mix(X(c)+150,X(c),a)-80*l,mix(130,234,a)-110*l,abc,null,on))});
  /* アミノ酸の鎖：いちばん新しいtRNAの上にのる */
  const P=[0,1,2].map(c=>{if(A[c]<=0)return null;let q=[mix(X(c)+150,X(c),A[c]),mix(32,136,A[c])];
    if(c<1)q=[mix(q[0],X(1)-46,B[1]),mix(q[1],128,B[1])];
    if(c<2&&B[2]>0)q=c?[mix(q[0],X(2)-46,B[2]),mix(q[1],128,B[2])]:[mix(X(1)-46,X(2)-92,B[2]),mix(128,120,B[2])];
    return [mix(q[0],90+c*150,fin),mix(q[1],128+5*Math.sin(t*3+c)*fin,fin)]});
  if(P[1]&&B[1]>.3)x+=g(B[1],line(`M${n(P[0][0])} ${n(P[0][1])}L${n(P[1][0])} ${n(P[1][1])}`,INK,6));
  if(P[2]&&B[2]>.3)x+=g(B[2],line(`M${n(P[1][0])} ${n(P[1][1])}L${n(P[2][0])} ${n(P[2][1])}`,INK,6));
  P.forEach((p,c)=>{if(p)x+=g(Math.min(1,A[c]*2),amino(p[0],p[1],c,mix(20,28,fin)))+(fin>0?g(fin*5-4,text(p[0],p[1]+56,AMI[c][0],{s:18})):"")});
  [0,1,2].forEach(c=>{const v=A[c]*(1-(c<2?seg(s,c?3:2):fin));if(v>.6&&!(c===0&&s>1.5))x+=g((v-.6)*2.5,tag(Math.max(100,Math.min(384,X(c))),88,AMI[c][0],"#8a6200",18))});
  if(L[0]>0&&L[0]<1)x+=tag(100,64,"おつかれさま",BLUE,18);
  if(fin>.5)x+=g(fin*2-1,tag(240,84,"タンパク質",RED,22)+tag(240,222,"本物は、もっとたくさんつながります",GRAY,18));
  return x+head(o.cap,o.c||BLUE);
};

/* たてに見くらべる　s 0→1→2→3：DNA・mRNA・tRNAの段が出る　3→4：残りの6文字も出る */
D.u11_rows=(t,s,o)=>{
  const R=[["DNA",RED,DNA],["mRNA",GREEN,RNA],["tRNA",BLUE,ANTI.join("")]],X=i=>122+i*37+Math.floor(i/3)*10,Y=r=>90+r*92,rest=seg(s,3);
  let x=bg()+head(o.cap,INK)+`<rect x="98" y="62" width="122" height="264" rx="16" fill="#fff3c4"/>`;
  R.forEach(([a,c,q],r)=>{const k=seg(s,r);x+=g(k,text(14,Y(r)+7,a,{a:"start",s:22,c})+[...q].map((b,i)=>g(i<3?1:rest,base(X(i),Y(r),b,0,34))).join(""))});
  [1,2].forEach(r=>{const k=seg(s,r);[0,1,2,3,4,5,6,7,8].forEach(i=>{const v=i<3?k:rest,d=o.down?4*Math.sin(t*5):0;x+=g(v,arrow(X(i),Y(r-1)+25+d,X(i),Y(r)-27+d,GRAY,3.5))})});
  return x+(o.down?g(seg(s,4),tag(328,315,"1文字ずつ、相手を書く",INK,18)):"");
};

/* まとめの地図　s i→i+1：DNA・転写とmRNA・リボソーム・tRNA・タンパク質 */
D.u11_map=(t,s,o)=>{
  const k=i=>seg(s,i),f=(t*.5)%1;
  let x=bg()+head(o.cap,INK)+`<rect x="14" y="62" width="134" height="150" rx="26" fill="#ece2fb" stroke="${PURPLE}" stroke-width="4"/>`+text(42,88,"核",{s:19,c:PURPLE});
  x+=g(k(0),helix(30,122,102,18,1.5,t)+text(81,170,"DNA",{s:24,c:RED})+text(81,197,"設計図",{s:19}));
  x+=g(k(1),arrow(154,150,196,150,GREEN,7)+text(175,132,"転写",{s:18,c:GREEN})+line("M206 130"+[1,2,3,4,5,6].map(j=>`L${206+j*14} ${n(130+6*Math.sin(j*1.4+t*3))}`).join(""),GREEN,8)+text(248,170,"mRNA",{s:24,c:GREEN})+text(248,197,"写し",{s:19}));
  x+=g(k(2),`<g transform="translate(396 ${n(118+3*Math.sin(t*3))}) scale(.62)">${trna(0,0,"UAC",0)}</g>`+text(396,166,"tRNA",{s:24,c:BLUE})+text(396,193,"アミノ酸を運ぶ",{s:18}));
  x+=g(k(3),arrow(258,206,288,238,GREEN,7)+arrow(388,206,358,238,BLUE,7)+ribo(323,276,.74)+tag(323,322,"リボソーム",PINK,18)+arrow(268,276,212,276,INK,6)+text(240,262,"翻訳",{s:18})+
    line("M56 268H172",INK,5)+[0,1,2].map(i=>amino(62+i*52,268+4*Math.sin(t*3+i),i,19)).join("")+text(114,316,"タンパク質",{s:22,c:RED}));
  return x;
};

ANIME[11]={
  title:"DNA → mRNA → tRNA", sub:"3つの仕事のちがいがわかります（約2分半）",
  /* 最後の表 */
  sum:[["DNA","核の中にある、タンパク質の設計図。"],["転写","DNAを写しとって、mRNAを作ること。"],["mRNA","DNAの写しで、核の外のリボソームにつく。"],["コドン","アミノ酸1つを決める、mRNAの塩基3つの組。"],["tRNA","コドンに合うアミノ酸を、リボソームへ運ぶ。"],["翻訳","mRNAをもとに、タンパク質を作ること。"]],
  lines:[
    {t:"DNA、mRNA、tRNA。名前がにていて、こんがらがりますよね。",sc:"u11_trio",o:{cap:"名前が、にています",q:1}},
    {t:"でも、仕事はちがいます。[[DNA]]は設計図、[[mRNA]]はその写し、[[tRNA]]はアミノ酸を運ぶ係です。",sc:"u11_trio",k:[[2.2,0],[2.9,1],[4.2,1],[5.3,2],[6.4,2],[7.6,3]],hold:900,o:{cap:"仕事は、ちがいます"}},
    {t:"まず、DNAです。DNAは、タンパク質の設計図で、核の中にしまってあります。",sc:"u11_cell",o:{cap:"DNAは、核の中",hi:"nuc"}},
    {t:"大切な設計図なので、核の外には出しません。そこで、写しを作ります。",sc:"u11_cell",o:{cap:"DNAは、核の中",hi:"nuc",lock:1}},
    {t:"DNAの2本の鎖がほどけて、開きます。",sc:"u11_tx",k:[[1.4,0],[3,1]],o:{cap:"DNAが開きます"}},
    {t:"片方の鎖をお手本にして、相手になる塩基をならべます。",sc:"u11_tx",k:[[0,1]],o:{cap:"上の鎖が、お手本です",rule:1}},
    {t:"Tの相手はA。Aの相手はU。Cの相手はG。",sc:"u11_tx",k:[[.9,1],[1.3,2],[2.2,2],[2.7,3],[3.7,3],[4.1,4]],hold:900,o:{cap:"相手になる塩基をならべます",rule:1}},
    {t:"RNAには、Tがありません。だから、Aの相手は、TではなくUになります。",sc:"u11_tx",k:[[0,4]],hold:1000,o:{cap:"RNAに、Tはありません",hi:1,noT:5.3,c:RED}},
    {t:"同じように最後まで写すと、mRNAのできあがりです。",sc:"u11_tx",k:[[.3,4],[3.8,10]],hold:600,o:{cap:"最後まで写します",rule:1}},
    {t:"写しとることを、[[転写]]といいます。",sc:"u11_tx",k:[[0,10],[1.2,11]],hold:900,o:{cap:"DNA → mRNA ＝ 転写",rule:1,c:RED}},
    {t:"mRNAは核の外に出て、リボソームにつきます。リボソームは、タンパク質を作る工場です。",sc:"u11_cell",k:[[.6,0],[3.6,1]],hold:600,o:{cap:"mRNAが、核の外へ",mrna:1}},
    {t:"ここで、tRNAの出番です。tRNAは、mRNAが変わったものではありません。",sc:"u11_other",k:[[2.6,-1],[3.3,0],[4.6,0],[5.9,1]],hold:500,o:{cap:"mRNAが変わる？　ちがいます"}},
    {t:"アミノ酸を1つずつ運んでくる、べつのRNAです。",sc:"u11_other",k:[[0,1],[1.8,2]],hold:1000,o:{cap:"tRNAは、運ぶ係",c:BLUE}},
    {t:"mRNAの塩基は、3つで1組です。この組を、[[コドン]]といいます。",sc:"u11_codon",k:[[2,0],[3.8,3]],hold:900,o:{cap:"塩基3つで、1組"}},
    {t:"コドンがAUGなら、相手はUAC。UACをもつtRNAが、アミノ酸を運んできます。",sc:"u11_tl",k:[[4.2,0],[6.4,1]],hold:900,o:{cap:"AUG の相手は UAC",look:0}},
    {t:"となりのコドンにも、合うtRNAがやってきて、アミノ酸どうしがつながります。",sc:"u11_tl",k:[[1.4,1],[3.2,2],[3.7,2],[4.9,3]],hold:600,o:{cap:"UUU の相手は AAA",look:1}},
    {t:"運びおわったtRNAは、はなれていきます。",sc:"u11_tl",k:[[1.2,3],[3,4]],hold:500,o:{cap:"tRNAは、はなれます"}},
    {t:"これをくり返して、アミノ酸が順番につながっていきます。",sc:"u11_tl",k:[[0,4],[1.6,5],[1.9,5],[2.9,6],[3.3,6],[4.3,7]],hold:1400,o:{cap:"GGC の相手は CCG"}},
    {t:"こうして、タンパク質ができます。これを、[[翻訳]]といいます。",sc:"u11_tl",k:[[0,7],[1.8,8]],hold:1200,o:{cap:"mRNA → タンパク質 ＝ 翻訳",c:RED}},
    {t:"たてに見くらべましょう。DNAのTACは、mRNAではAUG、tRNAではUACです。",sc:"u11_rows",k:[[1.4,0],[1.9,1],[3.9,1],[4.6,2],[6.3,2],[7,3]],hold:1200,o:{cap:"たてに見くらべます"}},
    {t:"問題では、すぐ上の段の相手を、1文字ずつ書けば答えが出ます。",sc:"u11_rows",k:[[1.2,3],[2.8,4],[3.6,5]],hold:1500,o:{cap:"すぐ上の段の、相手を書く",down:1}},
    {t:"まとめます。DNAは設計図、mRNAはその写し、tRNAはアミノ酸を運ぶ係。3つが力を合わせて、タンパク質を作ります。",sc:"u11_map",k:[[1.1,0],[1.7,1],[3,1],[4,2],[5.3,2],[6.3,3],[8.3,3],[9.3,4]],hold:2500,o:{cap:"まとめ"}}
  ]
};
})();
