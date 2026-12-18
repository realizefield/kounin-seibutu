/* ================= U05 BL-01 光合成のしくみと光合成色素 ================= */
Object.assign(TERMS,{
  "光合成": {r:"こうごうせい", c:"しくみ", d:"植物などが、光エネルギーを使って、二酸化炭素と水から有機物（デンプンなど）をつくり、酸素を出すはたらき。葉緑体で行われる。同化の代表例。", tip:"材料＝二酸化炭素・水、できるもの＝有機物・酸素。呼吸とは逆の関係。", rel:["呼吸","葉緑体"]},
  "有機物": {r:"ゆうきぶつ", c:"物質", d:"炭素をふくみ、生物がつくる物質。デンプン・糖・タンパク質・脂肪など。燃やすと二酸化炭素と水ができる。"},
  "気孔": {r:"きこう", c:"しくみ", d:"葉の表皮にある小さなすきま。2つの孔辺細胞にかこまれている。二酸化炭素・酸素の出入りや、水蒸気が出ていく（蒸散）出入り口。葉の裏側に多い。"},
  "道管": {r:"どうかん", c:"しくみ", d:"根から吸収した水や水にとけた養分を、茎や葉へ運ぶ管。"},
  "師管": {r:"しかん", c:"しくみ", d:"葉でつくられた糖（有機物）を、植物のからだ全体へ運ぶ管。"},
  "維管束": {r:"いかんそく", c:"しくみ", d:"道管と師管が集まって束になったもの。葉では葉脈として見える。"},
  "同化デンプン": {r:"どうかでんぷん", c:"物質", d:"光合成でつくられ、葉緑体の中に一時的にたくわえられるデンプン。夜のうちに水にとけやすいショ糖に変えられ、師管で運ばれる。"},
  "ショ糖": {r:"しょとう", c:"物質", d:"砂糖の主成分。光合成でつくった有機物は、ショ糖の形で師管を通って運ばれる。"},
  "光合成色素": {r:"こうごうせいしきそ", c:"物質", d:"光合成に使う光を吸収する色素。クロロフィルa・クロロフィルb・カロテン・キサントフィルなど。"},
  "クロロフィル": {r:"くろろふぃる", c:"物質", d:"葉緑体にふくまれる緑色の色素。おもに青色と赤色の光を吸収し、緑色の光はあまり吸収しない。クロロフィルaは青緑色で光合成の中心、クロロフィルbは黄緑色。"},
  "カロテン": {r:"かろてん", c:"物質", d:"橙色の光合成色素。ニンジンに多い。クロロフィルを助ける補助色素。"},
  "キサントフィル": {r:"きさんとふぃる", c:"物質", d:"黄色の光合成色素。補助色素の一つ。秋にイチョウが黄色くなるのは、クロロフィルがこわれてキサントフィルなどの色が目立つから。"},
  "吸収スペクトル": {r:"きゅうしゅうすぺくとる", c:"語句", d:"光の色（波長）ごとに、色素がどれだけ光を吸収するかを表したグラフ。クロロフィルは青と赤の光をよく吸収する。"},
  "ペーパークロマトグラフィー": {r:"ぺーぱーくろまとぐらふぃー", c:"道具", d:"ろ紙に色素をつけて溶媒をしみこませ、色素ごとに進む速さのちがいで分ける方法。光合成色素を分けるのに使う。上からカロテン・キサントフィル・クロロフィルa・クロロフィルbの順に並ぶ。"}
});

UNITS.push({
  id:"U05", no:5, label:"BL-01", abc:"BL01", short:"光合成", title:"光合成のしくみと光合成色素", field:"代謝（光合成）", lv:1,
  catch:"植物は、食べ物を食べなくても生きていけます。光を使って自分で栄養（有機物）をつくれるからです。このはたらきを光合成といいます。",
  flowSteps:["光合成とは","葉のつくり","有機物のゆくえ","光合成色素","葉が緑に見えるわけ"],
  flow:[
    {h:"① 光合成とは",
     figs:[{"src":"figs/u05_photo.jpg"}],
     p:["[[光合成]]は、葉の細胞の中にある[[葉緑体]]で行われます。",
        "根から吸収した水と、[[気孔]]から取り入れた二酸化炭素を材料にして、光エネルギーを使って[[有機物]]（デンプンなど）をつくり、酸素を出します。",
        "光合成と呼吸は、材料とできるものが逆の関係になっています。"],
     point:"二酸化炭素 ＋ 水 ＋ 光エネルギー → 有機物（デンプン）＋ 酸素。場所は葉緑体。",
     exam:"光合成の材料（二酸化炭素・水）と、できるもの（有機物・酸素）がよく出る。"},
    {h:"② 葉のつくり（道管・師管・維管束）",
     figs:[{"src":"figs/u05_leaf.jpg"}],
     p:["根から吸収した水は[[道管]]を通って葉へ運ばれます。",
        "葉でつくられた糖は[[師管]]を通って、からだ全体へ運ばれます。",
        "道管と師管が束になったものを[[維管束]]といい、葉では葉脈として見えます。",
        "気孔は葉の裏側に多く、二酸化炭素や酸素の出入り口です。水蒸気もここから出ていきます（蒸散）。"],
     point:"道管＝水を運ぶ（根→葉）／師管＝糖を運ぶ（葉→全体）／維管束＝道管＋師管（葉では葉脈）",
     exam:"道管と師管を取りちがえないこと。「道」は「水の通り道」と覚えよう。"},
    {h:"③ つくられた有機物のゆくえ",
     p:["光合成でつくられた有機物は、まず[[同化デンプン]]として葉緑体の中にたくわえられます。",
        "夜になると、水にとけやすい[[ショ糖]]に変えられ、師管を通って根・茎・果実・種子へ運ばれます。",
        "運ばれた先で、呼吸のエネルギー源として使われたり、デンプンなどとしてたくわえられたりします。イモや種子にデンプンが多いのはこのためです。"],
     point:"葉でデンプン（同化デンプン）→ ショ糖に変えて師管で運ぶ → 根・種子・果実などでたくわえる",
     exam:"「葉でつくられた有機物はどの形で、どの管を通って運ばれるか」→ ショ糖、師管。"},
    {h:"④ 光合成色素",
     p:["葉緑体には、光を吸収するいくつかの[[光合成色素]]があります。",
        "中心になるのは青緑色の[[クロロフィル]]aです。黄緑色のクロロフィルb、橙色の[[カロテン]]、黄色の[[キサントフィル]]が、光を集めて助けます。",
        "これらの色素は[[ペーパークロマトグラフィー]]で分けることができます。"],
     sim:"u05_chroma",
     point:"クロロフィルa（青緑・中心）／クロロフィルb（黄緑）／カロテン（橙）／キサントフィル（黄）",
     exam:"色素の名前と色の組み合わせ、クロマトグラフィーの並び順が出る。"},
    {h:"⑤ 葉が緑色に見えるわけ",
     figs:[{"src":"figs/u05_spec.png","note":"クロロフィルは青紫と赤の光をよく吸収し、緑の光はあまり吸収しない（反射・透過する）ので、葉は緑色に見える。"}],
     p:["光の色ごとに、色素がどれだけ光を吸収するかを表したグラフを[[吸収スペクトル]]といいます。",
        "クロロフィルは、青色と赤色の光をよく吸収します。緑色の光はほとんど吸収されず、反射したり通りぬけたりします。",
        "その緑色の光が目に入るので、葉は緑色に見えるのです。光合成には、おもに青色と赤色の光が使われます。"],
     sim:"u05_spec",
     point:"クロロフィルは青と赤の光をよく吸収。緑の光は吸収しない（反射・透過）→ 葉は緑に見える。",
     exam:"「光合成に有効な光の色は？」→ 赤と青。「葉が緑色に見える理由」も出る。"}
  ],
  quiz:[
    {q:"光合成が行われる細胞小器官はどれか。",c:["葉緑体","ミトコンドリア","核","リボソーム"],e:"葉緑体にクロロフィルがある。"},
    {q:"光合成の材料の組み合わせはどれか。",c:["二酸化炭素と水","酸素と水","有機物と酸素","二酸化炭素と酸素"],e:"できるのは有機物と酸素。"},
    {q:"光合成でできる気体はどれか。",c:["酸素","二酸化炭素","窒素","水素"],e:"光合成で酸素が出る。"},
    {q:"根から吸収した水を葉へ運ぶ管はどれか。",c:["道管","師管","気孔","葉脈"],e:"道管＝水。"},
    {q:"葉でつくった糖を各部へ運ぶ管はどれか。",c:["師管","道管","気孔","表皮"],e:"師管＝糖。"},
    {q:"道管と師管が集まって束になったものを何というか。",c:["維管束","形成層","気孔","葉緑体"],e:"葉では葉脈になる。"},
    {q:"光合成でつくられ、葉緑体に一時的にたくわえられる物質はどれか。",c:["同化デンプン","ショ糖","脂肪","タンパク質"],e:"運ぶときはショ糖に変える。"},
    {q:"光合成の中心となる青緑色の色素はどれか。",c:["クロロフィルa","クロロフィルb","カロテン","キサントフィル"],e:"クロロフィルbは黄緑色。"},
    {q:"ニンジンに多くふくまれる橙色の色素はどれか。",c:["カロテン","キサントフィル","クロロフィルa","アントシアン"],e:"カロテンは補助色素。"},
    {q:"クロロフィルがよく吸収する光の色の組み合わせはどれか。",c:["青色と赤色","緑色と黄色","黄色と橙色","緑色と青色"],e:"緑色はほとんど吸収しない。"},
    {q:"葉が緑色に見える理由として正しいものはどれか。",c:["緑色の光をあまり吸収せず、反射・透過するから","緑色の光をよく吸収するから","赤色の光を反射するから","すべての光を吸収するから"],e:"吸収されなかった緑色の光が目に入る。",t:"n"},
    {q:"光合成でつくられた有機物のゆくえとして正しいものはどれか。",c:["ショ糖に変えられ、師管を通って運ばれる","デンプンのまま道管を通って運ばれる","酸素に変えられ、気孔から出ていく","タンパク質に変えられ、道管で運ばれる"],e:"有機物の輸送は師管。",t:"n"}
  ]
});

SIMS.u05_photo = {
  title:"光合成 ― 材料を入れて光を当てよう",
  html:`<svg viewBox="0 0 360 160" role="img" aria-label="光合成のモデル"><ellipse cx="180" cy="85" rx="70" ry="42" fill="#3fa34d" opacity=".85"/><text x="180" y="90" font-size="14" text-anchor="middle" fill="#fff">葉緑体</text><text class="sun" x="180" y="28" font-size="28" text-anchor="middle" opacity=".2">☀</text>
  <text class="in1" x="40" y="60" font-size="13" opacity=".2">CO₂ →</text><text class="in2" x="40" y="120" font-size="13" opacity=".2">水 →</text><text class="o1" x="268" y="60" font-size="13" opacity=".1">→ 酸素</text><text class="o2" x="268" y="120" font-size="13" opacity=".1">→ デンプン</text></svg>
  <div class="simctl"><button data-i="in1">二酸化炭素</button><button data-i="in2">水</button><button data-i="sun">光</button><button data-i="r">はじめから</button></div>
  <p class="simmsg">材料と光をそろえよう。</p>`,
  init(el){let s={};const up=()=>{["in1","in2","sun"].forEach(k=>SV.q(el,"."+k).setAttribute("opacity",s[k]?1:.2));const all=s.in1&&s.in2&&s.sun;["o1","o2"].forEach(k=>SV.q(el,"."+k).setAttribute("opacity",all?1:.1));
      SV.msg(el,all?"光合成が起きた！ <b>デンプン（有機物）</b>ができて、<b>酸素</b>が出た。":`あと：${[!s.in1&&"二酸化炭素",!s.in2&&"水",!s.sun&&"光"].filter(Boolean).join("・")}`)};
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-i]");if(!b)return;if(b.dataset.i==="r")s={};else s[b.dataset.i]=1;up()});}
};
SIMS.u05_tube = {
  title:"道管と師管 ― 何を運ぶ？",
  html:`<svg viewBox="0 0 360 170" role="img" aria-label="道管と師管"><rect x="120" y="15" width="40" height="140" fill="#cfe8fb" stroke="#3d6fd6"/><rect x="200" y="15" width="40" height="140" fill="#fbe3c8" stroke="#e8913c"/><text x="140" y="168" font-size="12" text-anchor="middle">道管</text><text x="220" y="168" font-size="12" text-anchor="middle">師管</text><text x="40" y="25" font-size="13">葉</text><text x="40" y="150" font-size="13">根</text><g class="mv"></g></svg>
  <div class="simctl"><button data-t="d">道管を流す</button><button data-t="s">師管を流す</button></div>
  <p class="simmsg"></p>`,
  init(el){el.addEventListener("click",ev=>{const b=ev.target.closest("[data-t]");if(!b)return;const d=b.dataset.t==="d";let h="";for(let k=0;k<4;k++){h+=`<text x="${d?140:220}" font-size="16" text-anchor="middle">${d?"💧":"🍬"}<animate attributeName="y" from="${d?150:30}" to="${d?30:150}" dur="2s" begin="${k*.5}s" repeatCount="indefinite"/></text>`}
    SV.q(el,".mv").innerHTML=h;SV.qa(el,"[data-t]").forEach(x=>x.classList.toggle("on",x===b));SV.msg(el,d?"<b>道管</b>：根から吸った<b>水</b>を、上の葉へ運ぶ。":"<b>師管</b>：葉でつくった<b>糖（ショ糖）</b>を、根や果実など全体へ運ぶ。")});}
};
SIMS.u05_chroma = {
  title:"ペーパークロマトグラフィー",
  html:`<svg viewBox="0 0 360 180" role="img" aria-label="ろ紙の色素の分離"><rect x="150" y="10" width="60" height="160" fill="#fdfdf8" stroke="var(--sub)"/><rect class="sol" x="150" y="150" width="60" height="20" fill="#cfe8fb"/><line x1="150" y1="140" x2="210" y2="140" stroke="#bbb" stroke-dasharray="3"/><g class="sp"></g><g class="lb"></g></svg>
  <div class="simctl"><button data-r="go">溶媒をしみこませる</button><button data-r="0">もどす</button></div>
  <p class="simmsg">ろ紙の下の線に、葉の色素をつけました。</p>`,
  init(el){const C=[["カロテン","#f28c28",28],["キサントフィル","#f2d22e",55],["クロロフィルa","#1f8a5b",85],["クロロフィルb","#9acd32",105]];
    const draw=go=>{let h="",l="";C.forEach(([n,c,y])=>{const yy=go?y:140;h+=`<ellipse cx="180" cy="${yy}" rx="16" ry="6" fill="${c}" style="transition:cy 2s"/>`;if(go)l+=`<text x="220" y="${y+4}" font-size="12">${n}</text>`});
      SV.q(el,".sp").innerHTML=h;SV.q(el,".lb").innerHTML=l};draw(false);
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-r]");if(!b)return;const go=b.dataset.r==="go";draw(false);if(go)requestAnimationFrame(()=>requestAnimationFrame(()=>{const es=SV.qa(el,".sp ellipse");C.forEach((c,i)=>{es[i].style.cy=c[2]+"px"});setTimeout(()=>draw(true),2000)}));
      SV.msg(el,go?"色素ごとに進む速さがちがうので分かれる。上から<b>カロテン（橙）・キサントフィル（黄）・クロロフィルa（青緑）・クロロフィルb（黄緑）</b>":"ろ紙の下の線に、葉の色素をつけました。")});}
};
SIMS.u05_spec = {
  title:"どの色の光を吸収する？",
  html:`<svg viewBox="0 0 360 170" role="img" aria-label="吸収スペクトル"><defs><linearGradient id="u05g" x1="0" x2="1"><stop offset="0" stop-color="#5b3cc4"/><stop offset=".2" stop-color="#2a6fdb"/><stop offset=".4" stop-color="#2fb34a"/><stop offset=".6" stop-color="#f2d22e"/><stop offset=".8" stop-color="#f28c28"/><stop offset="1" stop-color="#d6273a"/></linearGradient></defs>
  <rect x="40" y="140" width="300" height="12" fill="url(#u05g)"/><path d="M40 60 C60 20,80 20,95 40 C110 70,130 120,170 128 C210 132,230 125,250 100 C265 70,275 40,290 45 C305 55,320 120,340 130" fill="none" stroke="#1f8a5b" stroke-width="3"/><text x="45" y="165" font-size="10" fill="var(--sub)">400nm（青紫）</text><text x="335" y="165" font-size="10" text-anchor="end" fill="var(--sub)">700nm（赤）</text><text x="20" y="80" font-size="10" fill="var(--sub)" transform="rotate(-90 20 80)" text-anchor="middle">吸収の強さ</text><rect class="pick" x="0" y="10" width="0" height="130" fill="#fff" opacity=".35"/></svg>
  <div class="simctl"><button data-l="b">青い光</button><button data-l="g">緑の光</button><button data-l="r">赤い光</button></div>
  <p class="simmsg">クロロフィルの吸収スペクトル。光の色を選ぼう。</p>`,
  init(el){const L={b:[60,70,"<b>青い光</b>：よく吸収される → 光合成に使われる"],g:[150,70,"<b>緑の光</b>：ほとんど吸収されない → 反射・透過して目に入る。だから<b>葉は緑色</b>に見える"],r:[255,70,"<b>赤い光</b>：よく吸収される → 光合成に使われる"]};
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-l]");if(!b)return;const x=L[b.dataset.l];const p=SV.q(el,".pick");p.setAttribute("x",x[0]);p.setAttribute("width",x[1]);SV.msg(el,x[2]);SV.qa(el,"[data-l]").forEach(y=>y.classList.toggle("on",y===b))});}
};
