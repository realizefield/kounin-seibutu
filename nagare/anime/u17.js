/* 第17講　免疫のリレー
   食べる（自然免疫）→ 伝える（樹状細胞）→ 司令（ヘルパーT細胞）→ 抗体（体液性免疫）／直接こわす（細胞性免疫）→ 免疫記憶 */
(()=>{
const {INK,RED,BLUE,GREEN,PURPLE,GRAY,mix,n,ease,clamp,seg,bg,g,text,tag,head,line,arrow}=AN;
const D=ANIME_DRAW, LIT="#ffd34d", BROWN="#8a5200";
const C={neu:["#d9d2f3",PURPLE],mac:["#ffcf9e","#b85c0e"],dc:["#bfe5c7",GREEN],ht:["#ffe48a","#94690a"],b:["#bcdcf8",BLUE],kt:["#f7b9b9",RED]};
const NAME={neu:"好中球",mac:"マクロファージ",dc:"樹状細胞",ht:"ヘルパーT細胞",b:"B細胞",kt:"キラーT細胞"};
const face=(x,y,r,mad)=>[-1,1].map(d=>`<circle cx="${n(x+d*r*.32)}" cy="${n(y-r*.08)}" r="${n(r*.1)}" fill="${INK}"/>`+(mad?line(`M${n(x+d*r*.5)} ${n(y-r*.42)}L${n(x+d*r*.18)} ${n(y-r*.28)}`,INK,2.5):"")).join("")+line(`M${n(x-r*.22)} ${n(y+r*.26)}Q${n(x)} ${n(y+r*(mad?.26:.46))} ${n(x+r*.22)} ${n(y+r*.26)}`,INK,2.5);
/* 細胞。樹状細胞だけ枝がある */
const cell=(k,x,y,r,o={})=>{const [f,c]=C[k];let s=o.hi?`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r*(k==="dc"?1.55:1.28))}" fill="${LIT}" opacity="${n(o.hi)}"/>`:"";
  if(k==="dc")for(let i=0;i<8;i++){const a=i*Math.PI/4+.2,l=r*1.38;s+=line(`M${n(x+Math.cos(a)*r*.8)} ${n(y+Math.sin(a)*r*.8)}L${n(x+Math.cos(a)*l)} ${n(y+Math.sin(a)*l)}`,c,r*.34)+line(`M${n(x+Math.cos(a)*r*.7)} ${n(y+Math.sin(a)*r*.7)}L${n(x+Math.cos(a)*l)} ${n(y+Math.sin(a)*l)}`,f,r*.2)}
  return s+`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}" stroke="${c}" stroke-width="3"/>`+face(x,y,r,o.mad)};
/* 病原体 */
const bug=(x,y,r=15,o=1)=>o<=0||r<=1?"":g(o,[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return line(`M${n(x+Math.cos(a)*r*.8)} ${n(y+Math.sin(a)*r*.8)}L${n(x+Math.cos(a)*r*1.4)} ${n(y+Math.sin(a)*r*1.4)}`,"#4b3a63",r*.24)}).join("")+`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="#8b74ad" stroke="#4b3a63" stroke-width="2.5"/>`);
/* 抗体（Yの字）。a：向き（度）。0で右を向く */
const ab=(x,y,a=0,k=1,o=1)=>g(o,`<g transform="translate(${n(x)} ${n(y)}) rotate(${n(a)}) scale(${k})">${line("M-14 0H0L12 -10M0 0L12 10","#0f4f8f",8)}${line("M-14 0H0L12 -10M0 0L12 10","#5fb0ee",4)}</g>`);
/* 病原体のまわりに抗体がくっつく */
const stuck=(x,y,r,k)=>[0,1,2,3,4].map(i=>{const a=i*72+18,d=r*1.4+13+60*(1-k);return ab(x+Math.cos(a*Math.PI/180)*d,y+Math.sin(a*Math.PI/180)*d,a+180,.9,k)}).join("");
/* からだの細胞（感染したもの） */
const host=(x,y,r,k,o={})=>{const b=o.br||0,q=[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3+.3,d=b*46;return `<path transform="translate(${n(Math.cos(a+.5)*d)} ${n(Math.sin(a+.5)*d)})" d="M${n(x)} ${n(y)}L${n(x+Math.cos(a)*r)} ${n(y+Math.sin(a)*r)}A${r} ${r} 0 0 1 ${n(x+Math.cos(a+Math.PI/3)*r)} ${n(y+Math.sin(a+Math.PI/3)*r)}Z" fill="#f3dcc2" stroke="#a8764a" stroke-width="2.5"/>`}).join("");
  return b>0?g(1-.8*b,q):`<circle cx="${x}" cy="${y}" r="${r}" fill="#fbe8d3" stroke="#a8764a" stroke-width="4"/>`+(k?[[-.4,-.35],[.38,-.28],[-.1,.38]].map(([a,c])=>bug(x+a*r,y+c*r,r*.17)).join(""):"")};

/* 登場する細胞 */
D.u17_cast=(t,s,o)=>bg()+head(o.cap)+["neu","mac","dc","ht","b","kt"].map((k,i)=>{const x=84+(i%3)*156,y=112+Math.floor(i/3)*138+4*Math.sin(t*3+i);return cell(k,x,y,34)+tag(x,166+Math.floor(i/3)*138,NAME[k],C[k][1],18)}).join("")+text(240,64,"？",{s:30,c:GRAY});

/* リレーの地図　s 0-1：樹状細胞　1-2：ヘルパーT　2-3：B細胞　3-4：キラーT　4-5：抗体　5-6：感染細胞をこわす
   o.cut：ヘルパーTがこわされて、先が止まる */
D.u17_map=(t,s,o)=>{
  const k=i=>seg(s,i),p=.4+.3*Math.sin(t*5),now=i=>s>i&&s<=i+1&&!o.all?p:0,cut=o.cut?ease((t-o.cut)/1):0,dim=1-.78*cut;
  let x=bg()+head(o.cap,o.c);
  x+=g(k(0),bug(30,176,12)+arrow(50,176,68,176,INK,4)+cell("dc",112,176,25,{hi:now(0)})+text(112,232,"樹状細胞",{s:18,c:GREEN})+text(112,256,"食べて、伝える",{s:18}));
  x+=g(k(1),arrow(154,176,184,176,INK,5)+g(1-.6*cut,cell("ht",222,176,28,{hi:now(1)})+text(200,104,"ヘルパーT細胞",{s:18,c:C.ht[1]}))+(cut?"":text(200,130,"司令を出す",{s:18})));
  x+=g(k(2)*dim,arrow(252,156,290,118,INK,5)+cell("b",322,104,25,{hi:now(2)})+text(322,152,"B細胞",{s:18,c:BLUE}));
  x+=g(k(4)*dim,arrow(354,104,384,104,INK,5)+bug(434,104,13)+stuck(434,104,10,1)+text(434,160,"抗体",{s:18,c:BLUE})+tag(384,60,"体液性免疫",BLUE,18));
  x+=g(k(3)*dim,arrow(252,196,290,226,INK,5)+cell("kt",322,242,25,{hi:now(3),mad:1})+text(330,292,"キラーT細胞",{s:18,c:RED}));
  x+=g(k(5)*dim,arrow(354,242,384,242,INK,5)+host(434,240,28,1)+line("M412 218L456 262M456 218L412 262",RED,5)+text(434,292,"こわす",{s:18,c:RED})+tag(384,320,"細胞性免疫",RED,18));
  if(cut)x+=g(cut,line("M196 150L248 202M248 150L196 202",RED,8)+tag(206,292,"こわされた！",RED,18)+tag(222,230,"HIV",PURPLE,18)+tag(396,176,"司令が出ない",RED,18));
  return x;
};

/* 入り口　s 0→1：傷口から入る */
D.u17_wall=(t,s,o)=>{
  const k=seg(s,0);let x=bg("#fdf3ee")+`<rect width="218" height="340" fill="#eef4fb"/>`+head(o.cap,o.c);
  x+=`<rect x="218" y="52" width="44" height="288" fill="#f1c7a4" stroke="${BROWN}" stroke-width="3"/>`+[0,1,2,3,4].map(i=>line(`M220 ${100+i*56}H260`,"#d99f73",2.5)).join("");
  if(o.cutIn)x+=`<path d="M216 172L240 180L264 168V222L240 212L216 220Z" fill="#fdf3ee"/>`+line("M218 172L240 180L262 168M218 220L240 212L262 222",RED,4)+tag(240,250,"傷口",RED,18);
  x+=tag(70,76,"からだの外",GRAY,18)+tag(372,76,"からだの中",GRAY,18)+(o.cutIn?"":tag(240,316,"皮ふ・粘膜",BROWN,18));
  [110,196,272].forEach((y,i)=>{const u=(t*.55+i*.33)%1,b=u<.6?mix(40,196,u/.6):mix(196,60,(u-.6)/.4);
    if(o.cutIn){const m=ease(clamp(k*1.6-i*.3));x+=bug(mix(90-i*16,330+i*44,m),m<.5?mix(y,196,m*2):mix(196,[160,226,176][i],m*2-1),15)}
    else x+=bug(b,y,15)+(u>.55&&u<.72?text(202,y-24,"✕",{s:24,c:RED}):"")});
  return x;
};

/* 食作用　s i→i+1：1ぴきずつ食べる */
D.u17_eat=(t,s,o)=>{
  let x=bg("#fdf3ee")+head(o.cap,o.c);const w=3*Math.sin(t*4);
  const eat=(k,cx,cy,r,i,bx,by)=>{const m=seg(s,i),d=clamp((s-i-1)*1.2);return cell(k,cx,cy+w,r,{hi:m>0&&m<1?.6:0})+bug(mix(bx,cx,m),mix(by,cy+r*.62,m),mix(15,9,m)*(1-d),1)};
  if(o.dc)return x+eat("dc",240,186,54,0,410,110)+tag(240,302,"樹状細胞",GREEN,20);
  x+=eat("neu",112,170,44,0,214,88)+eat("mac",334,176,60,1,232,120)+eat("mac",334,176,60,1.5,440,92).replace(/^[\s\S]*?(?=<g opacity)/,"");
  return x+tag(112,252,"好中球",PURPLE,20)+tag(334,272,"マクロファージ",C.mac[1],20)+(o.any?tag(240,314,"相手を選ばず、すぐに食べる",INK,18):"");
};

/* 樹状細胞が伝える　s 0→1：情報がわたる　1→2：ヘルパーTが気づく */
D.u17_tell=(t,s,o)=>{
  const k=seg(s,0),a=seg(s,1);let x=bg("#f4faf4")+head(o.cap,o.c||GREEN)+cell("dc",116,186,48)+cell("ht",364,186,52,{hi:a*(.5+.25*Math.sin(t*5))});
  x+=tag(116,288,"樹状細胞",GREEN,20)+tag(364,288,"ヘルパーT細胞",C.ht[1],20);
  if(o.ag)return x+`<rect x="184" y="116" width="112" height="146" rx="18" fill="#fff" stroke="${PURPLE}" stroke-width="4"/>`+bug(240,170,24)+text(240,242,"抗原",{s:28,c:PURPLE});
  const X=mix(160,268,k);
  x+=`<rect x="${n(X-30)}" y="106" width="60" height="60" rx="12" fill="#fff" stroke="${INK}" stroke-width="3"/>`+bug(X,136,14)+(k<1?arrow(184,206,292,206,GRAY,5):"");
  return x+g(a,tag(378,104,"こいつだな！",C.ht[1],19));
};

/* B細胞　s 0-1：増える　1-2：形質細胞に変わる　2-3：抗体を出す　3-4：病原体にくっつく */
D.u17_b=(t,s,o)=>{
  const u=seg(s,0),v=seg(s,1),q=seg(s,2),z=seg(s,3);let x=bg("#eff6fd")+head(o.cap,o.c||BLUE);
  const P=[[96,190],[60,120],[70,262],[150,128],[156,250]].map(([a,b])=>[mix(96,a,u),mix(190,b,u)]);
  P.slice(1).concat([P[0]]).forEach(([a,b],i)=>{if(u>0||i===4)x+=`<circle cx="${n(a)}" cy="${n(b)}" r="${n(mix(27,33,v)+3)}" fill="#fff" opacity="${n(v)}"/>`+cell("b",a,b,mix(27,33,v))});
  x+=v>.5?g(v*2-1,tag(108,316,"形質細胞",BLUE,20)):g(1-v*2,tag(108,316,"B細胞",BLUE,20));
  const T=[[326,120],[416,176],[330,250]];
  if(s>2){T.forEach(([a,b])=>{x+=bug(a+(1-z)*5*Math.sin(t*4+a),b,20,Math.min(1,(s-2)*4)*(1-.45*z));x+=stuck(a,b,20,z)});
    if(z<1)for(let i=0;i<9;i++){const f=(t*.5+i/9)%1;x+=ab(mix(208,304,f),[110,190,262][i%3]+14*Math.sin(i*2),0,1,q*(1-z)*Math.min(1,4*(1-f)))}
    x+=z<.5?g(q,tag(246,316,"抗体",BLUE,20)):g(z*2-1,tag(350,316,"抗体が、くっついた",BLUE,19))}
  return x;
};

/* 感染した細胞　s 0→1：抗体がはね返る　1→2：キラーTが来る　2→3：細胞ごとこわす */
D.u17_k=(t,s,o)=>{
  const a=seg(s,0),k=seg(s,1),b=seg(s,2);let x=bg("#fdf1f1")+head(o.cap,o.c||RED);
  x+=host(334,184,82,1,{br:b});if(b<=0)x+=tag(334,300,"感染した細胞",BROWN,20);else x+=g(b,tag(334,300,"こわれた",RED,20));
  if(k<=0)[120,184,248].forEach((y,i)=>{const u=(t*.6+i*.3)%1,X=u<.6?mix(90,226,u/.6):mix(226,150,(u-.6)/.4);x+=ab(X,y,u<.6?0:-24,1.2,Math.max(.01,a))});
  if(k<=0&&a>.5)x+=g(a*2-1,tag(110,300,"抗体は、入れない",BLUE,19));
  if(k>0)x+=g(k,cell("kt",mix(-40,170,k)+(b>0&&b<1?14*Math.sin(b*Math.PI):0),184,50,{mad:1,hi:b>0&&b<1?.7:0})+tag(136,300,"キラーT細胞",RED,20));
  if(b>0&&b<1)x+=text(250,120,"💥",{s:44});
  return x;
};

/* 見分け方　s 0→1：体液性　1→2：細胞性 */
D.u17_two=(t,s,o)=>{
  const row=(i,c,f,a,name,d)=>g(seg(s,i),`<rect x="16" y="${58+i*138}" width="448" height="126" rx="18" fill="${f}" stroke="${c}" stroke-width="3"/>`+a+text(350,112+i*138,name,{s:27,c})+text(350,150+i*138,d,{s:19}));
  return bg()+head(o.cap)+row(0,BLUE,"#eff6fd",cell("b",66,120,30)+arrow(106,120,134,120,INK,5)+bug(196,120,15)+stuck(196,120,14,1),"体液性免疫","抗体がくっつく")+
    row(1,RED,"#fdf1f1",cell("kt",66,258,30,{mad:1})+arrow(106,258,134,258,INK,5)+host(196,258,40,1)+line("M168 230L224 286M224 230L168 286",RED,6),"細胞性免疫","細胞が直接こわす");
};

/* 免疫記憶　s 0→1：ほとんどの細胞が消え、一部が残る */
D.u17_mem=(t,s,o)=>{
  const k=seg(s,0);let x=bg("#f6f2fd")+head(o.cap,o.c||PURPLE);
  for(let i=0;i<12;i++){const a=66+(i%4)*116,b=104+Math.floor(i/4)*76,stay=i===1||i===6||i===8,q=i%3===2?"kt":"b";
    x+=stay?cell(q,a,b+3*Math.sin(t*3+i),27,{hi:k*(.5+.2*Math.sin(t*4))})+g(k,tag(a+(i===8?14:0),b+42,"覚えた！",PURPLE,18)):g(1-.92*k,cell(q,a,b,27))}
  return x+g(k,tag(330,318,"光っているのが、記憶細胞",PURPLE,18));
};

/* 抗体の量のグラフ　s 0→1：1回目　1→2：2回目 */
D.u17_graph=(t,s,o)=>{
  const c=(d,k,col)=>`<path d="${d}" pathLength="100" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${n(k*100)} 200" opacity="${k>0?1:0}"/>`,a=seg(s,0),b=seg(s,1);
  let x=bg()+head(o.cap,o.c||RED)+arrow(50,284,50,66,INK,4)+arrow(50,284,462,284,INK,4)+text(62,82,"抗体の量",{s:18,a:"start"})+text(448,312,"時間",{s:18});
  x+=c("M90 282C130 282 138 226 168 224C198 224 206 262 246 270",a,BLUE)+c("M262 268C280 262 280 104 318 100C356 98 386 140 446 158",b,RED);
  x+=g(clamp(a*4),bug(90,308,10,o.vac?.5:1)+text(110,315,o.vac?"予防接種":"1回目",{s:18,c:BLUE,a:"start"}))+g(clamp(b*4),bug(262,308,10)+text(282,315,o.vac?"本物が来た":"2回目",{s:18,c:RED,a:"start"}));
  x+=g(a,tag(150,196,o.vac?"記憶細胞ができる":"おそい・少ない",BLUE,18))+g(clamp(b*3-2),tag(376,74,"速い・多い",RED,20));
  return x;
};

ANIME[17]={
  title:"免疫のリレー", sub:"食べる → 伝える → 司令 → 攻撃 の順番がわかります（約2分半）",
  sum:[["食作用","好中球・マクロファージ・樹状細胞が、異物を食べて分解すること。"],["樹状細胞","食べた異物の情報を、ヘルパーT細胞に伝える。"],["ヘルパーT細胞","司令役で、B細胞やキラーT細胞をはたらかせる。"],["抗体","B細胞が変わった形質細胞が作り、抗原にくっつく。"],["体液性免疫","抗体がはたらく免疫。"],["キラーT細胞","感染した細胞を、直接こわす。"],["細胞性免疫","キラーT細胞などが、直接こわす免疫。"],["免疫記憶","記憶細胞が残り、2回目は速く、強くはたらくこと。"],["予防接種","ワクチンで、先に記憶細胞を作っておく方法。"]],
  /* 高校生物プログラムの「免疫のしくみ」。secs：{カードの番号:[[章の番号, 名前], …]} */
  more:{name:"meneki",base:"https://realizefield.github.io/seibutu/koe/",page:"https://realizefield.github.io/seibutu/K3-6_meneki.html",
    secs:{0:[[0,"三重の守り"]],1:[[1,"自然免疫"]],2:[[2,"ヘルパーT細胞"],[3,"抗体"],[4,"キラーT細胞"]],3:[[5,"免疫記憶"],[6,"ワクチンと血清療法"]]}},
  lines:[
    {t:"免疫は、細胞の名前がたくさん出てきて、こんがらがりますよね。",sc:"u17_cast",hold:300,o:{cap:"名前が、たくさん"}},
    {t:"でも、仕事の順番がわかれば、1本のリレーになります。",sc:"u17_map",k:[[1.2,0],[4,6]],hold:1200,o:{cap:"リレーの順番",all:1}},
    {t:"病原体が、からだに入ろうとしています。まず、皮ふや粘膜が、入るのをふせぎます。",sc:"u17_wall",o:{cap:"まず、入れない"}},
    {t:"それでも、傷口などから、入ってくることがあります。",sc:"u17_wall",k:[[.9,0],[3,1]],hold:400,o:{cap:"傷口から入った！",cutIn:1,c:RED}},
    {t:"すると、好中球やマクロファージが、病原体を食べて分解します。これを、[[食作用]]といいます。",sc:"u17_eat",k:[[1.2,0],[2.4,1],[5,3.3]],hold:500,o:{cap:"食べて、分解する ＝ 食作用"}},
    {t:"相手を選ばず、すぐにはたらきます。この、生まれつきの守りが、[[自然免疫]]です。",sc:"u17_eat",k:[[.3,0],[3.2,3.3]],hold:600,o:{cap:"生まれつきの守り ＝ 自然免疫",any:1,c:RED}},
    {t:"[[樹状細胞]]も、病原体を食べます。でも、大事な仕事は、このあとです。",sc:"u17_eat",k:[[.8,0],[2.6,1],[3.4,2]],hold:400,o:{cap:"樹状細胞も、食べます",dc:1,c:GREEN}},
    {t:"食べた病原体の情報を、[[ヘルパーT細胞]]に伝えるのです。",sc:"u17_tell",k:[[.4,0],[2.6,1],[3.6,2]],hold:900,o:{cap:"情報を、伝えます"}},
    {t:"病原体のように、免疫のまとになるものを、[[抗原]]といいます。",sc:"u17_tell",hold:700,o:{cap:"免疫のまと ＝ 抗原",ag:1,c:PURPLE}},
    {t:"ヘルパーT細胞は、司令役です。ここから、ねらった相手だけと戦う、[[獲得免疫]]が始まります。",sc:"u17_map",k:[[0,1],[.8,2]],hold:500,o:{cap:"ここから、獲得免疫",c:RED}},
    {t:"司令は、2つに分かれます。[[B細胞]]と、[[キラーT細胞]]です。",sc:"u17_map",k:[[2.3,2],[2.8,3],[3.5,3],[4.1,4]],hold:900,o:{cap:"司令は、2つに分かれる"}},
    {t:"B細胞は、増えて、形質細胞に変わります。",sc:"u17_b",k:[[1,0],[2,1],[2.2,1],[3.2,2]],hold:500,o:{cap:"B細胞 → 形質細胞"}},
    {t:"形質細胞は、[[抗体]]を、たくさん出します。",sc:"u17_b",k:[[1.4,2],[2,3]],hold:900,o:{cap:"形質細胞が、抗体を出す"}},
    {t:"抗体は、抗原にくっついて、はたらきをおさえます。これが、[[体液性免疫]]です。",sc:"u17_b",k:[[.9,3],[2.4,4]],hold:900,o:{cap:"抗体で戦う ＝ 体液性免疫",c:RED}},
    {t:"でも、細胞の中にかくれた病原体には、抗体がとどきません。",sc:"u17_k",k:[[1.8,0],[2.4,1]],hold:900,o:{cap:"細胞の中に、かくれている"}},
    {t:"そこで、キラーT細胞が、感染した細胞ごと、こわします。これが、[[細胞性免疫]]です。",sc:"u17_k",k:[[.8,1],[2,2],[3.6,2],[4.7,3]],hold:1000,o:{cap:"直接こわす ＝ 細胞性免疫"}},
    {t:"見分け方です。抗体が出てきたら、体液性免疫。細胞が直接こわすなら、細胞性免疫です。",sc:"u17_two",k:[[1.2,0],[1.9,1],[4.4,1],[5.1,2]],hold:1200,o:{cap:"見分け方"}},
    {t:"戦いのあと、一部の細胞は、記憶細胞として残ります。これを、[[免疫記憶]]といいます。",sc:"u17_mem",k:[[.6,0],[3,1]],hold:900,o:{cap:"相手を覚えて、残る"}},
    {t:"だから、同じ病原体がもう一度入ると、1回目より速く、たくさんの抗体ができます。",sc:"u17_graph",k:[[0,0],[1.4,1],[3.6,1],[6.2,2]],hold:1300,o:{cap:"2回目は、速くて多い"}},
    {t:"[[予防接種]]は、このしくみを使って、先に記憶細胞を作っておく方法です。",sc:"u17_graph",k:[[1.2,0],[3.6,1],[5,1],[6.6,2]],hold:2200,o:{cap:"予防接種 ＝ 先に覚えさせる",vac:1}},
    {t:"もし、司令役のヘルパーT細胞が、こわされたら、どうなるでしょう。リレーは、そこで止まります。これが、[[エイズ]]です。",sc:"u17_map",k:[[0,6]],hold:1800,o:{cap:"司令役が、こわされると",cut:3.1,c:RED}},
    {t:"まとめます。食べる、伝える、司令を出す。そのあとは、抗体で戦うか、直接こわすか。この順番で、覚えましょう。",sc:"u17_map",k:[[1,0],[1.6,1],[2.8,1],[3.3,2],[3.9,2],[4.7,4],[4.8,4],[5.4,5],[6.4,5],[7,6]],hold:3000,o:{cap:"まとめ"}}
  ]
};
})();
