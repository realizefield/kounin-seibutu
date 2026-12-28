/* ================= U03 細胞③ 代謝・ATP・酵素 ================= */
Object.assign(TERMS,{
  "代謝": {r:"たいしゃ", c:"しくみ", d:"生物の体内（細胞内）で起こる、物質の合成や分解などすべての化学反応。同化と異化に分けられる。"},
  "同化": {r:"どうか", c:"しくみ", d:"簡単な物質から複雑な物質（有機物）を合成する反応。エネルギーを吸収する（使う）。例：光合成。", tip:"同化＝合成＝エネルギーを使う。光合成は同化。", rel:["異化"]},
  "異化": {r:"いか", c:"しくみ", d:"複雑な物質（有機物）を簡単な物質に分解して、エネルギーを取り出す反応。例：呼吸。", tip:"異化＝分解＝エネルギーを取り出す。呼吸は異化。", rel:["同化"]},
  "ATP": {r:"エーティーピー", c:"物質", d:"アデノシン三リン酸。生物がエネルギーをやりとりするときに使う物質（エネルギーの通貨）。アデニン（塩基）とリボース（糖）に3つのリン酸がついたもの。", tip:"ATP→ADP＋リン酸 のときエネルギーが出る。すべての生物が使う。", rel:["ADP","高エネルギーリン酸結合"]},
  "ADP": {r:"エーディーピー", c:"物質", d:"アデノシン二リン酸。ATPからリン酸が1つとれたもの。呼吸などで得たエネルギーで、リン酸と結びついてATPにもどる。"},
  "高エネルギーリン酸結合": {r:"こうえねるぎーりんさんけつごう", c:"しくみ", d:"ATPのリン酸どうしの結合。切れるときに多くのエネルギーが出る。ATPには2か所ある。"},
  "アデニン": {r:"あでにん", c:"物質", d:"DNAやRNA、ATPにふくまれる塩基の一つ。記号A。DNAではチミン（T）、RNAではウラシル（U）と対になる。"},
  "リボース": {r:"りぼーす", c:"物質", d:"ATPやRNAにふくまれる糖。DNAの糖はデオキシリボース。"},
  "酵素": {r:"こうそ", c:"物質", d:"体内の化学反応を速める触媒としてはたらくタンパク質。反応の前後で自分は変化しないので、くり返し使える。", tip:"酵素の主成分はタンパク質。だから高温で変性してはたらかなくなる（失活）。", rel:["触媒","基質特異性","失活"]},
  "触媒": {r:"しょくばい", c:"語句", d:"自分自身は変化せずに、化学反応を速める物質。酵素は生体触媒。無機触媒の例は酸化マンガン（Ⅳ）。"},
  "基質": {r:"きしつ", c:"語句", d:"酵素がはたらきかける相手の物質。アミラーゼの基質はデンプン、カタラーゼの基質は過酸化水素。"},
  "基質特異性": {r:"きしつとくいせい", c:"しくみ", d:"酵素が決まった物質（基質）にだけはたらく性質。酵素の活性部位と基質が、鍵と鍵穴のように合う。"},
  "活性部位": {r:"かっせいぶい", c:"しくみ", d:"酵素の中で、基質と結びつく特別な形の部分。"},
  "最適温度": {r:"さいてきおんど", c:"語句", d:"酵素がいちばんよくはたらく温度。ヒトの酵素は約35〜40℃。"},
  "最適pH": {r:"さいてきぴーえいち", c:"語句", d:"酵素がいちばんよくはたらくpH。ペプシンは約2（強い酸性）、だ液アミラーゼは約7（中性）、トリプシンは約8（弱アルカリ性）。"},
  "失活": {r:"しっかつ", c:"しくみ", d:"高温や強い酸・アルカリで酵素（タンパク質）の形がこわれ、はたらきを失うこと。冷やしても元にもどらない。"},
  "アミラーゼ": {r:"あみらーぜ", c:"物質", d:"デンプンを分解して麦芽糖（マルトース）にする酵素。だ液やすい液にふくまれる。"},
  "ペプシン": {r:"ぺぷしん", c:"物質", d:"胃液にふくまれ、タンパク質を分解する酵素。最適pHは約2（強い酸性）。"},
  "トリプシン": {r:"とりぷしん", c:"物質", d:"すい液にふくまれ、タンパク質を分解する酵素。最適pHは約8（弱アルカリ性）。"},
  "リパーゼ": {r:"りぱーぜ", c:"物質", d:"すい液にふくまれ、脂肪を脂肪酸とモノグリセリドに分解する酵素。"},
  "カタラーゼ": {r:"かたらーぜ", c:"物質", d:"過酸化水素（H₂O₂）を水と酸素に分解する酵素。肝臓などほとんどの細胞にある。レバーやダイコンに過酸化水素水を加えると酸素のあわが出る。"},
  "ヨウ素液": {r:"ようそえき", c:"道具", d:"デンプンがあると青紫色になる試薬。加熱はいらない。"},
  "ベネジクト液": {r:"べねじくとえき", c:"道具", d:"糖（麦芽糖・ブドウ糖）があると、加熱したときに赤かっ色の沈殿ができる試薬。もとの色は青色。"}
});

UNITS.push({
  id:"U03", no:3, label:"細胞③", abc:"saibou3", short:"代謝・酵素", title:"代謝・ATP・酵素", field:"生物の特徴（代謝）", lv:3,
  catch:"生きている細胞の中では、物質をつくったり分解したりする反応が休みなく起きています。そのエネルギーのやりとりをするATPと、反応を助ける酵素を学びましょう。",
  flowSteps:["代謝（同化・異化）","ATP","酵素のはたらき","温度・pHと酵素","酵素の実験"],
  flow:[
    {h:"① 代謝 ― 同化と異化",
     figs:[{"src":"figs/u03_meta.jpg"}],
     p:["生物の体内で起こるすべての化学反応を[[代謝]]といいます。",
        "簡単な物質から複雑な有機物をつくる反応を[[同化]]といいます。同化はエネルギーを使います。光合成が代表例です。",
        "有機物を分解してエネルギーを取り出す反応を[[異化]]といいます。呼吸が代表例です。"],
     sim:"u03_meta",
     point:"同化＝合成（エネルギーを使う）例：光合成／異化＝分解（エネルギーを取り出す）例：呼吸",
     exam:"「呼吸は異化」「光合成は同化」の組み合わせは必ず覚える。"},
    {h:"② エネルギーの通貨 ATP",
     figs:[{"src":"figs/u03_atp.png","note":"左がATP（アデノシン三リン酸）、右がADP（アデノシン二リン酸）。リン酸が1つはずれるとエネルギーが取り出される。"}],
     p:["生物は、エネルギーを[[ATP]]（アデノシン三リン酸）という物質の形でやりとりします。ATPはすべての生物が使うので「エネルギーの通貨」とよばれます。",
        "ATPは、[[アデニン]]という塩基と[[リボース]]という糖に、リン酸が3つつながったものです。リン酸どうしの結合を[[高エネルギーリン酸結合]]といいます。",
        "ATPからリン酸が1つはずれて[[ADP]]になるとき、エネルギーが出ます。このエネルギーで筋肉を動かしたり、物質を合成したりします。",
        "ADPは、呼吸で取り出したエネルギーを使って、ふたたびATPにもどります。"],
     sim:"u03_atp",
     point:"ATP（リン酸3つ）→ ADP（リン酸2つ）＋リン酸 ＋ エネルギー。呼吸でATPを再生する。",
     exam:"ATPの構成（アデニン＋リボース＋リン酸3つ）と、ATP→ADPでエネルギーが出ることが問われる。"},
    {h:"③ 酵素のはたらき",
     p:["体の中の化学反応は、[[酵素]]が助けることで、体温くらいの温度でも速く進みます。酵素は、自分は変化せずに反応を速める[[触媒]]としてはたらきます。",
        "酵素の主成分はタンパク質です。反応の後も変化しないので、何度でもくり返し使えます。",
        "酵素が作用する相手を[[基質]]といいます。酵素の[[活性部位]]に合う基質にだけはたらきます。これを[[基質特異性]]といい、鍵と鍵穴の関係にたとえられます。"],
     sim:"u03_key",
     point:"酵素＝タンパク質でできた触媒。くり返し使える。決まった基質にだけはたらく（基質特異性）。",
     exam:"「酵素はどんな物質にもはたらく」は誤り。アミラーゼ＝デンプン、ペプシン・トリプシン＝タンパク質、リパーゼ＝脂肪、カタラーゼ＝過酸化水素。"},
    {h:"④ 温度・pHと酵素",
     figs:[{"src":"figs/u03_ph.jpg","note":"酵素の最適pH。ペプシンは酸性（pH2）、アミラーゼは中性（pH7）、トリプシンは弱いアルカリ性（pH8）でよくはたらく。"}],
     p:["酵素には、いちばんよくはたらく[[最適温度]]があります。ヒトの酵素はおよそ35〜40℃です。",
        "温度が高すぎると、タンパク質の形がこわれてはたらかなくなります。これを[[失活]]といい、冷やしても元にもどりません。低温ではたらきがにぶるのは、温めればもどります。",
        "酵素には[[最適pH]]もあります。胃ではたらく[[ペプシン]]は強い酸性（pH約2）、だ液の[[アミラーゼ]]は中性（pH約7）、すい液の[[トリプシン]]は弱アルカリ性（pH約8）でよくはたらきます。"],
     sim:"u03_temp",
     point:"最適温度・最適pHがある。高温では失活（元にもどらない）。ペプシンpH2・アミラーゼpH7・トリプシンpH8。",
     exam:"グラフの山の位置から酵素を選ぶ問題や、「低温＝もどる、高温＝もどらない」のちがいが出る。"},
    {h:"⑤ 酵素の実験（カタラーゼ・アミラーゼ）",
     figs:[{"src":"figs/u03_cat.jpg","note":"カタラーゼ（肝臓片）は、反応のあとも何度でもはたらく（実験B）。"}],
     p:["[[カタラーゼ]]は、過酸化水素を水と酸素に分解する酵素です。レバー（肝臓）やダイコンに過酸化水素水をかけると、酸素のあわがさかんに出ます。煮たレバーではあわが出ません（失活）。",
        "アミラーゼのはたらきは、デンプンがなくなったことを[[ヨウ素液]]（デンプンで青紫色・加熱不要）で、糖ができたことを[[ベネジクト液]]（糖があると加熱で赤かっ色）で確かめます。"],
     sim:"u03_exp",
     point:"カタラーゼ：H₂O₂ → 水＋酸素。ヨウ素液＝デンプンで青紫（加熱不要）、ベネジクト液＝糖で赤かっ色（加熱が必要）。",
     exam:"実験の結果から「酵素は熱で失活する」「くり返し使える」を読み取る問題が出る。"}
  ],
  tables:[
    {title:"おもな消化酵素と基質", head:["酵素","基質 → できるもの","ふくまれる場所","最適pH"], rows:[
      ["アミラーゼ","デンプン → 麦芽糖","だ液・すい液","約7"],["ペプシン","タンパク質 → ペプチド","胃液","約2"],
      ["トリプシン","タンパク質（ペプチド）→ より小さなペプチド","すい液","約8"],["リパーゼ","脂肪 → 脂肪酸＋モノグリセリド","すい液","約8"],["カタラーゼ","過酸化水素 → 水＋酸素","肝臓など多くの細胞","約7"]]}
  ],
  quiz:[
    {q:"生物の体内で起こるすべての化学反応をまとめて何というか。",c:["代謝","消化","同化","呼吸"],e:"代謝は同化と異化に分けられる。"},
    {q:"有機物を分解してエネルギーを取り出す反応を何というか。",c:["異化","同化","光合成","変性"],e:"呼吸は異化の代表例。"},
    {q:"光合成は、代謝のうち何にあたるか。",c:["同化","異化","失活","消化"],e:"簡単な物質から有機物をつくる＝同化。"},
    {q:"ATPの正式な名前はどれか。",c:["アデノシン三リン酸","アデノシン二リン酸","デオキシリボ核酸","リボ核酸"],e:"三リン酸＝リン酸が3つ。"},
    {q:"ATPにふくまれる糖はどれか。",c:["リボース","デオキシリボース","グルコース","セルロース"],e:"アデニン＋リボース＋リン酸3つ。"},
    {q:"ATPがADPとリン酸に分かれるとき、どうなるか。",c:["エネルギーが放出される","エネルギーが吸収される","酸素が発生する","DNAがつくられる"],e:"このエネルギーで生命活動を行う。"},
    {q:"酵素の主成分はどれか。",c:["タンパク質","脂肪","炭水化物","核酸"],e:"だから高温で失活する。"},
    {q:"酵素が決まった基質にだけはたらく性質を何というか。",c:["基質特異性","失活","変性","触媒作用"],e:"鍵と鍵穴の関係。"},
    {q:"胃液にふくまれ、強い酸性でよくはたらく酵素はどれか。",c:["ペプシン","アミラーゼ","トリプシン","リパーゼ"],e:"最適pHは約2。"},
    {q:"過酸化水素を水と酸素に分解する酵素はどれか。",c:["カタラーゼ","アミラーゼ","ペプシン","リパーゼ"],e:"肝臓に多い。"},
    {q:"デンプンがあると青紫色になる試薬はどれか。",c:["ヨウ素液","ベネジクト液","酢酸カーミン液","石灰水"],e:"加熱はいらない。"},
    {q:"酵素の性質として誤っているものはどれか。",c:["どんな物質にもはたらく","タンパク質でできている","反応の前後で変化せず、くり返し使える","最適温度・最適pHがある"],e:"酵素には基質特異性がある。",t:"n"},
    {q:"だ液を80℃で加熱してから冷やし、デンプン溶液に加えた。結果として正しいものはどれか。",c:["酵素が失活しているので、デンプンは分解されない","冷やしたので、酵素のはたらきは元にもどる","デンプンがすぐに分解される","デンプンが合成される"],e:"高温での失活は元にもどらない。",t:"n"},
    {q:"同化と異化の説明の組み合わせとして正しいものはどれか。",c:["同化：合成・エネルギーを吸収　異化：分解・エネルギーを放出","同化：分解・エネルギーを放出　異化：合成・エネルギーを吸収","同化も異化もエネルギーを放出する","同化も異化も有機物を分解する"],e:"同化＝合成、異化＝分解。",t:"n"}
  ]
});

SIMS.u03_meta = {
  title:"同化と異化 ― エネルギーの出入り",
  html:`<svg viewBox="0 0 360 150" role="img" aria-label="同化と異化"><text x="60" y="40" font-size="15" text-anchor="middle">有機物</text><text x="60" y="58" font-size="11" text-anchor="middle" fill="var(--sub)">（デンプンなど）</text><text x="300" y="40" font-size="15" text-anchor="middle">簡単な物質</text><text x="300" y="58" font-size="11" text-anchor="middle" fill="var(--sub)">（CO₂・水など）</text>
  <path class="ar" d="M110 45 L250 45" stroke="var(--sub)" stroke-width="4" marker-end="url(#u03m)"/><defs><marker id="u03m" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="var(--sub)"/></marker></defs>
  <text class="lb" x="180" y="80" font-size="16" text-anchor="middle"></text><text class="en" x="180" y="115" font-size="22" text-anchor="middle"></text></svg>
  <div class="simctl"><button data-d="i">異化（例：呼吸）</button><button data-d="d">同化（例：光合成）</button></div>
  <p class="simmsg">ボタンを押してみよう。</p>`,
  init(el){const ar=SV.q(el,".ar");el.addEventListener("click",ev=>{const b=ev.target.closest("[data-d]");if(!b)return;const i=b.dataset.d==="i";
    ar.setAttribute("d",i?"M110 45 L250 45":"M250 45 L110 45");SV.q(el,".lb").textContent=i?"分解する（異化）":"合成する（同化）";SV.q(el,".en").textContent=i?"⚡ エネルギーが出る":"⚡ エネルギーを使う";
    SV.qa(el,"[data-d]").forEach(x=>x.classList.toggle("on",x===b));SV.msg(el,i?"<b>異化</b>：有機物を分解して、エネルギーを<b>取り出す</b>。例：呼吸":"<b>同化</b>：エネルギーを<b>使って</b>、有機物をつくる。例：光合成")})}
};
SIMS.u03_atp = {
  title:"ATPとADP ― エネルギーの充電と放電",
  html:`<svg viewBox="0 0 360 130" role="img" aria-label="ATPのモデル"><rect x="20" y="45" width="70" height="40" rx="8" fill="#6b5bd6"/><text x="55" y="70" font-size="13" text-anchor="middle" fill="#fff">アデニン</text><polygon points="100,45 160,45 170,65 160,85 100,85" fill="#e8a33d"/><text x="132" y="70" font-size="13" text-anchor="middle" fill="#fff">リボース</text>
  <g class="ps"></g><text class="nm" x="180" y="120" font-size="16" text-anchor="middle"></text><text class="bolt" x="330" y="35" font-size="26" text-anchor="middle"></text></svg>
  <div class="simctl"><button data-p="use">⚡ エネルギーを使う（ATP→ADP）</button><button data-p="make">🔋 呼吸で充電（ADP→ATP）</button></div>
  <p class="simmsg"></p>`,
  init(el){let n=3;const draw=(msg,bolt)=>{let h="";for(let k=0;k<n;k++){const x=185+k*45;h+=`<circle cx="${x}" cy="65" r="17" fill="#2f9e44"/><text x="${x}" y="70" font-size="12" text-anchor="middle" fill="#fff">P</text>`;if(k<n-1)h+=`<text x="${x+22}" y="60" font-size="14" text-anchor="middle" fill="#d6273a">〰</text>`}
    SV.q(el,".ps").innerHTML=h;SV.q(el,".nm").textContent=n===3?"ATP（リン酸3つ）":"ADP（リン酸2つ）＋ リン酸";SV.q(el,".bolt").textContent=bolt||"";SV.msg(el,msg)};
    draw("ATP＝アデニン＋リボース＋<b>リン酸3つ</b>。〰が<b>高エネルギーリン酸結合</b>。");
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-p]");if(!b)return;if(b.dataset.p==="use"){if(n===2)return SV.msg(el,"もうADPです。呼吸で充電しよう。");n=2;draw("リン酸が1つはずれて<b>ADP</b>に。このとき<b>エネルギーが出る</b>（筋肉の運動などに使う）。","⚡")}else{if(n===3)return SV.msg(el,"もうATPです。エネルギーを使ってみよう。");n=3;draw("<b>呼吸</b>で取り出したエネルギーで、ADPにリン酸がついて<b>ATP</b>にもどる。","🔋")}});}
};
SIMS.u03_key = {
  title:"鍵と鍵穴 ― 基質特異性",
  html:`<svg viewBox="0 0 360 140" role="img" aria-label="酵素と基質"><path d="M60 40 h80 v25 l-15 12 l15 12 v25 h-80z" fill="#3d6fd6"/><text x="95" y="128" font-size="13" text-anchor="middle">酵素</text><g class="sb"></g></svg>
  <div class="simctl"><button data-b="0">▶ 三角の物質</button><button data-b="1">■ 四角の物質</button><button data-b="2">● 丸い物質</button></div>
  <p class="simmsg">酵素のくぼみ（活性部位）に合う物質はどれ？</p>`,
  init(el){const S=['<path d="M0 0 l18 -12 v24z" fill="#e8a33d"/>','<rect x="0" y="-12" width="22" height="24" fill="#9b59b6"/>','<circle cx="12" cy="0" r="12" fill="#e5533c"/>'];
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-b]");if(!b)return;const i=+b.dataset.b,g=SV.q(el,".sb");g.innerHTML=`<g transform="translate(260 77)">${S[i]}</g>`;const t=g.firstChild;
      SV.qa(el,"[data-b]").forEach(x=>x.classList.toggle("on",x===b));requestAnimationFrame(()=>{t.style.transition="transform .8s";t.setAttribute("transform",i===0?"translate(125 77)":"translate(165 77)")});
      SV.msg(el,i===0?"⭕ ぴったり合った！ この物質が<b>基質</b>。反応が起こる。":"✖ 形が合わないので結びつかない。酵素は決まった基質にしかはたらかない＝<b>基質特異性</b>")});}
};
SIMS.u03_temp = {
  title:"温度・pHと酵素のはたらき",
  html:`<svg viewBox="0 0 360 170" role="img" aria-label="酵素のはたらきのグラフ"><line x1="40" y1="140" x2="340" y2="140" stroke="var(--sub)"/><line x1="40" y1="140" x2="40" y2="15" stroke="var(--sub)"/><text x="190" y="165" font-size="12" text-anchor="middle" class="xl"></text><text x="14" y="80" font-size="11" fill="var(--sub)" transform="rotate(-90 14 80)" text-anchor="middle">反応の速さ</text><g class="gr"></g></svg>
  <div class="simctl"><button data-g="t">温度</button><button data-g="p">pH</button></div>
  <p class="simmsg"></p>`,
  init(el){const X=(v,a,b)=>40+(v-a)/(b-a)*300,Y=v=>140-v*115;
    const curve=(f,a,b)=>{let d="";for(let v=a;v<=b;v+=(b-a)/120)d+=(d?"L":"M")+X(v,a,b).toFixed(1)+" "+Y(Math.max(0,f(v))).toFixed(1);return d};
    const draw=g=>{let h="";if(g==="t"){h=`<path d="${curve(v=>v<40?Math.pow(v/40,1.6):1-Math.pow((v-40)/20,2),0,80)}" fill="none" stroke="#d6273a" stroke-width="3"/>`;[0,20,40,60,80].forEach(v=>h+=`<text x="${X(v,0,80)}" y="153" font-size="10" text-anchor="middle" fill="var(--sub)">${v}℃</text>`);
        SV.q(el,".xl").textContent="温度";SV.msg(el,"約<b>40℃</b>でいちばん速い（最適温度）。60℃をこえると<b>失活</b>して元にもどらない。")}
      else{const g2=(c,col,nm)=>{h+=`<path d="${curve(v=>1-Math.pow((v-c)/1.8,2),0,12)}" fill="none" stroke="${col}" stroke-width="3"/><text x="${X(c,0,12)}" y="${c>8?30:18}" font-size="11" text-anchor="middle" fill="${col}">${nm}</text>`};g2(2,"#d6273a","ペプシン");g2(7,"#2f9e44","アミラーゼ");g2(8.6,"#3d6fd6","トリプシン");
        [0,2,4,6,8,10,12].forEach(v=>h+=`<text x="${X(v,0,12)}" y="153" font-size="10" text-anchor="middle" fill="var(--sub)">${v}</text>`);SV.q(el,".xl").textContent="pH（左ほど酸性）";SV.msg(el,"胃の<b>ペプシン</b>はpH約2、だ液の<b>アミラーゼ</b>は約7、すい液の<b>トリプシン</b>は約8で最もよくはたらく。")}
      SV.q(el,".gr").innerHTML=h;SV.qa(el,"[data-g]").forEach(x=>x.classList.toggle("on",x.dataset.g===g))};
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-g]");if(b)draw(b.dataset.g)});draw("t");}
};
SIMS.u03_exp = {
  title:"カタラーゼの実験 ― あわは出る？",
  html:`<svg viewBox="0 0 360 150" role="img" aria-label="試験管の実験"><rect x="150" y="10" width="60" height="125" rx="26" fill="var(--paper)" stroke="var(--sub)" stroke-width="2"/><rect x="152" y="70" width="56" height="63" rx="24" fill="#dcecf7"/><g class="bb"></g><rect class="lv" x="165" y="105" width="30" height="20" rx="6" fill="#8b2a2a"/><text class="lab" x="285" y="75" font-size="13" text-anchor="middle"></text></svg>
  <div class="simctl"><button data-c="0">生のレバー</button><button data-c="1">煮たレバー</button><button data-c="2">酸化マンガン（Ⅳ）</button><button data-c="3">あわが止まった後に過酸化水素水を追加</button></div>
  <p class="simmsg">過酸化水素水に入れるものを選ぼう。</p>`,
  init(el){let t=null;const bub=on=>{clearInterval(t);const g=SV.q(el,".bb");g.innerHTML="";if(!on)return;t=setInterval(()=>{if(!el.isConnected)return clearInterval(t);const x=160+Math.random()*40;g.insertAdjacentHTML("beforeend",`<circle cx="${x}" cy="120" r="${2+Math.random()*3}" fill="#fff" stroke="#7fb3d5"><animate attributeName="cy" from="120" to="40" dur="1.2s" fill="freeze"/></circle>`);if(g.childNodes.length>30)g.firstChild.remove()},90)};
    const R=[[1,"#8b2a2a","あわがさかんに出る","<b>カタラーゼ</b>が過酸化水素を<b>水と酸素</b>に分解。出た気体に線香を近づけると激しく燃える（酸素）。"],[0,"#a0705a","あわは出ない","煮たのでカタラーゼ（タンパク質）が<b>失活</b>。"],[1,"#333","あわが出る","酸化マンガン（Ⅳ）は<b>無機触媒</b>。酵素と同じく反応を速める。"],[1,"#8b2a2a","またあわが出る","あわが止まったのは過酸化水素がなくなったから。酵素は変化せず<b>くり返しはたらく</b>。"]];
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-c]");if(!b)return;const r=R[+b.dataset.c];SV.q(el,".lv").setAttribute("fill",r[1]);SV.q(el,".lab").textContent=r[2];bub(r[0]);SV.msg(el,r[3]);SV.qa(el,"[data-c]").forEach(x=>x.classList.toggle("on",x===b))});}
};
