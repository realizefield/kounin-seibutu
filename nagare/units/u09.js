/* ================= U09 BL-05 DNAの構造と塩基の相補性 ================= */
Object.assign(TERMS,{
  "ヌクレオチド": {r:"ぬくれおちど", c:"しくみ", d:"DNAやRNAをつくる単位。リン酸・糖・塩基が1つずつ結びついたもの。DNAの糖はデオキシリボース。"},
  "デオキシリボース": {r:"でおきしりぼーす", c:"物質", d:"DNAのヌクレオチドにふくまれる糖。RNAの糖はリボース。"},
  "塩基": {r:"えんき", c:"物質", d:"ヌクレオチドの部品の一つ。DNAではアデニン（A）・チミン（T）・グアニン（G）・シトシン（C）の4種類。この並び方が遺伝情報になる。"},
  "チミン": {r:"ちみん", c:"物質", d:"DNAにふくまれる塩基の一つ。記号T。アデニン（A）と対になる。RNAにはふくまれず、かわりにウラシル（U）がある。", rel:["アデニン","ウラシル","相補性"]},
  "グアニン": {r:"ぐあにん", c:"物質", d:"DNAやRNAにふくまれる塩基の一つ。記号G。シトシン（C）と対になる。", rel:["シトシン","相補性"]},
  "シトシン": {r:"しとしん", c:"物質", d:"DNAやRNAにふくまれる塩基の一つ。記号C。グアニン（G）と対になる。", rel:["グアニン","相補性"]},
  "二重らせん構造": {r:"にじゅうらせんこうぞう", c:"しくみ", d:"DNAの形。2本のヌクレオチドの鎖が、塩基どうしで結びつき、はしごをねじったようならせん形になっている。1953年にワトソンとクリックが発表した。"},
  "相補性": {r:"そうほせい", c:"しくみ", d:"DNAの塩基が、決まった相手とだけ結びつく性質。AとT、GとCがそれぞれ対になる。", tip:"A－T、G－C。片方の鎖の並びがわかれば、もう片方も決まる。"},
  "塩基対": {r:"えんきつい", c:"語句", d:"2本の鎖の間で対になった塩基の組。A－TとG－Cの2種類。"},
  "塩基配列": {r:"えんきはいれつ", c:"語句", d:"DNAの塩基（A・T・G・C）の並び方。これが遺伝情報になっている。"},
  "シャルガフの規則": {r:"しゃるがふのきそく", c:"しくみ", d:"どの生物のDNAでも、AとTの数の割合が等しく、GとCの数の割合が等しいという規則。シャルガフが発見した。相補性の根拠になった。", tip:"A＝T、G＝C。A＋T＋G＋C＝100％ を使って計算する。"},
  "複製": {r:"ふくせい", c:"しくみ", d:"細胞分裂の前に、DNAがまったく同じDNAをつくること。2本の鎖がほどけ、それぞれを型にして新しい鎖がつくられる（半保存的複製）。"},
  "半保存的複製": {r:"はんほぞんてきふくせい", c:"しくみ", d:"DNAの複製のしかた。新しくできたDNAは、もとの鎖1本と新しい鎖1本からできている。"}
});

UNITS.push({
  id:"U09", no:9, label:"BL-05", abc:"BL05", short:"DNAの構造", title:"DNAの構造と塩基の相補性", field:"遺伝子とそのはたらき", lv:2,
  catch:"DNAは、たった4種類の塩基の並び方で、からだをつくる情報を記録しています。DNAの形と、塩基の組み合わせのルールを学び、割合の計算もできるようにしましょう。",
  flowSteps:["ヌクレオチド","二重らせん","塩基の相補性","割合の計算","DNAの複製"],
  flow:[
    {h:"① DNAをつくる単位 ― ヌクレオチド",
     figs:[{"src":"figs/u09_dna.jpg","note":"(a) 二重らせん構造のDNA　(b) らせんを開いたDNA　(c) ヌクレオチド鎖（リン酸・糖・塩基で1つのヌクレオチド）　A＝アデニン　T＝チミン　G＝グアニン　C＝シトシン"}],
     p:["DNAは[[ヌクレオチド]]という単位がたくさんつながってできています。",
        "ヌクレオチドは、リン酸・糖・[[塩基]]の3つが結びついたものです。DNAの糖は[[デオキシリボース]]です。",
        "塩基には、[[アデニン]]（A）・[[チミン]]（T）・[[グアニン]]（G）・[[シトシン]]（C）の4種類があります。この[[塩基配列]]が遺伝情報になります。"],
     point:"ヌクレオチド＝リン酸＋糖（デオキシリボース）＋塩基。塩基はA・T・G・Cの4種類。",
     exam:"「ヌクレオチドを構成する3つの成分」の組み合わせがよく出る。"},
    {h:"② 二重らせん構造",
     p:["DNAは、2本のヌクレオチドの鎖が、内側の塩基どうしで結びついた[[二重らせん構造]]をしています。はしごをねじったような形です。",
        "はしごの両側の柱がリン酸と糖、はしごの段が塩基どうしの組（[[塩基対]]）にあたります。",
        "この構造は、1953年にワトソンとクリックが発表しました。"],
     point:"DNA＝2本鎖の二重らせん。外側がリン酸と糖、内側で塩基が対になる。（ワトソンとクリック、1953年）",
     exam:"二重らせんを発表した人物（ワトソンとクリック）が出る。"},
    {h:"③ 塩基の相補性",
     figs:[{"src":"figs/u09_pair.svg","note":"A（アデニン）とT（チミン）、G（グアニン）とC（シトシン）が、それぞれ対になる。"}],
     p:["塩基は、決まった相手とだけ結びつきます。AはTと、GはCと対になります。これを塩基の[[相補性]]といいます。",
        "だから、片方の鎖の塩基配列がわかれば、もう片方の鎖の塩基配列も決まります。"],
     sim:"u09_pair",
     point:"A－T、G－C（相補性）。片方の鎖が「ATGC」なら、もう片方は「TACG」。",
     exam:"片方の鎖の配列から、相手の鎖の配列を答える問題が出る。"},
    {h:"④ 塩基の割合の計算（シャルガフの規則）",
     p:["AはTと、GはCと対になるので、DNA全体では、AとTの数の割合が等しく、GとCの数の割合も等しくなります。これを[[シャルガフの規則]]といいます。",
        "たとえば、Aが30％なら、Tも30％です。残りの40％をGとCで半分ずつ分けるので、GとCはそれぞれ20％になります。"],
     sim:"u09_calc",
     point:"A＝T、G＝C。A＋T＋G＋C＝100％。例：A＝30％ → T＝30％、G＝C＝（100－60）÷2＝20％",
     exam:"この計算はほぼ毎回出る。「Aがわかったら Tも同じ、残りを2で割るとGとC」。"},
    {h:"⑤ DNAの複製",
     p:["細胞が分裂する前に、DNAはまったく同じものをもう1つつくります。これをDNAの[[複製]]といいます。",
        "まず2本の鎖がほどけます。それぞれの鎖を型にして、相補性にしたがって新しい鎖がつくられます。",
        "新しいDNAは、もとの鎖1本と新しい鎖1本からできています。このしくみを[[半保存的複製]]といいます。"],
     sim:"u09_rep",
     point:"複製：2本鎖がほどける → それぞれを型に相補的な鎖をつくる（半保存的複製）。同じDNAが2つできる。",
     exam:"複製のしくみと、複製によって分裂後の細胞が同じ遺伝情報をもつことが問われる。"}
  ],
  quiz:[
    {q:"DNAをつくる単位を何というか。",c:["ヌクレオチド","アミノ酸","グルコース","脂肪酸"],e:"リン酸・糖・塩基でできている。"},
    {q:"ヌクレオチドを構成する3つの成分の組み合わせはどれか。",c:["リン酸・糖・塩基","アミノ酸・糖・塩基","リン酸・脂肪・塩基","リン酸・糖・アミノ酸"],e:"DNAの糖はデオキシリボース。"},
    {q:"DNAにふくまれる糖はどれか。",c:["デオキシリボース","リボース","グルコース","スクロース"],e:"RNAの糖はリボース。"},
    {q:"DNAの塩基でないものはどれか。",c:["ウラシル","アデニン","グアニン","チミン"],e:"ウラシル（U）はRNAの塩基。"},
    {q:"アデニン（A）と対になる塩基はどれか。",c:["チミン（T）","グアニン（G）","シトシン（C）","アデニン（A）"],e:"A－T、G－C。"},
    {q:"DNAの二重らせん構造を発表したのはだれか。",c:["ワトソンとクリック","シャルガフ","メンデル","フック"],e:"1953年。"},
    {q:"片方の鎖の塩基配列がATGCのとき、相手の鎖の配列はどれか。",c:["TACG","ATGC","GCAT","UACG"],e:"AとT、GとCを入れかえる。"},
    {q:"あるDNAでAが30％のとき、Gは何％か。",c:["20％","30％","40％","70％"],e:"T＝30％、G＋C＝40％、G＝20％。",t:"n"},
    {q:"あるDNAでGが15％のとき、Aは何％か。",c:["35％","15％","30％","70％"],e:"C＝15％、A＋T＝70％、A＝35％。",t:"n"},
    {q:"DNAの複製のしかたとして正しいものはどれか。",c:["2本鎖がほどけ、それぞれを型にして新しい鎖がつくられる","1本鎖のまま、まったく新しいDNAがつくられる","もとのDNAが分解されて、新しく2本つくられる","RNAがDNAに変わる"],e:"半保存的複製。",t:"n"},
    {q:"シャルガフの規則として正しいものはどれか。",c:["AとT、GとCの割合がそれぞれ等しい","AとG、TとCの割合がそれぞれ等しい","4種類の塩基の割合がすべて等しい","生物によって規則がまったくちがう"],e:"相補性による。",t:"n"}
  ]
});

SIMS.u09_nuc = {
  title:"ヌクレオチドの3つの部品",
  html:`<svg viewBox="0 0 360 130" role="img" aria-label="ヌクレオチド"><circle cx="90" cy="65" r="26" fill="#f2b632" data-p="r"/><text x="90" y="70" font-size="13" text-anchor="middle">リン酸</text><line x1="116" y1="65" x2="140" y2="65" stroke="var(--sub)" stroke-width="4"/><polygon points="140,40 200,40 210,65 200,90 140,90" fill="#7fb3d5" data-p="t"/><text x="173" y="70" font-size="13" text-anchor="middle">糖</text><line x1="210" y1="65" x2="234" y2="65" stroke="var(--sub)" stroke-width="4"/><rect x="234" y="42" width="70" height="46" rx="6" fill="#e5533c" data-p="e"/><text x="269" y="70" font-size="13" text-anchor="middle" fill="#fff">塩基</text></svg>
  <div class="simctl"><button data-p="r">リン酸</button><button data-p="t">糖</button><button data-p="e">塩基</button></div><p class="simmsg">部品をタップしよう。</p>`,
  init(el){const M={r:"<b>リン酸</b>：となりのヌクレオチドの糖とつながって、鎖の柱になる。",t:"<b>糖</b>：DNAでは<b>デオキシリボース</b>（RNAではリボース）。",e:"<b>塩基</b>：A（アデニン）・T（チミン）・G（グアニン）・C（シトシン）の4種類。並び方が遺伝情報！"};
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-p]");if(b)SV.msg(el,M[b.dataset.p])});}
};
SIMS.u09_pair = {
  title:"相手の鎖を完成させよう",
  html:`<svg viewBox="0 0 360 120" role="img" aria-label="DNAの2本鎖"><g class="top"></g><g class="bot"></g></svg><div class="simctl"><button data-b="A">A</button><button data-b="T">T</button><button data-b="G">G</button><button data-b="C">C</button><button data-b="new">新しい問題</button></div><p class="simmsg"></p>`,
  init(el){const col={A:"#e5533c",T:"#3d6fd6",G:"#2f9e44",C:"#e8a33d"},P={A:"T",T:"A",G:"C",C:"G"};let s,ans;
    const nw=()=>{s=Array.from({length:6},()=>"ATGC"[Math.floor(Math.random()*4)]);ans=[];draw();SV.msg(el,"上の鎖と対になる塩基を、左から順に押そう。")};
    const box=(x,y,b)=>`<rect x="${x}" y="${y}" width="40" height="34" rx="6" fill="${b?col[b]:"var(--paper)"}" stroke="var(--sub)"/><text x="${x+20}" y="${y+23}" font-size="17" text-anchor="middle" fill="#fff">${b||""}</text>`;
    const draw=()=>{SV.q(el,".top").innerHTML=s.map((b,i)=>box(40+i*48,15,b)).join("");SV.q(el,".bot").innerHTML=s.map((b,i)=>box(40+i*48,70,ans[i])+(ans[i]?`<line x1="${60+i*48}" y1="49" x2="${60+i*48}" y2="70" stroke="var(--sub)" stroke-dasharray="3"/>`:"")).join("")};
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-b]");if(!b)return;const v=b.dataset.b;if(v==="new")return nw();if(ans.length>=6)return;const i=ans.length;
      if(P[s[i]]===v){ans.push(v);draw();SV.msg(el,ans.length===6?"⭕ 完成！ A－T、G－Cの<b>相補性</b>どおり。":`⭕ ${s[i]}と${v}が対になった。`)}else SV.msg(el,`✖ ${s[i]}の相手は？（A－T、G－C）`)});nw();}
};
SIMS.u09_calc = {
  title:"塩基の割合を計算しよう",
  html:`<svg viewBox="0 0 360 70" role="img" aria-label="塩基の割合の帯グラフ"><g class="bar"></g></svg><input class="rg" type="range" min="10" max="40" value="30" style="width:100%" aria-label="Aの割合"><p class="simmsg"></p>`,
  init(el){const col={A:"#e5533c",T:"#3d6fd6",G:"#2f9e44",C:"#e8a33d"};const up=()=>{const a=+SV.q(el,".rg").value,g=(100-2*a)/2,v={A:a,T:a,G:g,C:g};let x=20,h="";
    ["A","T","G","C"].forEach(k=>{const w=v[k]*3.2;h+=`<rect x="${x}" y="15" width="${w}" height="36" fill="${col[k]}"/><text x="${x+w/2}" y="38" font-size="12" text-anchor="middle" fill="#fff">${k} ${v[k]}%</text>`;x+=w});SV.q(el,".bar").innerHTML=h;
    SV.msg(el,`A＝<b>${a}％</b> → T＝${a}％（AとTは同じ）→ G＋C＝100－${2*a}＝${100-2*a}％ → G＝C＝<b>${g}％</b>`)};SV.q(el,".rg").addEventListener("input",up);up();}
};
SIMS.u09_rep = {
  title:"DNAの複製 ― ほどいて、型にして、つくる",
  html:`<svg viewBox="0 0 360 150" role="img" aria-label="DNAの複製"><g class="d"></g></svg><div class="simctl"><button data-r="0">もとのDNA</button><button data-r="1">ほどける</button><button data-r="2">新しい鎖をつくる</button></div><p class="simmsg"></p>`,
  init(el){const s="ATGCAT",P={A:"T",T:"A",G:"C",C:"G"};
    const row=(y,str,col)=>str.split("").map((b,i)=>`<rect x="${50+i*40}" y="${y}" width="34" height="22" rx="4" fill="${col}"/><text x="${67+i*40}" y="${y+16}" font-size="13" text-anchor="middle" fill="#fff">${b}</text>`).join("");
    const draw=r=>{const t=s.split("").map(b=>P[b]).join("");let h="";
      if(r===0)h=row(45,s,"#3d6fd6")+row(75,t,"#3d6fd6");else if(r===1)h=row(20,s,"#3d6fd6")+row(105,t,"#3d6fd6");else h=row(5,s,"#3d6fd6")+row(32,t,"#e5533c")+row(88,s,"#e5533c")+row(115,t,"#3d6fd6");
      SV.q(el,".d").innerHTML=h;SV.qa(el,"[data-r]").forEach(x=>x.classList.toggle("on",+x.dataset.r===r));
      SV.msg(el,["もとのDNA（青い2本の鎖）。","2本の鎖が<b>ほどける</b>。","それぞれを型にして新しい鎖（赤）ができた。どちらのDNAも<b>もとの鎖1本＋新しい鎖1本</b>＝<b>半保存的複製</b>"][r])};
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-r]");if(b)draw(+b.dataset.r)});draw(0);}
};
