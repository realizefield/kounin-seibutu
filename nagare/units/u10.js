/* ================= U10 BL-06 細胞周期と体細胞分裂 ================= */
Object.assign(TERMS,{
  "細胞周期": {r:"さいぼうしゅうき", c:"しくみ", d:"細胞分裂が終わってから、次の分裂が終わるまでのひとまわり。間期と分裂期（M期）をくり返す。"},
  "体細胞分裂": {r:"たいさいぼうぶんれつ", c:"しくみ", d:"からだをつくる細胞がふえるときの分裂。1個の母細胞から、同じ遺伝情報をもつ2個の娘細胞ができる。"},
  "間期": {r:"かんき", c:"しくみ", d:"細胞周期のうち、分裂していない時期。G₁期（DNA合成準備期）・S期（DNA合成期）・G₂期（分裂準備期）に分けられる。細胞周期の大部分をしめる。", tip:"DNAが複製されるのはS期。"},
  "S期": {r:"えすき", c:"しくみ", d:"間期のうち、DNAが複製される時期（DNA合成期）。この時期にDNA量が2倍になる。"},
  "G₁期": {r:"じーわんき", c:"しくみ", d:"間期のはじめ。DNA合成の準備をする時期。"},
  "G₂期": {r:"じーつーき", c:"しくみ", d:"間期の終わり。分裂の準備をする時期。DNA量はG₁期の2倍。"},
  "分裂期": {r:"ぶんれつき", c:"しくみ", d:"M期ともいう。核分裂（前期・中期・後期・終期）と細胞質分裂が起こる時期。"},
  "前期": {r:"ぜんき", c:"しくみ", d:"分裂期のはじめ。染色体が太く短くなって見えるようになり、核膜が消える。紡錘体ができはじめる。"},
  "中期": {r:"ちゅうき", c:"しくみ", d:"染色体が細胞の中央（赤道面）に並ぶ時期。染色体の形や数を観察しやすい。"},
  "後期": {r:"こうき", c:"しくみ", d:"染色体が2つに分かれ、紡錘糸に引かれて両極へ移動する時期。"},
  "終期": {r:"しゅうき", c:"しくみ", d:"染色体が両極に着き、核膜があらわれて2つの核ができる時期。続いて細胞質が分かれる。"},
  "赤道面": {r:"せきどうめん", c:"語句", d:"分裂中の細胞の中央の面。中期に染色体が並ぶ場所。"},
  "紡錘糸": {r:"ぼうすいし", c:"しくみ", d:"分裂期に、染色体を両極へ引っぱる糸。動物細胞では中心体から伸びる。"},
  "細胞板": {r:"さいぼうばん", c:"しくみ", d:"植物細胞の細胞質分裂のとき、細胞の中央にできる仕切り。動物細胞は外側からくびれて分かれる。"},
  "娘細胞": {r:"じょうさいぼう", c:"語句", d:"細胞分裂でできた新しい細胞。分裂する前の細胞は母細胞という。"}
});

UNITS.push({
  id:"U10", no:10, label:"BL-06", abc:"BL06", short:"細胞周期", title:"細胞周期と体細胞分裂", field:"遺伝子とそのはたらき", lv:3,
  catch:"からだの細胞は、分裂してふえます。分裂の前にDNAをコピーし、それをきちんと半分に分けるので、どの細胞も同じ遺伝情報をもてるのです。",
  flowSteps:["細胞周期","分裂期のようす","DNA量の変化","時間の計算"],
  flow:[
    {h:"① 細胞周期 ― 間期と分裂期",
     p:["からだの細胞がふえるときの分裂を[[体細胞分裂]]といいます。分裂してから次の分裂までのひとまわりを[[細胞周期]]といいます。",
        "細胞周期は、分裂していない[[間期]]と、分裂する[[分裂期]]（M期）からなります。",
        "間期は、[[G₁期]]（DNA合成の準備）、[[S期]]（DNAの複製）、[[G₂期]]（分裂の準備）の3つに分かれます。細胞周期のほとんどは間期です。"],
     sim:"u10_cycle",
     point:"細胞周期 ＝ 間期（G₁期 → S期 → G₂期）→ 分裂期（M期）。DNAが複製されるのはS期。",
     exam:"「DNAが複製される時期は？」→ S期。間期の順番もよく出る。"},
    {h:"② 分裂期のようす",
     figs:[{"src":"figs/u10_mitosis.png","note":"動物細胞の体細胞分裂","hs":[[11,40,"間期","核膜があり、染色体は細い糸状で見えにくい。この間にDNAが複製される（S期）。"],[31,40,"前期","染色体が太く短くなって見えるようになる。核膜・核小体が消え、紡錘糸がのび始める。"],[51,40,"中期","染色体が細胞の中央（赤道面）に並ぶ。染色体がいちばん観察しやすい。"],[71,40,"後期","染色体が縦に2つに分かれ、両極へ引っぱられる。"],[90,40,"終期","核膜が現れ、細胞質が2つに分かれる（動物はくびれ、植物は細胞板）。"]]},{"src":"figs/u10_end.png","note":"終期の分かれ方：動物細胞はくびれ、植物細胞は細胞板で2つに分かれる。"},{"src":"figs/ex_U10-4.png","note":"植物細胞の体細胞分裂。A〜Dはどの時期？","hs":[[22,84,"A：後期","染色体が2つに分かれ、両極へ移動する。",1],[45,84,"B：中期","染色体が細胞の中央（赤道面）に並ぶ。",1],[68,84,"C：前期","核の輪郭が消え、ひも状の染色体が見えてくる。",1],[92,84,"D：終期","中央に細胞板ができ、2つの細胞に分かれる（植物細胞）。",1]]}],
     p:["[[前期]]：核の中の染色体が太く短くなって見えるようになります。核膜が消えます。",
        "[[中期]]：染色体が細胞の中央の[[赤道面]]に並びます。染色体がいちばん観察しやすい時期です。",
        "[[後期]]：それぞれの染色体が2つに分かれ、[[紡錘糸]]に引かれて両極へ移動します。",
        "[[終期]]：両極に核膜ができて2つの核になり、細胞質も分かれます。動物細胞は外側からくびれ、植物細胞は中央に[[細胞板]]ができて分かれます。"],
     point:"前期（染色体が見える・核膜消える）→ 中期（赤道面に並ぶ）→ 後期（両極へ）→ 終期（核が2つ・細胞質分裂）",
     exam:"図を見て各期の名前を答える問題、「中期の説明として正しいもの」を選ぶ問題がよく出る。"},
    {h:"③ DNA量の変化",
     p:["G₁期の細胞のDNA量を1とすると、S期でDNAが複製されてだんだんふえ、G₂期には2になります。",
        "分裂期の終わりに細胞が2つに分かれると、それぞれの[[娘細胞]]のDNA量は1にもどります。",
        "こうして、体細胞分裂でできた2つの細胞は、もとの細胞とまったく同じ遺伝情報をもちます。"],
     sim:"u10_dna",
     point:"DNA量：G₁期 1 → S期でふえる → G₂期 2 → 分裂後 1。娘細胞は母細胞と同じ遺伝情報。",
     exam:"DNA量の変化のグラフで、どこがS期か、どこで半分になるかを読みとる問題が出る。"},
    {h:"④ 各時期の長さの計算",
     p:["細胞分裂がさかんな組織（タマネギの根の先など）を観察すると、各時期の細胞の数の割合は、その時期にかかる時間の割合に比例します。",
        "たとえば細胞周期が24時間で、観察した240個のうち間期の細胞が216個なら、間期の時間は 24時間 × 216 ÷ 240 ＝ 21.6時間 です。",
        "観察では、タマネギの根の先を塩酸で処理して細胞をはなれやすくし、酢酸オルセイン液で染色体を染めます。"],
     sim:"u10_time",
     point:"その時期の時間 ＝ 細胞周期の時間 × その時期の細胞数 ÷ 全部の細胞数",
     exam:"この計算はテストでとてもよく出る。数え方と比例の考え方をおさえよう。"}
  ],
  quiz:[
    {q:"細胞分裂が終わってから次の分裂が終わるまでのひとまわりを何というか。",c:["細胞周期","体細胞分裂","減数分裂","複製"],e:"間期と分裂期をくり返す。"},
    {q:"DNAが複製される時期はどれか。",c:["S期","G₁期","G₂期","M期"],e:"S期＝DNA合成期。"},
    {q:"間期の順番として正しいものはどれか。",c:["G₁期 → S期 → G₂期","S期 → G₁期 → G₂期","G₂期 → S期 → G₁期","G₁期 → G₂期 → S期"],e:"準備 → 複製 → 準備。"},
    {q:"染色体が赤道面に並ぶのは、分裂期のどの時期か。",c:["中期","前期","後期","終期"],e:"中期は染色体を観察しやすい。"},
    {q:"染色体が2つに分かれて両極へ移動するのはどの時期か。",c:["後期","前期","中期","終期"],e:"紡錘糸に引かれる。"},
    {q:"植物細胞の細胞質分裂で、中央にできる仕切りを何というか。",c:["細胞板","細胞膜","核膜","赤道面"],e:"動物細胞は外側からくびれる。"},
    {q:"G₁期のDNA量を1とすると、G₂期のDNA量はいくつか。",c:["2","1","0.5","4"],e:"S期で2倍になる。"},
    {q:"体細胞分裂でできた娘細胞1個のDNA量は、G₁期の細胞とくらべてどうか。",c:["同じ","2倍","半分","4倍"],e:"分裂で半分ずつ分けて1にもどる。"},
    {q:"細胞周期が24時間の組織で、240個中216個が間期だった。間期の時間は何時間か。",c:["21.6時間","2.4時間","12時間","216時間"],e:"24×216÷240＝21.6。",t:"n"},
    {q:"細胞周期が20時間の組織で、200個中10個が分裂期だった。分裂期の時間は何時間か。",c:["1時間","10時間","2時間","19時間"],e:"20×10÷200＝1。",t:"n"},
    {q:"体細胞分裂の中期の説明として正しいものはどれか。",c:["染色体が細胞の中央に並ぶ","核膜があらわれて核が2つになる","染色体が両極へ移動する","DNAが複製される"],e:"核が2つ＝終期、両極へ＝後期、DNA複製＝S期。",t:"n"},
    {q:"体細胞分裂でできた2つの細胞の遺伝情報について正しいものはどれか。",c:["母細胞と同じ遺伝情報をもつ","母細胞の半分の遺伝情報をもつ","2つの細胞で遺伝情報がちがう","遺伝情報をもたない"],e:"複製したDNAを等しく分けるため。",t:"n"}
  ]
});

SIMS.u10_cycle = {
  title:"細胞周期をまわしてみよう",
  html:`<svg viewBox="0 -18 360 215" role="img" aria-label="細胞周期の円グラフ"><g class="ring"></g><text class="ct" x="180" y="100" font-size="16" text-anchor="middle"></text></svg><div class="simctl"><button data-c="next">次の時期へ ▶</button></div><p class="simmsg"></p>`,
  init(el){const P=[["G₁期",0.35,"#7fb3d5","<b>G₁期</b>：DNA合成の準備をする。"],["S期",0.3,"#e5533c","<b>S期</b>：<b>DNAが複製</b>される（DNA量が2倍に）。"],["G₂期",0.25,"#e8a33d","<b>G₂期</b>：分裂の準備をする。"],["M期（分裂期）",0.1,"#2f9e44","<b>分裂期（M期）</b>：前期→中期→後期→終期。いちばん短い。"]];let i=0;
    const arc=(a0,a1,r)=>{const p=a=>[180+r*Math.sin(a*2*Math.PI),95-r*Math.cos(a*2*Math.PI)];const [x0,y0]=p(a0),[x1,y1]=p(a1);return `M${x0} ${y0} A${r} ${r} 0 ${a1-a0>0.5?1:0} 1 ${x1} ${y1}`};
    const draw=()=>{let a=0,h="";P.forEach((p,k)=>{const b=a+p[1];h+=`<path d="${arc(a,b-0.005,70)}" fill="none" stroke="${p[2]}" stroke-width="${k===i?30:20}" opacity="${k===i?1:.45}"/>`;const m=(a+b)/2;h+=`<text x="${180+100*Math.sin(m*2*Math.PI)}" y="${100-100*Math.cos(m*2*Math.PI)}" font-size="12" text-anchor="middle">${p[0]}</text>`;a=b});
      SV.q(el,".ring").innerHTML=h;SV.q(el,".ct").textContent=i<3?"間期":"分裂期";SV.msg(el,P[i][3])};
    el.addEventListener("click",ev=>{if(ev.target.closest("[data-c]")){i=(i+1)%4;draw()}});draw();}
};
SIMS.u10_mitosis = {
  title:"分裂期のようす（動物細胞）",
  html:`<svg viewBox="0 0 360 160" role="img" aria-label="体細胞分裂のようす"><g class="cell"></g></svg><div class="simctl"><button data-p="0">前期</button><button data-p="1">中期</button><button data-p="2">後期</button><button data-p="3">終期</button></div><p class="simmsg"></p>`,
  init(el){const chr=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-3" y="-11" width="6" height="22" rx="3" fill="#8e44ad"/></g>`;
    const D=[()=>`<ellipse cx="180" cy="80" rx="95" ry="62" fill="#fdeee8" stroke="#d9826b" stroke-width="2"/><circle cx="180" cy="80" r="38" fill="none" stroke="#b9a" stroke-dasharray="4"/>`+chr(165,70,20)+chr(190,90,-30)+chr(195,65,70)+chr(168,95,100),
      ()=>`<ellipse cx="180" cy="80" rx="95" ry="62" fill="#fdeee8" stroke="#d9826b" stroke-width="2"/><line x1="180" y1="22" x2="180" y2="138" stroke="#aaa" stroke-dasharray="3"/>`+[50,68,88,106].map(y=>`<line x1="95" y1="80" x2="175" y2="${y}" stroke="#bbb"/><line x1="265" y1="80" x2="185" y2="${y}" stroke="#bbb"/>`+chr(180,y,90)).join(""),
      ()=>`<ellipse cx="180" cy="80" rx="110" ry="58" fill="#fdeee8" stroke="#d9826b" stroke-width="2"/>`+[55,70,90,105].map(y=>chr(125,y,90)+chr(235,y,90)+`<line x1="85" y1="80" x2="120" y2="${y}" stroke="#bbb"/><line x1="275" y1="80" x2="240" y2="${y}" stroke="#bbb"/>`).join(""),
      ()=>`<path d="M75 80 q0 -60 100 -50 q5 50 0 100 q-100 10 -100 -50z" fill="#fdeee8" stroke="#d9826b" stroke-width="2"/><path d="M285 80 q0 -60 -100 -50 q-5 50 0 100 q100 10 100 -50z" fill="#fdeee8" stroke="#d9826b" stroke-width="2"/><circle cx="125" cy="80" r="28" fill="#f4e8f7" stroke="#b9a"/><circle cx="235" cy="80" r="28" fill="#f4e8f7" stroke="#b9a"/>`];
    const M=["<b>前期</b>：染色体が太く短くなって見えてくる。<b>核膜が消える</b>。","<b>中期</b>：染色体が<b>赤道面（中央）に並ぶ</b>。紡錘糸が染色体につく。","<b>後期</b>：染色体が2つに分かれ、<b>両極へ移動</b>。","<b>終期</b>：核膜ができて<b>核が2つ</b>に。細胞質がくびれて分かれる（植物では細胞板）。"];
    const draw=i=>{SV.q(el,".cell").innerHTML=D[i]();SV.msg(el,M[i]);SV.qa(el,"[data-p]").forEach(x=>x.classList.toggle("on",+x.dataset.p===i))};
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-p]");if(b)draw(+b.dataset.p)});draw(0);}
};
SIMS.u10_dna = {
  title:"DNA量の変化のグラフ",
  html:`<svg viewBox="0 0 360 170" role="img" aria-label="DNA量のグラフ"><line x1="40" y1="20" x2="40" y2="140" stroke="var(--sub)"/><line x1="40" y1="140" x2="340" y2="140" stroke="var(--sub)"/><text x="34" y="104" font-size="11" text-anchor="end">1</text><text x="34" y="54" font-size="11" text-anchor="end">2</text><text x="12" y="80" font-size="10" fill="var(--sub)" transform="rotate(-90 12 80)" text-anchor="middle">DNA量</text>
  <path d="M40 100 H120 L190 50 H280 V100 H340" fill="none" stroke="#3d6fd6" stroke-width="3"/><g class="lb" font-size="11" text-anchor="middle"><text x="80" y="156">G₁期</text><text x="155" y="156">S期</text><text x="235" y="156">G₂期・M期</text><text x="310" y="156">娘細胞</text></g><rect class="hl" y="20" height="120" fill="#e8a33d" opacity=".2"/></svg>
  <div class="simctl"><button data-g="0">G₁期</button><button data-g="1">S期</button><button data-g="2">G₂期</button><button data-g="3">分裂後</button></div><p class="simmsg"></p>`,
  init(el){const G=[[40,80,"G₁期：DNA量は<b>1</b>"],[120,70,"S期：DNAが<b>複製</b>されて、1から2へふえていく"],[190,90,"G₂期〜分裂期：DNA量は<b>2</b>"],[280,60,"分裂が終わると、それぞれの娘細胞は<b>1</b>にもどる"]];
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-g]");if(!b)return;const g=G[+b.dataset.g],h=SV.q(el,".hl");h.setAttribute("x",g[0]);h.setAttribute("width",g[1]);SV.msg(el,g[2]);SV.qa(el,"[data-g]").forEach(x=>x.classList.toggle("on",x===b))});}
};
SIMS.u10_time = {
  title:"細胞の数から時間を求めよう",
  html:`<svg viewBox="0 0 360 60" role="img" aria-label="細胞数の帯グラフ"><g class="bar"></g></svg><div class="simctl"><button data-t="0">問題1</button><button data-t="1">問題2</button><button data-t="2">問題3</button></div><p class="simmsg"></p>`,
  init(el){const T=[[24,216,24],[20,190,10],[30,180,20]];
    const draw=i=>{const [h,a,m]=T[i],n=a+m,w=320*a/n;SV.q(el,".bar").innerHTML=`<rect x="20" y="12" width="${w}" height="34" fill="#7fb3d5"/><rect x="${20+w}" y="12" width="${320-w}" height="34" fill="#2f9e44"/><text x="${20+w/2}" y="34" font-size="12" text-anchor="middle">間期 ${a}個</text><text x="${20+w+(320-w)/2}" y="34" font-size="11" text-anchor="middle" fill="#fff">${m}個</text>`;
      SV.msg(el,`細胞周期${h}時間、間期${a}個・分裂期${m}個（合計${n}個）<br>間期＝${h}×${a}÷${n}＝<b>${+(h*a/n).toFixed(2)}時間</b>　分裂期＝${h}×${m}÷${n}＝<b>${+(h*m/n).toFixed(2)}時間</b>`);SV.qa(el,"[data-t]").forEach(x=>x.classList.toggle("on",+x.dataset.t===i))};
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-t]");if(b)draw(+b.dataset.t)});draw(0);}
};
