/* ================= U14 BL-10 心臓と血液循環・酸素解離曲線 ================= */
Object.assign(TERMS,{
  "心臓": {r:"しんぞう", c:"しくみ", d:"血液を全身に送り出すポンプ。ヒトの心臓は2心房2心室。右心房・右心室・左心房・左心室からなる。"},
  "右心室": {r:"うしんしつ", c:"しくみ", d:"心臓の部屋の一つ。血液を肺動脈から肺へ送り出す。"},
  "左心室": {r:"さしんしつ", c:"しくみ", d:"心臓の部屋の一つ。大動脈から全身へ血液を送り出す。全身に送るため、壁の筋肉がいちばん厚い。"},
  "ペースメーカー": {r:"ぺーすめーかー", c:"しくみ", d:"右心房にある洞房結節のこと。ここから出る信号で、心臓が自動的に一定のリズムで拍動する（自動性）。"},
  "体循環": {r:"たいじゅんかん", c:"しくみ", d:"左心室 → 大動脈 → 全身 → 大静脈 → 右心房 と血液がめぐる道すじ。全身の細胞に酸素をわたす。"},
  "肺循環": {r:"はいじゅんかん", c:"しくみ", d:"右心室 → 肺動脈 → 肺 → 肺静脈 → 左心房 と血液がめぐる道すじ。肺で二酸化炭素を出し、酸素を受けとる。"},
  "動脈血": {r:"どうみゃくけつ", c:"しくみ", d:"酸素を多くふくむ、あざやかな赤色の血液。肺静脈と大動脈を流れる。", tip:"肺静脈には動脈血、肺動脈には静脈血が流れる（名前と逆！）。"},
  "静脈血": {r:"じょうみゃくけつ", c:"しくみ", d:"酸素が少なく二酸化炭素を多くふくむ、暗い赤色の血液。大静脈と肺動脈を流れる。"},
  "動脈": {r:"どうみゃく", c:"しくみ", d:"心臓から出ていく血液が流れる血管。圧力が高いので壁が厚く、弾力がある。"},
  "静脈": {r:"じょうみゃく", c:"しくみ", d:"心臓にもどる血液が流れる血管。壁はうすく、血液の逆流を防ぐ弁がある。"},
  "毛細血管": {r:"もうさいけっかん", c:"しくみ", d:"動脈と静脈をつなぐ、とても細い血管。壁がうすく、ここで組織と物質のやりとりをする。"},
  "閉鎖血管系": {r:"へいさけっかんけい", c:"しくみ", d:"動脈と静脈が毛細血管でつながっていて、血液が血管の外に出ずにめぐるつくり。ヒトなどの脊椎動物、ミミズ。"},
  "開放血管系": {r:"かいほうけっかんけい", c:"しくみ", d:"毛細血管がなく、動脈から出た血液が組織の間を流れてから静脈にもどるつくり。昆虫・エビ・カニ・貝など。"},
  "酸素解離曲線": {r:"さんそかいりきょくせん", c:"しくみ", d:"酸素の濃度と、酸素と結びついたヘモグロビン（酸素ヘモグロビン）の割合の関係を表したグラフ。S字形になる。二酸化炭素が多いと右へずれる。"},
  "酸素ヘモグロビン": {r:"さんそへもぐろびん", c:"物質", d:"酸素と結びついたヘモグロビン。肺（酸素が多い）でできて、組織（酸素が少ない・二酸化炭素が多い）で酸素をはなす。"}
});

UNITS.push({
  id:"U14", no:14, label:"BL-10", abc:"BL10", short:"心臓と循環", title:"心臓と血液循環・酸素解離曲線", field:"体内環境の維持", lv:3,
  catch:"心臓は1日に約10万回も拍動して、血液を全身に送っています。血液のめぐる道すじと、肺で受けとった酸素を組織へとどけるしくみを見ていきましょう。",
  flowSteps:["心臓のつくり","体循環と肺循環","血管のつくり","酸素解離曲線","酸素の計算"],
  flow:[
    {h:"① 心臓のつくり",
     figs:[{"src":"figs/u14_heart.jpg","note":"心臓の図は向かい合った人の心臓なので、左右が逆になる。"}],
     p:["ヒトの[[心臓]]は、右心房・右心室・左心房・左心室の4つの部屋（2心房2心室）からなります。",
        "心房は血液がもどってくる部屋、心室は血液を送り出す部屋です。全身へ血液を送る[[左心室]]は、壁の筋肉がいちばん厚くなっています。",
        "心臓は、右心房にある[[ペースメーカー]]（洞房結節）から出る信号によって、自動的に一定のリズムで拍動しています。拍動の速さは自律神経によって調節されます。"],
     point:"2心房2心室。心房＝もどる部屋、心室＝送り出す部屋。左心室の壁がいちばん厚い。ペースメーカーは右心房。",
     exam:"「全身に血液を送り出す部屋は？」→ 左心室。ペースメーカーの場所（右心房）もよく出る。"},
    {h:"② 体循環と肺循環",
     figs:[{"src":"figs/u14_circ.jpg","note":"a＝肺動脈、b＝肺静脈、c＝大静脈、d＝大動脈、g＝肝門脈、R＝左心室"},{"src":"figs/u14_gas.jpg","note":"肺胞では、濃度の差による拡散で、O₂は肺胞→血液へ、CO₂は血液→肺胞へ移動する。"}],
     p:["[[体循環]]は、左心室 → 大動脈 → 全身 → 大静脈 → 右心房 と血液がめぐる道すじです。全身の細胞に酸素をわたし、二酸化炭素を受けとります。",
        "[[肺循環]]は、右心室 → 肺動脈 → 肺 → 肺静脈 → 左心房 と血液がめぐる道すじです。肺で二酸化炭素を出して、酸素を受けとります。",
        "酸素を多くふくむ血液を[[動脈血]]、酸素が少ない血液を[[静脈血]]といいます。肺静脈には動脈血が、肺動脈には静脈血が流れます。名前と逆なので注意しましょう。"],
     point:"体循環：左心室→大動脈→全身→大静脈→右心房／肺循環：右心室→肺動脈→肺→肺静脈→左心房。肺静脈＝動脈血！",
     exam:"「動脈血が流れる静脈は？」→ 肺静脈。血液の流れる順番もよく出る。"},
    {h:"③ 血管のつくり",
     figs:[{"src":"figs/u14_vessel.jpg","note":"A＝動脈（壁が厚く弾力がある）　B＝静脈（壁がうすく、逆流を防ぐ弁がある）"}],
     p:["心臓から出ていく血液が流れる[[動脈]]は、強い圧力にたえられるよう、壁が厚く弾力があります。",
        "心臓にもどる血液が流れる[[静脈]]は、壁がうすく、血液の逆流を防ぐ弁があります。",
        "動脈と静脈は[[毛細血管]]でつながっています。ヒトのように血液が血管の外に出ないつくりを[[閉鎖血管系]]といいます。昆虫やエビ・貝などは、毛細血管がない[[開放血管系]]です。"],
     point:"動脈＝壁が厚い／静脈＝壁がうすく弁がある／ヒト・ミミズ＝閉鎖血管系、昆虫・エビ・貝＝開放血管系",
     exam:"閉鎖血管系と開放血管系の例を選ぶ問題が出る。"},
    {h:"④ 酸素解離曲線",
     figs:[{"src":"figs/u14_odc.jpg","note":"酸素解離曲線。CO₂濃度が高い（組織）ほど、曲線は右下にずれ、酸素をはなしやすくなる。"}],
     p:["赤血球の[[ヘモグロビン]]は、酸素が多いところでは酸素と結びついて[[酸素ヘモグロビン]]になり、酸素が少ないところでは酸素をはなします。",
        "酸素の濃度と酸素ヘモグロビンの割合の関係を表したグラフを[[酸素解離曲線]]といいます。S字の形をしています。",
        "二酸化炭素が多いと、グラフは右にずれて、酸素をはなしやすくなります。組織は酸素が少なく二酸化炭素が多いので、ヘモグロビンは組織でたくさん酸素をはなします。"],
     sim:"u14_odc",
     point:"肺（酸素多い・CO₂少ない）で酸素と結合、組織（酸素少ない・CO₂多い）で酸素をはなす。CO₂が多いと曲線は右へずれる。",
     exam:"グラフから肺と組織での酸素ヘモグロビンの割合を読みとる問題が、ほぼ毎回出る。"},
    {h:"⑤ 組織でわたした酸素の計算",
     p:["たとえば、肺での酸素ヘモグロビンの割合が95％、組織での割合が35％だとします。",
        "組織で酸素をはなしたヘモグロビンは、全体の 95 − 35 ＝ 60％ です。",
        "「肺で酸素と結びついたヘモグロビンのうち、何％が組織で酸素をはなしたか」と聞かれたら、分母は肺の95％です。（95 − 35）÷ 95 × 100 ＝ 約63％ となります。"],
     sim:"u14_calc",
     point:"肺で結合したうちの何％か ＝（肺の割合 − 組織の割合）÷ 肺の割合 × 100",
     exam:"分母を100にしてしまうまちがいが多い。問題文が「肺で結合したうちの」と聞いているときは、分母は肺の割合。"}
  ],
  quiz:[
    {q:"全身に血液を送り出す心臓の部屋はどれか。",c:["左心室","右心室","左心房","右心房"],e:"壁の筋肉がいちばん厚い。"},
    {q:"心臓の拍動のリズムをつくるペースメーカーがある部屋はどれか。",c:["右心房","左心房","右心室","左心室"],e:"洞房結節。"},
    {q:"肺循環で、血液が肺へ向かうときに通る血管はどれか。",c:["肺動脈","肺静脈","大動脈","大静脈"],e:"右心室 → 肺動脈 → 肺。"},
    {q:"動脈血が流れている静脈はどれか。",c:["肺静脈","大静脈","肝門脈","すべての静脈"],e:"肺で酸素を受けとった血液が流れる。"},
    {q:"静脈血が流れている動脈はどれか。",c:["肺動脈","大動脈","冠動脈","腎動脈"],e:"全身からもどった血液を肺へ運ぶ。"},
    {q:"逆流を防ぐ弁があるのはどの血管か。",c:["静脈","動脈","毛細血管","すべての血管"],e:"静脈は血圧が低いので弁がある。"},
    {q:"開放血管系をもつ動物はどれか。",c:["バッタ","ヒト","ミミズ","メダカ"],e:"昆虫・エビ・カニ・貝などは開放血管系。"},
    {q:"二酸化炭素の濃度が高くなると、酸素解離曲線はどうなるか。",c:["右にずれる","左にずれる","変わらない","直線になる"],e:"酸素をはなしやすくなる。"},
    {q:"肺での酸素ヘモグロビンの割合が95％、組織で35％のとき、組織で酸素をはなしたヘモグロビンは全体の何％か。",c:["60％","35％","95％","130％"],e:"95－35＝60。",t:"n"},
    {q:"肺で95％、組織で45％のとき、肺で酸素と結合したヘモグロビンのうち、組織で酸素をはなしたものは約何％か。",c:["53％","50％","47％","55％"],e:"（95－45）÷95×100≒53％。",t:"n"},
    {q:"体循環の道すじとして正しいものはどれか。",c:["左心室 → 大動脈 → 全身 → 大静脈 → 右心房","右心室 → 肺動脈 → 肺 → 肺静脈 → 左心房","左心房 → 大静脈 → 全身 → 大動脈 → 右心室","右心房 → 大動脈 → 全身 → 肺静脈 → 左心室"],e:"2つめは肺循環。",t:"n"}
  ]
});

SIMS.u14_heart = {
  title:"心臓の4つの部屋",
  html:`<svg viewBox="0 0 360 200" role="img" aria-label="心臓の断面（正面から見た図）"><text x="180" y="14" font-size="11" text-anchor="middle" fill="var(--sub)">正面から見た図（向かって左が「右」）</text>
  <rect x="80" y="25" width="95" height="65" rx="20" fill="#7fb3d5" data-h="ra"/><text x="127" y="62" font-size="13" text-anchor="middle">右心房</text><rect x="185" y="25" width="95" height="65" rx="20" fill="#f19a9a" data-h="la"/><text x="232" y="62" font-size="13" text-anchor="middle">左心房</text>
  <path d="M80 95 h95 v95 q-60 0 -95 -60z" fill="#5b9bd5" data-h="rv"/><text x="135" y="140" font-size="13" text-anchor="middle">右心室</text><path d="M185 95 h95 q-5 70 -95 95z" fill="#e5533c" stroke="#a81c2c" stroke-width="7" data-h="lv"/><text x="225" y="140" font-size="13" text-anchor="middle" fill="#fff">左心室</text><circle cx="95" cy="35" r="6" fill="#ffd54f" data-h="pm"/></svg>
  <p class="simmsg">部屋をタップしよう（黄色い点はペースメーカー）。</p>`,
  init(el){const M={ra:"<b>右心房</b>：全身から大静脈を通ってもどる（静脈血）。ペースメーカーがある。",rv:"<b>右心室</b>：肺動脈から<b>肺へ</b>送り出す（静脈血）。",la:"<b>左心房</b>：肺から肺静脈を通ってもどる（<b>動脈血</b>）。",lv:"<b>左心室</b>：大動脈から<b>全身へ</b>送り出す。壁が<b>いちばん厚い</b>。",pm:"<b>ペースメーカー（洞房結節）</b>：ここからの信号で心臓が<b>自動的に</b>拍動する。"};
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-h]");if(b)SV.msg(el,M[b.dataset.h])});el.querySelector("svg").style.cursor="pointer";}
};
SIMS.u14_circ = {
  title:"血液のめぐりをたどろう",
  html:`<svg viewBox="0 0 360 200" role="img" aria-label="体循環と肺循環"><rect x="140" y="10" width="80" height="34" rx="10" fill="#f8d7da"/><text x="180" y="32" font-size="13" text-anchor="middle">肺</text><rect x="140" y="155" width="80" height="34" rx="10" fill="#fde2a8"/><text x="180" y="177" font-size="13" text-anchor="middle">全身</text>
  <rect x="120" y="70" width="55" height="30" fill="#7fb3d5"/><text x="147" y="90" font-size="11" text-anchor="middle">右心房</text><rect x="120" y="102" width="55" height="30" fill="#5b9bd5"/><text x="147" y="122" font-size="11" text-anchor="middle">右心室</text><rect x="185" y="70" width="55" height="30" fill="#f19a9a"/><text x="212" y="90" font-size="11" text-anchor="middle">左心房</text><rect x="185" y="102" width="55" height="30" fill="#e5533c"/><text x="212" y="122" font-size="11" text-anchor="middle" fill="#fff">左心室</text><g class="path"></g></svg>
  <div class="simctl"><button data-r="t">体循環</button><button data-r="h">肺循環</button></div><p class="simmsg"></p>`,
  init(el){const R={t:[`<path d="M240 117 H300 V172 H220" fill="none" stroke="#d6273a" stroke-width="5"/><path d="M140 172 H60 V85 H120" fill="none" stroke="#3d4fa6" stroke-width="5"/><text x="305" y="140" font-size="11">大動脈</text><text x="10" y="130" font-size="11">大静脈</text>`,"<b>体循環</b>：左心室 → <b>大動脈</b>（動脈血）→ 全身で酸素をわたす → <b>大静脈</b>（静脈血）→ 右心房"],
    h:[`<path d="M120 117 H90 V27 H140" fill="none" stroke="#3d4fa6" stroke-width="5"/><path d="M220 27 H270 V85 H240" fill="none" stroke="#d6273a" stroke-width="5"/><text x="40" y="60" font-size="11">肺動脈</text><text x="275" y="60" font-size="11">肺静脈</text>`,"<b>肺循環</b>：右心室 → <b>肺動脈</b>（<b>静脈血</b>）→ 肺で酸素を受けとる → <b>肺静脈</b>（<b>動脈血</b>）→ 左心房"]};
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-r]");if(!b)return;const r=R[b.dataset.r];SV.q(el,".path").innerHTML=r[0];SV.msg(el,r[1]+"<br><small>赤＝動脈血、青＝静脈血</small>");SV.qa(el,"[data-r]").forEach(x=>x.classList.toggle("on",x===b))});}
};
SIMS.u14_odc = {
  title:"酸素解離曲線を読もう",
  html:`<svg viewBox="0 0 360 210" role="img" aria-label="酸素解離曲線"><line x1="45" y1="15" x2="45" y2="175" stroke="var(--sub)"/><line x1="45" y1="175" x2="345" y2="175" stroke="var(--sub)"/><text x="345" y="192" font-size="10" text-anchor="end" fill="var(--sub)">酸素濃度（相対値）→</text><text x="48" y="12" font-size="10" fill="var(--sub)">酸素ヘモグロビン（％）</text>
  <g font-size="9" fill="var(--sub)">${[0,20,40,60,80,100].map(v=>`<text x="40" y="${178-v*1.55}" text-anchor="end">${v}</text><text x="${45+v*3}" y="186" text-anchor="middle">${v}</text>`).join("")}</g>
  <path class="c1" fill="none" stroke="#3d6fd6" stroke-width="3"/><path class="c2" fill="none" stroke="#d6273a" stroke-width="3"/><text x="300" y="38" font-size="10" fill="#3d6fd6">CO₂ 40（肺）</text><text x="285" y="72" font-size="10" fill="#d6273a">CO₂ 70（組織）</text><g class="rd"></g></svg>
  <div class="simctl"><button data-o="lung">肺（O₂ 100・CO₂ 40）</button><button data-o="tis">組織（O₂ 30・CO₂ 70）</button></div><p class="simmsg"></p>`,
  init(el){const f=(o,p50)=>100*Math.pow(o,2.7)/(Math.pow(o,2.7)+Math.pow(p50,2.7)),X=o=>45+o*3,Y=v=>175-v*1.55;
    const path=p=>{let d="";for(let o=0;o<=100;o++)d+=(o?"L":"M")+X(o)+" "+Y(f(o,p)).toFixed(1);return d};SV.q(el,".c1").setAttribute("d",path(26));SV.q(el,".c2").setAttribute("d",path(38));
    const show=k=>{const [o,p,col,nm]=k==="lung"?[100,26,"#3d6fd6","肺"]:[30,38,"#d6273a","組織"],v=Math.round(f(o,p));
      SV.q(el,".rd").innerHTML=`<line x1="${X(o)}" y1="175" x2="${X(o)}" y2="${Y(v)}" stroke="${col}" stroke-dasharray="3"/><line x1="45" y1="${Y(v)}" x2="${X(o)}" y2="${Y(v)}" stroke="${col}" stroke-dasharray="3"/><circle cx="${X(o)}" cy="${Y(v)}" r="5" fill="${col}"/>`;
      SV.msg(el,`${nm}：酸素ヘモグロビンは約<b>${v}％</b>。`+(k==="lung"?"酸素が多いので、ほとんどのヘモグロビンが酸素と結びつく。":"酸素が少なくCO₂が多い（赤い曲線）ので、酸素をたくさん<b>はなす</b>。"));SV.qa(el,"[data-o]").forEach(x=>x.classList.toggle("on",x.dataset.o===k))};
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-o]");if(b)show(b.dataset.o)});show("lung");}
};
SIMS.u14_calc = {
  title:"組織でわたした酸素の割合",
  html:`<svg viewBox="0 0 360 80" role="img" aria-label="割合の帯"><g class="bar"></g></svg><input class="rg" type="range" min="20" max="70" value="35" style="width:100%" aria-label="組織での割合"><p class="simmsg"></p>`,
  init(el){const L=95;const up=()=>{const t=+SV.q(el,".rg").value,W=3.2;SV.q(el,".bar").innerHTML=`<rect x="20" y="15" width="${100*W}" height="34" fill="#eee"/><rect x="20" y="15" width="${t*W}" height="34" fill="#d6273a" opacity=".8"/><rect x="${20+t*W}" y="15" width="${(L-t)*W}" height="34" fill="#3d6fd6"/><text x="${20+t*W/2}" y="37" font-size="11" text-anchor="middle" fill="#fff">組織 ${t}%</text><text x="${20+(t+(L-t)/2)*W}" y="37" font-size="11" text-anchor="middle" fill="#fff">はなした ${L-t}%</text><text x="${20+L*W}" y="66" font-size="10" text-anchor="middle">肺 95%</text>`;
    SV.msg(el,`全体のうちはなした割合：95 − ${t} ＝ <b>${L-t}％</b><br>肺で結合したうちの割合：（95 − ${t}）÷ 95 × 100 ≒ <b>${Math.round((L-t)/L*100)}％</b>`)};SV.q(el,".rg").addEventListener("input",up);up();}
};
