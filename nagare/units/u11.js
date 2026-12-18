/* ================= U11 BL-07 遺伝情報の発現 ================= */
Object.assign(TERMS,{
  "RNA": {r:"アールエヌエー", c:"物質", d:"リボ核酸。DNAの情報を写しとってタンパク質をつくるときにはたらく。糖はリボース、塩基はA・U・G・C（チミンのかわりにウラシル）。ふつう1本鎖。"},
  "ウラシル": {r:"うらしる", c:"物質", d:"RNAだけにある塩基。記号U。DNAのチミン（T）のかわりにふくまれ、アデニン（A）と対になる。"},
  "転写": {r:"てんしゃ", c:"しくみ", d:"DNAの塩基配列の一部を写しとって、RNA（mRNA）をつくること。核の中で行われる。"},
  "翻訳": {r:"ほんやく", c:"しくみ", d:"mRNAの塩基配列をもとに、アミノ酸をつないでタンパク質をつくること。リボソームで行われる。塩基3つで1つのアミノ酸を指定する。"},
  "mRNA": {r:"エムアールエヌエー", c:"物質", d:"伝令RNA。DNAから転写された遺伝情報を、リボソームへ運ぶRNA。"},
  "tRNA": {r:"ティーアールエヌエー", c:"物質", d:"運搬RNA。mRNAの暗号にしたがって、アミノ酸をリボソームへ運んでくるRNA。"},
  "コドン": {r:"こどん", c:"語句", d:"mRNAの、となり合う塩基3つの組。1つのコドンが1つのアミノ酸を指定する。"},
  "セントラルドグマ": {r:"せんとらるどぐま", c:"しくみ", d:"遺伝情報は DNA → RNA → タンパク質 の順に一方向に流れる、という考え方。"},
  "遺伝子の発現": {r:"いでんしのはつげん", c:"しくみ", d:"遺伝子の情報をもとに、タンパク質がつくられること。転写と翻訳による。"},
  "分化": {r:"ぶんか", c:"しくみ", d:"細胞が、筋肉・神経・皮膚などの特定の形やはたらきをもつ細胞に変わること。どの細胞も同じ遺伝子をもつが、はたらく遺伝子が細胞ごとにちがうことで起こる。"},
  "だ腺染色体": {r:"だせんせんしょくたい", c:"しくみ", d:"ユスリカやショウジョウバエの幼虫のだ腺にある、ふつうの100〜150倍も大きい染色体。しま模様が見える。"},
  "パフ": {r:"ぱふ", c:"しくみ", d:"だ腺染色体のところどころに見られる、ふくらんだ部分。そこではDNAがほどけて転写がさかんに行われ、RNAがつくられている。", tip:"パフ＝転写が行われている場所。ピロニン（RNAを赤く染める）でよく染まる。成長の時期によってパフの位置が変わる。"}
});

UNITS.push({
  id:"U11", no:11, label:"BL-07", abc:"BL07", short:"遺伝情報の発現", title:"遺伝情報の発現（転写と翻訳）", field:"遺伝子とそのはたらき", lv:2,
  catch:"DNAに書かれた情報は、そのままでははたらきません。RNAに写しとられ、タンパク質がつくられてはじめて、からだの形やはたらきになります。",
  flowSteps:["DNAとRNAのちがい","転写","翻訳","セントラルドグマ","パフと分化"],
  flow:[
    {h:"① DNAとRNAのちがい",
     figs:[{"src":"figs/u11_rna.svg","note":"RNAのヌクレオチド（糖はリボース）"}],
     p:["遺伝情報をもとにタンパク質をつくるときには、[[RNA]]という物質がはたらきます。",
        "RNAの糖はリボース（DNAはデオキシリボース）です。塩基は、DNAのチミン（T）のかわりに[[ウラシル]]（U）をもちます。",
        "DNAは2本鎖ですが、RNAはふつう1本鎖です。"],
     point:"RNA：糖＝リボース、塩基＝A・U・G・C、1本鎖。「TのところがUに変わる」と覚える。",
     exam:"DNAとRNAのちがい（糖・塩基・本数）の表がよく出る。"},
    {h:"② 転写 ― DNAからRNAへ写しとる",
     p:["DNAの2本鎖の一部がほどけ、片方の鎖の塩基配列が写しとられて[[mRNA]]がつくられます。これを[[転写]]といいます。",
        "写しとるときも相補性のルールにしたがいます。ただし、DNAのAに対してはT ではなくUが対になります。",
        "真核細胞では、転写は核の中で行われ、できたmRNAは核の外へ出ていきます。"],
     sim:"u11_tr",
     point:"転写：DNA → mRNA（核の中）。DNAのA→U、T→A、G→C、C→G。",
     exam:"DNAの塩基配列からmRNAの配列を答える問題が出る。AはTではなくUになることに注意。"},
    {h:"③ 翻訳 ― RNAからタンパク質へ",
     p:["mRNAはリボソームにつきます。mRNAの塩基3つの組（[[コドン]]）が、1つのアミノ酸を指定します。",
        "[[tRNA]]がコドンに合うアミノ酸を運んできて、アミノ酸がつぎつぎとつながり、タンパク質ができます。これを[[翻訳]]といいます。",
        "アミノ酸の並び方がちがうと、ちがうタンパク質になります。"],
     sim:"u11_codon",
     point:"翻訳：mRNA → タンパク質（リボソーム）。塩基3つ（コドン）で1つのアミノ酸。",
     exam:"「塩基300個のmRNAは何個のアミノ酸を指定するか」→ 300÷3＝100個。"},
    {h:"④ セントラルドグマ",
     p:["遺伝情報は、DNA → RNA → タンパク質 の順に流れます。この考え方を[[セントラルドグマ]]といいます。",
        "遺伝子の情報をもとにタンパク質がつくられることを、[[遺伝子の発現]]といいます。",
        "「転写」は書き写すこと、「翻訳」は塩基のことばをアミノ酸のことばに訳すこと、と漢字の意味で覚えましょう。"],
     point:"DNA →（転写）→ RNA →（翻訳）→ タンパク質＝セントラルドグマ",
     exam:"転写と翻訳の取りちがえに注意。転写＝DNA→RNA、翻訳＝RNA→タンパク質。"},
    {h:"⑤ パフと細胞の分化",
     p:["ユスリカなどの幼虫のだ腺には、とても大きな[[だ腺染色体]]があります。ところどころにふくらんだ[[パフ]]が見られます。",
        "パフではDNAがほどけて転写がさかんに行われています。成長の時期によって、パフの位置が変わります。つまり、時期によってはたらく遺伝子がちがうのです。",
        "からだのどの細胞も同じ遺伝子をもっていますが、細胞によってはたらく遺伝子がちがいます。そのため、筋肉や神経など、ちがう細胞に[[分化]]します。"],
     sim:"u11_puff",
     point:"パフ＝転写がさかんな場所。時期によって位置が変わる。はたらく遺伝子のちがいで細胞が分化する。",
     exam:"パフで行われていること（転写・RNA合成）がよく問われる。"}
  ],
  tables:[
    {title:"DNAとRNAのくらべ", head:["","DNA","RNA"], rows:[["糖","デオキシリボース","リボース"],["塩基","A・T・G・C","A・U・G・C"],["形","2本鎖（二重らせん）","1本鎖"],["おもな場所","核（染色体）","核から細胞質へ"],["はたらき","遺伝情報を保管","タンパク質合成にはたらく"]]}
  ],
  quiz:[
    {q:"RNAにふくまれる糖はどれか。",c:["リボース","デオキシリボース","グルコース","スクロース"],e:"DNAはデオキシリボース。"},
    {q:"RNAにあって、DNAにはない塩基はどれか。",c:["ウラシル","チミン","アデニン","グアニン"],e:"TのかわりにU。"},
    {q:"DNAの塩基配列を写しとってmRNAをつくることを何というか。",c:["転写","翻訳","複製","分化"],e:"核の中で行われる。"},
    {q:"mRNAの情報をもとにタンパク質をつくることを何というか。",c:["翻訳","転写","複製","発現"],e:"リボソームで行われる。"},
    {q:"翻訳が行われる場所はどれか。",c:["リボソーム","核","ミトコンドリア","液胞"],e:"リボソームでアミノ酸がつながる。"},
    {q:"1つのアミノ酸を指定するmRNAの塩基の数はいくつか。",c:["3個","1個","2個","4個"],e:"コドン＝塩基3つ。"},
    {q:"アミノ酸をリボソームへ運ぶRNAはどれか。",c:["tRNA","mRNA","DNA","ATP"],e:"tRNA＝運搬RNA。"},
    {q:"遺伝情報が DNA → RNA → タンパク質 と流れるという考え方を何というか。",c:["セントラルドグマ","細胞説","共生説","シャルガフの規則"],e:"一方向に流れる。"},
    {q:"DNAの塩基配列がTACGのとき、転写されてできるmRNAの配列はどれか。",c:["AUGC","ATGC","UACG","TACG"],e:"T→A、A→U、C→G、G→C。",t:"n"},
    {q:"塩基が300個並んだmRNAから翻訳されるアミノ酸は最大何個か。",c:["100個","300個","900個","150個"],e:"300÷3＝100。",t:"n"},
    {q:"だ腺染色体のパフで行われていることとして正しいものはどれか。",c:["DNAが転写されてRNAがつくられている","DNAが複製されている","タンパク質が分解されている","染色体が分裂している"],e:"パフ＝転写がさかんな場所。",t:"n"},
    {q:"同じ個体の筋肉の細胞と神経の細胞について正しいものはどれか。",c:["同じ遺伝子をもつが、はたらく遺伝子がちがう","もっている遺伝子がまったくちがう","神経の細胞には遺伝子がない","はたらく遺伝子がすべて同じ"],e:"分化のしくみ。",t:"n"}
  ]
});

SIMS.u11_tr = {
  title:"DNAを転写してmRNAをつくろう",
  html:`<svg viewBox="0 0 360 110" role="img" aria-label="転写"><g class="d"></g><g class="r"></g><text x="8" y="33" font-size="11">DNA</text><text x="8" y="88" font-size="11">mRNA</text></svg><div class="simctl"><button data-n="A">A</button><button data-n="U">U</button><button data-n="G">G</button><button data-n="C">C</button><button data-n="T">T</button><button data-n="new">新しい問題</button></div><p class="simmsg"></p>`,
  init(el){const P={A:"U",T:"A",G:"C",C:"G"},col={A:"#e5533c",T:"#3d6fd6",U:"#9b59b6",G:"#2f9e44",C:"#e8a33d"};let s,ans;
    const box=(x,y,b)=>`<rect x="${x}" y="${y}" width="38" height="32" rx="6" fill="${b?col[b]:"var(--paper)"}" stroke="var(--sub)"/><text x="${x+19}" y="${y+22}" font-size="16" text-anchor="middle" fill="#fff">${b||""}</text>`;
    const draw=()=>{SV.q(el,".d").innerHTML=s.map((b,i)=>box(50+i*46,15,b)).join("");SV.q(el,".r").innerHTML=s.map((b,i)=>box(50+i*46,68,ans[i])).join("")};
    const nw=()=>{s=Array.from({length:6},(_, i)=>i===0?"A":"ATGC"[Math.floor(Math.random()*4)]);ans=[];draw();SV.msg(el,"DNAの塩基に対応するRNAの塩基を、左から押そう。")};
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-n]");if(!b)return;const v=b.dataset.n;if(v==="new")return nw();if(ans.length>=6)return;const i=ans.length;
      if(P[s[i]]===v){ans.push(v);draw();SV.msg(el,ans.length===6?"⭕ 完成！ これが<b>転写</b>。":"⭕ 正解！")}else SV.msg(el,v==="T"&&s[i]==="A"?"✖ RNAには<b>Tがない</b>！ Aの相手は<b>U（ウラシル）</b>。":`✖ ${s[i]}の相手は？`)});nw();}
};
SIMS.u11_codon = {
  title:"塩基3つで、アミノ酸1つ",
  html:`<svg viewBox="0 0 360 150" role="img" aria-label="翻訳のモデル"><g class="m"></g><g class="a"></g></svg><div class="simctl"><button data-k="next">リボソームを進める ▶</button><button data-k="reset">はじめから</button></div><p class="simmsg"></p>`,
  init(el){const seq="AUGUUUGGCAAAUGG",A=["メチオニン","フェニルアラニン","グリシン","リシン","トリプトファン"],col=["#e5533c","#3d6fd6","#2f9e44","#e8a33d","#9b59b6"];let k=0;
    const draw=()=>{let m="";seq.split("").forEach((b,i)=>{const c=Math.floor(i/3);m+=`<rect x="${15+i*22}" y="95" width="20" height="26" fill="${c<k?col[c]:"#ccc"}" opacity="${c<k?.85:1}"/><text x="${25+i*22}" y="113" font-size="12" text-anchor="middle">${b}</text>`});
      if(k<5)m+=`<rect x="${13+k*66}" y="88" width="68" height="40" rx="10" fill="none" stroke="#555" stroke-width="2"/>`;SV.q(el,".m").innerHTML=m;
      let a="";for(let c=0;c<k;c++){a+=`<circle cx="${48+c*66}" cy="45" r="20" fill="${col[c]}"/>`+(c?`<line x1="${8+c*66}" y1="45" x2="${28+c*66}" y2="45" stroke="var(--sub)" stroke-width="3"/>`:"")}SV.q(el,".a").innerHTML=a;
      SV.msg(el,k===0?"mRNA（下）にリボソーム（わく）がつく。ボタンで進めよう。":k<5?`コドン「${seq.substr((k-1)*3,3)}」→ <b>${A[k-1]}</b>（tRNAが運んできた）。アミノ酸が${k}個つながった。`:"5つのコドン → 5個のアミノ酸がつながった。これが<b>翻訳</b>。塩基15個 ÷ 3 ＝ アミノ酸5個")};
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-k]");if(!b)return;if(b.dataset.k==="reset")k=0;else if(k<5)k++;draw()});draw();}
};
SIMS.u11_puff = {
  title:"だ腺染色体のパフ",
  html:`<svg viewBox="0 0 360 110" role="img" aria-label="だ腺染色体"><g class="c"></g></svg><div class="simctl"><button data-t="0">幼虫の前半</button><button data-t="1">幼虫の後半</button><button data-t="2">さなぎになる前</button></div><p class="simmsg"></p>`,
  init(el){const P=[[80,250],[150,300],[110,200]];const draw=t=>{let h=`<rect x="20" y="40" width="320" height="30" rx="14" fill="#d9c7ec"/>`;for(let x=30;x<340;x+=14)h+=`<rect x="${x}" y="40" width="${4+(x*7)%6}" height="30" fill="#8e6cc7"/>`;
      P[t].forEach(x=>h+=`<ellipse cx="${x}" cy="55" rx="22" ry="28" fill="#e5533c" opacity=".55"/>`);SV.q(el,".c").innerHTML=h;SV.qa(el,"[data-t]").forEach(b=>b.classList.toggle("on",+b.dataset.t===t));
      SV.msg(el,"赤くふくらんだところが<b>パフ</b>。DNAがほどけて<b>転写</b>（RNA合成）がさかん。時期によって<b>位置が変わる</b>＝はたらく遺伝子が変わる。")};
    el.addEventListener("click",ev=>{const b=ev.target.closest("[data-t]");if(b)draw(+b.dataset.t)});draw(0);}
};
