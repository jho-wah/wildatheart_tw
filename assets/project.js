/* 專案頁共用：讀取 window.P 後產生頁面 */
const EN_PAGE=/^en/.test(document.documentElement.lang);
const MMM=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
/* 懶人包輪播：deck 為 [[圖檔, 替代文字], ...]，圖檔放在 img/ */
const DECK=(d,r)=>`<div class="deck"${r?` style="--dk-r:${r}"`:''}><div class="dk-track">${d.map(([f,a],i)=>`<figure class="dk-s"><button class="dk-z" type="button" data-i="${i}" aria-label="${EN_PAGE?`Zoom slide ${i+1}`:`放大第 ${i+1} 張`}"><img src="../img/${f}" alt="${a}" loading="lazy"></button><figcaption>${i+1} / ${d.length}</figcaption></figure>`).join('')}</div><div class="dk-nav"><button class="dk-p" type="button" aria-label="${EN_PAGE?'Previous':'上一張'}">‹</button><button class="dk-n" type="button" aria-label="${EN_PAGE?'Next':'下一張'}">›</button></div></div>`;
document.addEventListener('click',e=>{const b=e.target.closest('.dk-p,.dk-n');if(!b)return;const t=b.closest('.deck').querySelector('.dk-track');t.scrollBy({left:(b.classList.contains('dk-n')?1:-1)*t.clientWidth*.9,behavior:'smooth'})});
/* 點圖在本頁放大檢視，不另開分頁 */
document.addEventListener('click',e=>{const z=e.target.closest('.dk-z,.wk-z');if(!z)return;
  const scope=z.closest('.dk-track,.wkr');
  const imgs=[...scope.querySelectorAll('img')];let i=+z.dataset.i;
  const caps=[...scope.querySelectorAll('figcaption')].map(f=>f.textContent.trim());
  const o=document.createElement('div');o.className='dk-lb';o.setAttribute('role','dialog');o.setAttribute('aria-label',EN_PAGE?'Zoom view':'放大檢視');
  o.innerHTML=`<img alt=""><span class="dk-c"></span><button class="dk-lp" type="button" aria-label="${EN_PAGE?'Previous':'上一張'}">‹</button><button class="dk-ln" type="button" aria-label="${EN_PAGE?'Next':'下一張'}">›</button><button class="dk-x" type="button" aria-label="${EN_PAGE?'Close':'關閉'}">×</button>`;
  const im=o.querySelector('img'),c=o.querySelector('.dk-c');
  const show=()=>{im.src=imgs[i].src;im.alt=imgs[i].alt;const cap=caps[i]&&!/^\d+\s*\/\s*\d+$/.test(caps[i])?` — ${caps[i]}`:'';c.textContent=`${i+1} / ${imgs.length}${cap}`};
  const go=k=>{i=(i+k+imgs.length)%imgs.length;show()};
  const close=()=>{o.remove();document.removeEventListener('keydown',key)};
  const key=ev=>{if(ev.key==='Escape')close();else if(ev.key==='ArrowRight')go(1);else if(ev.key==='ArrowLeft')go(-1)};
  o.onclick=ev=>{if(ev.target.closest('.dk-lp'))go(-1);else if(ev.target.closest('.dk-ln'))go(1);else if(ev.target!==im)close()};
  document.addEventListener('keydown',key);document.body.appendChild(o);show();o.querySelector('.dk-x').focus()});
const PROJECTS=[
 {id:"dolphin",th:"ocean",t:"守護台灣白海豚",en:"Protect the Taiwanese White Dolphin"},
 {id:"reef",th:"ocean",t:"守護藻礁・反三接",en:"Datan Algal Reef & 3rd Fossil Gas Terminal"},
 {id:"taichung-power",th:"energy",t:"監督中火擴建",en:"Taichung Power Plant Gas Expansion",hasEn:true},
 {id:"tcc-hoping",th:"indig",t:"台泥和平廠代燒垃圾（德卡倫案）",en:"TCC Hoping Waste Co-Incineration (Dekalun)",hasEn:true},
 {id:"mining",th:"indig",t:"礦業法修法・還我土地",en:"Mining Act Reform & Return Our Land"},
 {id:"nuclear",th:"energy",t:"非核家園・核電公投",en:"Nuclear-Free Homeland & Referendum",hasEn:true},
 {id:"kehe",th:"energy",t:"協和電廠・反協和四接",en:"Hsieh-Ho Power Plant & 4th Terminal",hasEn:true},
 {id:"onshore-wind",th:"energy",t:"陸域風機・能源轉型不犧牲地方",en:"Onshore Wind Turbines & Community Protections",hasEn:true},
 {id:"shalun",th:"land",t:"南科沙崙園區・拒水電怪獸",en:"Shalun Science Park Expansion"},
 {id:"erlin",th:"land",t:"二林精機・守住台糖農地",en:"Erlin Precision Machinery Park"},
 {id:"qiaotou",th:"land",t:"守護森林與都市林",en:"Qiaotou Forest & Urban Woodlands"},
 {id:"wetland",th:"ocean",t:"彰化海岸國際級濕地",en:"Changhua Coast International Wetland"},
 {id:"wildlife",th:"wild",t:"野生動物・遊蕩犬貓管理",en:"Wildlife Conservation & Free-Roaming Dogs and Cats"},
 {id:"degrowth",th:"degrowth",t:"拯救環境的去成長",en:"Degrowth to Save the Environment"}
];
const ISSUES={"2026-01":"一月號","2026-02":"二月號","2026-03":"三月號","2026-04":"四月號","2026-05":"五月號","2026-06":"六月號","2026-07":"七月號","2026-08":"八月號","2026-09":"九月號","2026-10":"十月號","2026-11":"十一月號"};
const ISSUES_EN={"2026-01":"Jan Issue","2026-02":"Feb Issue","2026-03":"Mar Issue","2026-04":"Apr Issue","2026-05":"May Issue","2026-06":"Jun Issue","2026-07":"Jul Issue","2026-08":"Aug Issue","2026-09":"Sep Issue","2026-10":"Oct Issue","2026-11":"Nov Issue"};
const THN=EN_PAGE?{land:"Land & Forests",ocean:"Marine Ecology",energy:"Just Energy Transition",indig:"Indigenous Rights",wild:"Wildlife Conservation",degrowth:"Degrowth"}:{land:"國土山林",ocean:"海洋生態",energy:"能源轉型正義",indig:"原住民族權益",wild:"野生動物保育",degrowth:"去成長"};
// 數字卡單位：中文單位接在數字後要往上提（cj），接在中文字後要往下放（cjb），兩者字底才會對齊
const UC=(n,u)=>/^[㐀-鿿]/.test(u||"")?(/[㐀-鿿]$/.test(String(n).replace(/<[^>]*>/g,""))?' class="cjb"':' class="cj"'):"";
const POST=id=>/^https?:/.test(id)?id:`https://wildatheart.org.tw/posts/${id}`;
(function(){
  const P=window.P,$=s=>document.querySelector(s);
  const L=EN_PAGE?{
    site:'Wild at Heart Issue Project',
    overview:'Monthly Reports & Issue Projects',
    overviewHref:'../en.html',
    orgIssue:'Taiwan Wild at Heart Legal Defense Association · Issue Project',
    status:'Current status: ',
    src:'Source: ',
    sep:', ',
    zoomImg:'Zoom image: ',
    threatsKicker:'Why Protection Matters',
    casesKicker:'Individual Cases',
    ourAsks:'Our Positions',
    keyTerms:'Key Terms',
    deck:'Explainer',
    seeTl:'Jump to timeline ↓',
    where:'Where It Stands',
    stageTitle:'Case Progress',
    asksKicker:'Our Demands',
    tlKicker:'Timeline',
    tlTitle:'How It Unfolded',
    other:'Other Issue Projects',
    tlGo:'View timeline →',
    tlGoZh:'Timeline (in Chinese) →',
    cta:'Help more people see this issue',
    support:'Support Us',
    share:'Share',
    copied:'Link copied',
    all:'All',
    allCases:'All cases',
    bigOnly:'Key milestones only',
    pr:'Press release',
    footer:`Source: press releases from the Taiwan Wild at Heart Legal Defense Association website${P.extraSrc?', '+P.extraSrc:''}, and our 2026 activity records. Entries without a link reflect hearings, meetings, or events we participated in without a separate website release.`
  }:{
    site:'蠻野心足 議題專案',
    overview:'月報與議題專案總覽',
    overviewHref:'../index.html',
    orgIssue:'台灣蠻野心足生態協會 ・ 議題專案',
    status:'目前進度：',
    src:'出處：',
    sep:'、',
    zoomImg:'看全圖：',
    threatsKicker:'為什麼需要保護',
    casesKicker:'個別案件',
    ourAsks:'我們的主張',
    keyTerms:'關鍵用語',
    deck:'懶人包',
    seeTl:'看這個案件的時間軸 ↓',
    where:'走到哪裡了',
    stageTitle:'案件進度',
    asksKicker:'我們的訴求',
    tlKicker:'時間軸',
    tlTitle:'一路走來',
    other:'其他議題專案',
    tlGo:'看時間軸 →',
    tlGoZh:'看時間軸 →',
    cta:'讓更多人看見這件事',
    support:'支持蠻野',
    share:'分享議題',
    copied:'已複製連結',
    all:'全部',
    allCases:'全部案件',
    bigOnly:'只看重要節點',
    pr:'新聞稿',
    footer:`資料來源：台灣蠻野心足生態協會官網新聞稿${P.extraSrc?'、'+P.extraSrc:''}、協會 2026 年工作成果統計。沒有附新聞稿的節點，是蠻野參與但官網未另發新聞稿的開庭、會議或活動。`
  };
  document.title=`${P.title}${EN_PAGE?' | ':'｜'}${L.site}`;
  const me=PROJECTS.find(x=>x.id===P.id);document.body.className="th-"+me.th;
  const n=P.stages?P.stages.length:0;
  const BLK=B=>`
  <section${B.id?` id="${B.id}"`:''}${B.nav?` data-nav="${B.nav}"`:''}>
    <div class="kicker">${B.kicker}</div>
    <h2>${B.title}</h2>
    ${B.lede?`<p class="lede">${B.lede}</p>`:''}
    ${B.more?`<p class="wk-act"><a class="wk-link" href="${B.more.u}">${B.more.t} →</a></p>`:''}
    ${B.deck?DECK(B.deck,B.deckRatio):B.quiz?`<div class="quiz" data-b="${B.id}"></div>`:B.layout==="walk"?`<div class="walk">${B.walks.map(w=>`<div class="wkg"><div class="wkh"><b>${w.d}</b><span>${w.t}</span></div>${w.note?`<p class="wk-note">${w.note}</p>`:''}<div class="wkr">${w.items.map((x,i)=>`<figure><button class="wk-z" type="button" data-i="${i}" aria-label="${L.zoomImg}${x.c}"><img src="../img/aohua/${x.f}" alt="${x.c}" loading="lazy"></button><figcaption>${x.c}</figcaption>${x.p?`<p>${x.p}</p>`:''}</figure>`).join('')}</div></div>`).join('')}</div>`:B.layout==="ev"?`<div class="ev">${[...new Set(B.items.map(x=>x.g))].map(g=>`<div class="evg"><span class="evl">${g}</span>${B.items.filter(x=>x.g===g).map(x=>`<div class="evi"><div class="evn"><b>${x.n}</b><small>${x.u}</small></div><div class="evt"><h3>${x.h}</h3><p>${x.p}</p><div class="s">${L.src}${x.s.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join(L.sep)}</div></div></div>`).join('')}</div>`).join('<div class="eva">↓</div>')}</div>`:`<div class="homes">${B.items.map(x=>`<div class="homec">${x.img||""}<h3>${x.h}</h3><p>${x.p}</p><div class="s">${L.src}${x.s.map(([t,u])=>u?`<a href="${u}" target="_blank" rel="noopener">${t}</a>`:t).join(L.sep)}</div></div>`).join('')}</div>`}
  </section>`;
  document.body.innerHTML=`
<header class="hero"><div class="wrap">
  <div class="crumb"><a href="${L.overviewHref}">← ${L.overview}</a>${(()=>{const ms=[...new Set(P.tl.map(x=>x.d.slice(0,7).replace("/","-")))].filter(k=>ISSUES[k]).sort().reverse();if(!ms.length)return'';let y='',h='';ms.forEach(m=>{const[yy,mm]=m.split('-');if(yy!==y){y=yy;h+=`<span class="cy">${yy}</span>`}h+=`<a href="../${m}.html" title="${EN_PAGE?`${MMM[+mm-1]} ${yy} Issue (in Chinese)`:`${yy} 年 ${+mm} 月號`}">No.${mm}</a>`});return`<span class="cmw"><span class="cm"><span class="cm-in">${h}</span></span></span>`})()}</div>
  <span class="thchip">${THN[me.th]}</span><div class="issue">${L.orgIssue}</div>
  <h1>${P.h1}</h1>
  <p>${P.sub}</p>
  <div class="status${P.win?' win':''}"><i></i>${L.status}${P.now}</div>
</div></header>
<main class="wrap">
  <div class="facts">${P.facts.map(f=>`<div class="fact"><b>${f.n}<small${UC(f.n,f.u)}>${f.u||''}</small></b><span>${f.l}</span></div>`).join('')}</div>
${P.milestone?`
  <div class="mile"><span>${P.milestone.k}</span><b>${P.milestone.h}</b><p>${P.milestone.p}</p><div class="ml">${P.milestone.links.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t} ↗</a>`).join("")}</div></div>`:""}
${[P.home,...(P.blocks||[]).filter(B=>!B.after)].filter(Boolean).map(B=>BLK(B)).join("")}
${P.threats?`
  <section>
    <div class="kicker">${P.threatsKicker||L.threatsKicker}</div>
    <h2>${P.threatsTitle}</h2>
    ${P.threatsFig?`<figure class="tfig">${P.threatsFig}<figcaption>${P.threatsFigCap||''}</figcaption></figure>`:''}
    <div class="threats">${P.threats.map(([h,p],i)=>`<div class="threat"><b>${i+1}</b><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
  </section>`:''}
${(P.blocks||[]).filter(B=>B.after==="threats").map(B=>BLK(B)).join("")}
${P.cases?`
  <section id="cases">
    <div class="kicker">${P.casesKicker||L.casesKicker}</div>
    <h2>${P.casesTitle}</h2>
    ${P.casesLede?`<p class="lede">${P.casesLede}</p>`:''}
    <div class="cases">${P.cases.map(c=>`<article class="case">
      <div class="ch"><h3>${c.n}</h3>${c.place?`<span class="place">${c.place}</span>`:""}</div>
      <div class="cnow"><i></i>${c.now}</div>
      <p>${c.p}</p>
      <h4>${L.ourAsks}</h4><ol class="asks">${c.asks.map(a=>`<li>${a}</li>`).join('')}</ol>
      ${c.terms?`<h4>${L.keyTerms}</h4><dl class="terms">${c.terms.map(([t,d,im])=>`<div>${im||""}<dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`:''}
      ${c.deck?`<h4>${c.deckTitle||L.deck}</h4>${DECK(c.deck)}`:""}
      <div class="src">${L.src}${c.src.map(([t,id])=>`<a href="${POST(id)}" target="_blank" rel="noopener">${t}</a>`).join(L.sep)}</div>
      <button class="seetl" data-c="${c.id}">${L.seeTl}</button>
    </article>`).join('')}</div>
  </section>`:''}
${n?`
  <section>
    <div class="kicker">${L.where}</div>
    <h2>${P.stageTitle||L.stageTitle}</h2>
    <div class="stages" style="grid-template-columns:repeat(${n},1fr)">${P.stages.map((s,i)=>`<div class="${i<P.stage?'done':i===P.stage?'now':''}"></div>`).join('')}</div>
    <div class="stagelab" style="grid-template-columns:repeat(${n},1fr)">${P.stages.map((s,i)=>`<span class="${i===P.stage?'now':''}">${s}</span>`).join('')}</div>
  </section>`:''}
${P.asks?`
  <section>
    <div class="kicker">${L.asksKicker}</div>
    <h2>${P.askTitle}</h2>
    ${typeof P.asks[0]==='object'?`<div class="homes ask-cards">${P.asks.map((a,i)=>`<div class="homec">${a.img||''}<div class="ask-k">0${i+1}</div><h3>${a.h}</h3><p>${a.p}</p></div>`).join('')}</div>`:`<ol class="asks">${P.asks.map(a=>`<li>${a}</li>`).join('')}</ol>`}
    <div class="src">${L.src}${P.askSrc.map(([t,id])=>`<a href="${POST(id)}" target="_blank" rel="noopener">${t}</a>`).join(L.sep)}</div>
  </section>`:''}

  <section id="timeline">
    <div class="kicker">${P.tlKicker||L.tlKicker}</div>
    <h2>${P.tlTitle||L.tlTitle}</h2>
    ${P.tlLede?`<p class="lede">${P.tlLede}</p>`:""}
    <div class="filters" id="filters"></div>
    <ol class="tl" id="tl"></ol>
  </section>

  <section>
    <div class="kicker">${L.other}</div>
    <div class="more">${PROJECTS.filter(x=>x.id!==P.id).map(x=>`<a class="th-${x.th}" href="${EN_PAGE&&x.hasEn?`${x.id}-en.html`:`${x.id}.html`}">${EN_PAGE?x.en:x.t}<small>${EN_PAGE?(x.hasEn?L.tlGo:L.tlGoZh):L.tlGo}</small></a>`).join('')}</div>
  </section>

  <div class="act"><h2>${P.cta||L.cta}</h2><div style="display:flex;gap:10px;flex-wrap:wrap"><a href="https://neti.cc/8r8JmWo" target="_blank" rel="noopener">${L.support} <svg class="hrt" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.7 1.2 5.3 3.2 1.6-2 3.1-3.2 5.3-3.2 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg></a><a href="#" id="shareBtn">${L.share} <svg class="shr" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path transform="rotate(-28 12 12)" d="M14 4l8.5 7.5L14 19v-4.6c-5.6-.2-9.3 1.6-12 5.6.8-6.3 4.4-10.6 12-11.6z"/></svg></a></div></div>
  <footer>${P.footer||L.footer}</footer>
</main>`;
  // 浮動大綱：依本頁實際的段落產生（略過「其他議題專案」），支持蠻野由 nav.js 補上
  window.FTOC=[...document.querySelectorAll('main > section')].filter(s=>!s.querySelector('.more')).map((s,i)=>{if(!s.id)s.id='sec'+(i+1);const k=s.querySelector('.kicker');return ['#'+s.id,s.dataset.nav||(k?k.textContent.trim():'')]}).filter(x=>x[1]);
  // 頁首大綱：與浮動大綱同一份清單
  {const act=document.querySelector('.act');if(act&&!act.id)act.id='support';
   const hn=document.createElement('nav');hn.className='hnav';hn.innerHTML=window.FTOC.concat(act?[['#support',L.support]]:[]).map(([h,t])=>h==='#support'?`<a href="https://neti.cc/8r8JmWo" target="_blank" rel="noopener">${t}</a>`:`<a href="${h}">${t}</a>`).join('');
   document.querySelector('.hero .wrap').appendChild(hn);}
  const nv=document.createElement('script');nv.src='../assets/nav.js';document.body.appendChild(nv);
  document.getElementById('shareBtn').onclick=async e=>{e.preventDefault();const u=location.href;if(navigator.share){try{await navigator.share({title:document.title,url:u})}catch(_){}}else{await navigator.clipboard.writeText(u);alert(L.copied)}};
  document.querySelectorAll('.crumb .cm').forEach(c=>{const E=44,V=2.2;let t=0,d=0;const w=c.parentNode,st=()=>{const m=c.scrollWidth-c.clientWidth;c.classList.toggle('fit',m<=2);w.classList.toggle('l',m>2&&c.scrollLeft>1);w.classList.toggle('r',m>2&&c.scrollLeft<m-1)};const run=()=>{t=0;if(!d)return;c.scrollLeft+=d;st();const m=c.scrollWidth-c.clientWidth;if((d>0&&c.scrollLeft<m)||(d<0&&c.scrollLeft>0))t=requestAnimationFrame(run)};const set=v=>{if(v===d)return;d=v;if(d&&!t)t=requestAnimationFrame(run)};c.addEventListener('mousemove',e=>{if(c.classList.contains('fit'))return;const r=c.getBoundingClientRect(),x=e.clientX;set(x>r.right-E?V:x<r.left+E?-V:0)});c.addEventListener('mouseleave',()=>set(0));c.addEventListener('scroll',st,{passive:true});addEventListener('resize',st);st()});

  // 時間軸
  const kinds=[L.all,...new Set(P.tl.map(x=>x.k))];
  const CN=Object.fromEntries((P.cases||[]).map(c=>[c.id,c.n]));
  let kind=L.all,cs="",bigOnly=false;
  $('#filters').innerHTML=(P.cases?`<div class="cfil"><button data-c="" class="on">${L.allCases}</button>${P.cases.map(c=>`<button data-c="${c.id}">${c.n}</button>`).join('')}</div>`:'')+kinds.map(k=>`<button data-k="${k}" class="${k===L.all?'on':''}">${k}</button>`).join('')+`<label><input type="checkbox" id="bigOnly">${L.bigOnly}</label>`;
  let yr='';
  $('#tl').innerHTML=P.tl.map(x=>{
    const y=x.d.slice(0,4),head=y!==yr?`<li class="yr">${y}</li>`:'';yr=y;
    const md=x.dl||(EN_PAGE?(x.d.length===10?`${MMM[+x.d.slice(5,7)-1]} ${x.d.slice(8,10)}`:x.d.length===7?MMM[+x.d.slice(5)-1]:''):(x.d.length===10?x.d.slice(5).replace('/','.'):x.d.length===7?(+x.d.slice(5))+' 月':''));
    const m=x.d.slice(0,7).replace('/','-');
    const ilab=EN_PAGE?ISSUES_EN[m]:ISSUES[m];
    return head+`<li class="node${x.big?' big':''}" data-k="${x.k}" data-c="${x.c||''}" data-big="${x.big?1:0}">
      <div class="meta"><b>${md||y}</b><span class="k">${x.k}</span>${x.c&&CN[x.c]?`<span class="cc">${CN[x.c]}</span>`:''}</div>
      <h3>${x.t}${x.pr?`<a class="pr" href="${POST(x.pr)}" target="_blank" rel="noopener">${x.prl||L.pr} ↗</a>`:''}${ilab&&x.inIssue!==false?`<a class="iss" href="../${m}.html${P.tracks===false&&(m==="2026-10"||m==="2026-11")?"":"#tracks"}">${ilab}</a>`:''}</h3>
      ${x.p?`<p>${x.p}</p>`:''}</li>`}).join('');
  const apply=()=>{
    document.querySelectorAll('.node').forEach(el=>el.classList.toggle('hide',(kind!==L.all&&el.dataset.k!==kind)||(cs&&el.dataset.c!==cs)||(bigOnly&&el.dataset.big!=='1')));
    document.querySelectorAll('.yr').forEach(h=>{let e=h.nextElementSibling,any=false;while(e&&!e.classList.contains('yr')){if(!e.classList.contains('hide'))any=true;e=e.nextElementSibling}h.classList.toggle('hide',!any)});
  };
  const setCase=c=>{cs=c;document.querySelectorAll('#filters .cfil button').forEach(x=>x.classList.toggle('on',x.dataset.c===c));apply()};
  document.querySelectorAll('#filters button[data-k]').forEach(b=>b.onclick=()=>{kind=b.dataset.k;document.querySelectorAll('#filters button[data-k]').forEach(x=>x.classList.toggle('on',x===b));apply()});
  document.querySelectorAll('#filters .cfil button').forEach(b=>b.onclick=()=>setCase(b.dataset.c));
  document.querySelectorAll('.seetl').forEach(b=>b.onclick=()=>{setCase(b.dataset.c);$('#timeline').scrollIntoView({behavior:'smooth'})});
  $('#bigOnly').onchange=e=>{bigOnly=e.target.checked;apply()};
  // 小測驗
  document.querySelectorAll('.quiz').forEach(box=>{
    /* 題庫多於 draw 題時，每次隨機抽 draw 題；再來一次會重新抽 */
    const B=P.blocks.find(b=>b.id===box.dataset.b),pool=B.items,K=B.draw&&pool.length>B.draw?B.draw:pool.length;
    let Q,N,ans,i=0;
    const draw=()=>{const a=pool.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}Q=K<pool.length?a.slice(0,K):pool;N=Q.length;ans=Array(N).fill(null);i=0};draw();
    const src=s=>`<div class="s">${L.src}${s.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join(L.sep)}</div>`;
    const ask=()=>{const x=Q[i];
      box.innerHTML=`<div class="qz"><div class="qbar"><i style="width:${(i+1)/N*100}%"></i></div><span class="qn">${EN_PAGE?`Question ${i+1} / ${N}`:`第 ${i+1} / ${N} 題`}</span><h3>${x.q}</h3><div class="qo">${x.o.map((o,j)=>`<button data-j="${j}" class="${ans[i]===j?'on':''}">${o}</button>`).join('')}</div><div class="qnav"><button class="qp" ${i?'':'disabled'}>${EN_PAGE?'← Previous':'← 上一題'}</button><button class="qx" ${ans[i]===null?'disabled':''}>${i<N-1?(EN_PAGE?'Next →':'下一題 →'):(EN_PAGE?'See results →':'看結果 →')}</button></div></div>`;
      box.querySelectorAll('.qo button').forEach(b=>b.onclick=()=>{ans[i]=+b.dataset.j;box.querySelectorAll('.qo button').forEach(y=>y.classList.toggle('on',y===b));box.querySelector('.qx').disabled=false});
      box.querySelector('.qp').onclick=()=>{i--;ask()};
      box.querySelector('.qx').onclick=()=>{if(i<N-1){i++;ask()}else done()};
    };
    const done=()=>{const ok=ans.filter((a,k)=>a===Q[k].a).length;
      box.innerHTML=`<div class="qz qres"><span class="qn">${EN_PAGE?'Results':'作答結果'}</span><div class="qscore"><b>${Math.round(ok/N*100)}<small>%</small></b><span>${EN_PAGE?`${ok} / ${N} correct`:`答對 ${ok} / ${N} 題`}</span></div><button class="qr">${EN_PAGE?(K<pool.length?'Try another set':'Play again'):(K<pool.length?'再來一次（換一組題目）':'再玩一次')}</button></div><ol class="qsol">${Q.map((x,k)=>{const y=ans[k]===x.a;return `<li class="${y?'y':'n'}"><span class="qm">${EN_PAGE?(y?'Correct':'Incorrect'):(y?'答對':'答錯')}</span><h4>${x.q}</h4><p class="qk">${EN_PAGE?'Answer: ':'答案：'}<b>${x.o[x.a]}</b>${y?'':(EN_PAGE?` (You chose: ${x.o[ans[k]]})`:`（你選了：${x.o[ans[k]]}）`)}</p><p>${x.p}</p>${src(x.s)}</li>`}).join('')}</ol>`;
      box.querySelector('.qr').onclick=()=>{draw();ask();box.scrollIntoView({behavior:'smooth',block:'start'})};
      box.scrollIntoView({behavior:'smooth',block:'start'});
    };
    ask();
  });
})();
