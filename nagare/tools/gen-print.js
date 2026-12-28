/* node tools/gen-print.js [単元番号…] で、print/uNN.pdf（単元ごとのプリント）と print/all.pdf（全単元）を作る。
   中身は units/*.js（説明）と mondai/*.js（練習・確認・計算）から取る。説明や問題を直したら、作り直す。
   ページ順：説明 → 練習問題 → 確認問題（＋計算）→ 解答と解説。Playwright（Chromium）が必要。 */
const fs=require("fs"),path=require("path"),{chromium}=require("playwright");
const D=path.join(__dirname,"..")+"/", rd=d=>fs.readdirSync(D+d).filter(f=>f.endsWith(".js")).sort().map(f=>fs.readFileSync(D+d+"/"+f,"utf8")).join("\n");
const {UNITS,MONDAI}=new Function(fs.readFileSync(D+"data.js","utf8")+"\n"+rd("units")+"\nconst MONDAI={};\n"+rd("mondai")+"\nreturn {UNITS:UNITS.sort((a,b)=>a.no-b.no),MONDAI}")();
const site=JSON.parse(fs.readFileSync(D+"site.json","utf8"));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const tx=s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/\n/g,"<br>");
const fmt=s=>tx(s).replace(/\[\[(.+?)\]\]/g,(m,x)=>`<span class="k">${x.split("=")[0]}</span>`).replace(/\(\((.+?)\)\)/g,(m,x)=>x.split("=")[0]).replace(/\{([^:{}]+):([^{}]+)\}/g,"<ruby>$1<rt>$2</rt></ruby>");
const img=(src,cap)=>`<figure><img src="file://${D}${esc(src)}">${cap?`<figcaption>${fmt(cap)}</figcaption>`:""}</figure>`;
const M4="①②③④", band=t=>`<div class="b band">${esc(t)}</div>`;

/* ページの種類ごとに、かたまり（.b）の並びを作る。組みつけはブラウザの中の layout() */
function parts(u){const m=MONDAI[u.no];
  const setsu=u.flow.map(s=>`<div class="b card"><h3>${esc(s.h)}</h3>${s.p.map(p=>`<p>${fmt(p)}</p>`).join("")}${(s.figs||[]).filter(f=>!/\/ex_/.test(f.src)).map(f=>img(f.src,(f.hs||[]).some(h=>h[4])&&f.hs.length<9?f.hs.map(h=>h[2]).join("　"):"")).join("")}${s.point?`<div class="pt"><i>POINT</i>${fmt(s.point)}</div>`:""}${s.exam?`<div class="ex"><i>テストに出る</i>${fmt(s.exam)}</div>`:""}</div>`);
  const ren=[],renA=[];
  m.practice.filter(s=>s.w).forEach(s=>{ren.push(band(s.h));
    const ans=s.w.flatMap(w=>[...w.matchAll(/⟦(.+?)⟧/g)].map(x=>x[1]));
    ren.push(`<div class="b bank"><i>語群</i>${[...ans].sort((a,b)=>a.localeCompare(b,"ja")).map(esc).join("　／　")}</div>`);
    if(s.figs)ren.push(`<div class="b">${s.figs.map(f=>img(...f)).join("")}</div>`);
    s.w.forEach((w,i)=>ren.push(`<div class="b w"><b>(${i+1})</b>${esc(w.replace(/^＊/,"")).replace(/⟦(.+?)⟧/g,(x,a)=>`<span class="bl" style="width:${Math.max(5,Math.min(13,a.length+3))}em"></span>`)}</div>`));
    renA.push(`<div class="b an"><h4>${esc(s.h)}</h4>${s.w.map((w,i)=>`<span><b>(${i+1})</b> ${[...w.matchAll(/⟦(.+?)⟧/g)].map(x=>esc(x[1])).join("、")}${w[0]==="＊"?"（順番は自由）":""}</span>`).join("　")}</div>`)});
  const c0=m.check[0],kaku=[band("正しいものを①〜④から選ぼう")],kakuA=[];
  const extra=m.check.slice(1).reduce((n,s)=>n+s.q.length,0);
  c0.q.forEach((q,i)=>{kaku.push(`<div class="b q"><p><b class="n">${i+1}</b>${tx(q.q)}</p>${(q.figs||[]).map(f=>img(...f)).join("")}<ol class="${q.c.every(c=>c.length<=11)?"two":""}">${q.c.map((c,k)=>`<li><b>${M4[k]}</b>${tx(c)}</li>`).join("")}</ol></div>`);
    kakuA.push(`<div class="b a"><b class="n">${i+1}</b><b class="k">${M4[q.a]}</b>　${tx(q.e.replace(/^正解(（誤り）)?は[①-④][^。]*。/,""))}</div>`)});
  const line=(s,f)=>esc(s).replace(/\[(.+?)\]/g,(x,a)=>f(a));
  const cal=[],calA=[];
  if(m.calc){cal.push(band("計算してみよう"));if(m.formula)cal.push(`<div class="b bank"><i>公式</i>${m.formula.map(([a,b])=>`${esc(a)}＝${esc(b)}`).join("<br>")}</div>`);
    m.calc.forEach((p,i)=>{cal.push(`<div class="b q"><p><b class="n">${i+1}</b>${tx(p.given)}</p>${p.fig?img(p.fig):""}${p.subs.map((s,j)=>`<div class="s">(${j+1}) ${esc(s.ask)}<div class="l">${line(s.line,()=>'<span class="bx"></span>')}</div></div>`).join("")}</div>`);
      calA.push(`<div class="b a"><b class="n">${i+1}</b>${p.subs.map((s,j)=>`(${j+1}) ${line(s.line,a=>`<b class="k">${a}</b>`)}`).join("　")}</div>`)})}
  const kai=[band("練習問題の答え"),...renA,band("確認問題の答えと解説"),...kakuA,...(calA.length?[band("計算の答え"),...calA]:[])];
  return [["説明",setsu,"card"],["練習問題",ren,"name"],["確認問題",[...kaku,...cal],"name",extra?`過去問・実戦問題（${extra}問）は、画面の「📋 確認問題」で練習できます。`:""],["解答と解説",kai,""]].map(([t,b,k,n])=>({t,b,k,n:n||""}))}

const CSS=`@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font-family:"Zen Maru Gothic","Noto Sans JP",sans-serif;font-weight:500;color:#22222a;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{width:210mm;height:297mm;padding:10mm 12mm 8mm;display:flex;flex-direction:column;break-after:page;overflow:hidden}
.pg header{display:flex;align-items:center;gap:3mm;border-bottom:.6mm solid #d6273a;padding-bottom:2mm;font-size:9.5pt}.pg header b{font-size:14pt;font-weight:900;color:#d6273a;letter-spacing:.06em}.pg header .sp{flex:1}
.no{background:#d6273a;color:#fff;border-radius:9mm;padding:.4mm 3mm;font-weight:900}.kd{border:.4mm solid #b07a12;color:#b07a12;border-radius:9mm;padding:.2mm 3mm;font-weight:900}
h1{font-size:18pt;font-weight:900;margin:3mm 0 1mm;line-height:1.25}h1 small{font-size:11pt;color:#d6273a;margin-right:3mm}.catch{font-size:9pt;color:#555;margin:0 0 2.5mm;line-height:1.6}
.nm{display:flex;justify-content:flex-end;gap:4mm;font-size:9pt;margin:2.5mm 0}.nm span{border-bottom:.25mm solid #333;display:inline-block;height:4.5mm;width:20mm;margin-left:1.5mm}.nm span.w{width:45mm}
.bd{flex:1;min-height:0;columns:2;column-gap:7mm;column-fill:auto;line-height:1.65;overflow:hidden;margin-top:2mm}
.b{break-inside:avoid;margin:0 0 .55em}.card{border:.3mm solid #e0d8cc;border-radius:3mm;padding:.6em .9em}.card h3{margin:0 0 .3em;font-size:1.15em;color:#d6273a;font-weight:900;line-height:1.4}.card p{margin:0 0 .35em}
.k{color:#d6273a;font-weight:700}.pt,.ex{border-radius:2mm;padding:.35em .8em;margin-top:.4em;font-size:.95em;line-height:1.55}.pt{background:#e6f4ec}.ex{background:#fbf1dc}.pt i,.ex i,.bank i{display:block;font-style:normal;font-weight:900;font-size:.82em;color:#2f7d5b}.ex i,.bank i{color:#b07a12}
figure{margin:.3em 0;text-align:center}figure img{max-width:100%;max-height:var(--fh,36mm)}figcaption{font-size:.82em;color:#555;line-height:1.45}
.band{background:#d6273a;color:#fff;font-weight:900;border-radius:1.5mm;padding:.2em .8em;font-size:1.05em;break-after:avoid;margin-top:.3em}.bank{border:.4mm dashed #b07a12;border-radius:2mm;padding:.35em .8em;line-height:1.7;break-after:avoid}
.w{padding-left:2.1em;position:relative;line-height:2.05}.w>b{position:absolute;left:0;color:#d6273a}.bl{display:inline-block;border-bottom:.3mm solid #333;height:1.25em;vertical-align:-.15em;margin:0 .2em;max-width:100%}
.n{display:inline-block;background:#fde9ea;color:#d6273a;border-radius:9mm;min-width:1.7em;text-align:center;margin-right:.4em;line-height:1.55;font-weight:900}.q p{margin:0 0 .2em;font-weight:700}.q ol{list-style:none;margin:0;padding:0 0 0 1.2em}.q ol.two{display:grid;grid-template-columns:1fr 1fr}.q li b{margin-right:.4em;font-weight:500}
.s{padding-left:1em}.l{padding:.25em 0 .35em 1em}.bx{display:inline-block;width:4.2em;height:1.7em;border:.3mm solid #333;border-radius:1mm;vertical-align:middle;margin:0 .15em}
.a{line-height:1.55}.an h4{margin:0;font-size:1em;color:#b07a12}.an span{display:inline-block}
.pg footer{display:flex;justify-content:space-between;border-top:.25mm solid #ddd;padding-top:1.5mm;margin-top:2mm;font-size:8pt;color:#666}`;

/* ブラウザの中で動く：文字の大きさを下げながら、なるべく少ないページにおさめる */
function layout(secs){const min=9,max=11.6;
  const mk=(s,i,n)=>{const d=document.createElement("div");d.className="pg";d.innerHTML=s.top.replace("%P",n>1?`（${i+1}/${n}）`:"")+(i===0?s.lead:"")+`<div class="bd"></div>`+s.foot;return d};
  const out=[];
  for(const s of secs){let done=null,fs=0;
    for(let n=1;n<=4&&!done;n++)for(const fh of [40,34,28])for(let f=max;f>=min&&!done;f-=.2){
      const pgs=[];for(let i=0;i<n;i++){const p=mk(s,i,n);p.style.setProperty("--fh",fh+"mm");p.querySelector(".bd").style.fontSize=f+"pt";document.body.appendChild(p);pgs.push(p)}
      let pi=0,ok=true,box=pgs[0].querySelector(".bd");const over=()=>box.scrollWidth>box.clientWidth+1;
      for(const h of s.b){box.insertAdjacentHTML("beforeend",h);
        if(over()){let mv=[box.lastElementChild];while(mv[0].previousElementSibling&&mv[0].previousElementSibling.matches(".band,.bank"))mv.unshift(mv[0].previousElementSibling);
          if(++pi>=n){ok=false;break}box=pgs[pi].querySelector(".bd");mv.forEach(x=>box.appendChild(x));if(over()){ok=false;break}}}
      if(ok){done=pgs;fs=f}else pgs.forEach(p=>p.remove())}
    if(!done)throw new Error("おさまらない："+s.id);
    out.push(s.id+" "+done.length+"p "+fs.toFixed(1)+"pt")}
  return out}

(async()=>{const only=process.argv.slice(2).map(Number),b=await chromium.launch(),T=fs.mkdtempSync(require("os").tmpdir()+"/print-");fs.mkdirSync(D+"print",{recursive:true});
  const make=async(us,out)=>{const secs=us.flatMap(u=>parts(u).map((s,k)=>({id:u.id+s.t,b:s.b,
      top:`<header><b>江原予備校</b><span>高認 ${esc(site.title)}</span><span class="sp"></span><span class="no">第${u.no}講</span><span>${esc(u.title)}</span><span class="kd">${s.t}%P</span></header>`,
      lead:k===0?`<h1><small>第${u.no}講</small>${esc(u.title)}</h1><p class="catch">${fmt(u.catch)}</p>`:s.k==="name"?`<div class="nm">名前<span class="w"></span>日付<span></span>得点<span></span></div>`:"",
      foot:`<footer><span>江原予備校　〜 わかる・できる・自信がつく 〜</span><span>${esc(s.n)}</span><span>第${u.no}講　${s.t}</span></footer>`})));
    const f=T+"/p.html";fs.writeFileSync(f,`<!DOCTYPE html><html lang="ja"><meta charset="utf-8"><title>${us.length>1?"高認 "+esc(site.title)+" 全単元プリント":"第"+us[0].no+"講 "+esc(us[0].title)}</title><link href="https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@500;700;900&display=block" rel="stylesheet"><style>${CSS}</style><body><div id="pre" style="position:absolute;visibility:hidden;width:400px">${secs.map(s=>s.top+s.lead+s.b.join("")+s.foot).join("")}</div></body></html>`);
    const p=await b.newPage();await p.goto("file://"+f,{waitUntil:"networkidle"});
    await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>{throw new Error("画像が読めない "+i.src)})));document.fonts.check('500 12px "Zen Maru Gothic"');document.getElementById("pre").remove()});
    const r=await p.evaluate(layout,secs);await p.pdf({path:out,preferCSSPageSize:true,printBackground:true});await p.close();return r};
  for(const u of UNITS)if(!only.length||only.includes(u.no))console.log((await make([u],D+`print/u${String(u.no).padStart(2,"0")}.pdf`)).join(" | "));
  if(!only.length)console.log("all",(await make(UNITS,D+"print/all.pdf")).length);
  await b.close();fs.rmSync(T,{recursive:true})})().catch(e=>{console.error(e);process.exit(1)});
