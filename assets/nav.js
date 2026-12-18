/* 月報上下期導覽：依檔名 2026-MM.html 判斷上一期、下一期 */
(function(){
  const ISS=["2026-01","2026-02","2026-03","2026-04","2026-05","2026-06","2026-07","2026-08","2026-09","2026-10","2026-11"];
  const cur=(location.pathname.match(/(2026-\d\d)\.html/)||[])[1];
  const i=ISS.indexOf(cur); if(i<0) return;
  const prev=ISS[i-1], next=ISS[i+1];
  const lab=k=>`${+k.slice(5)} 月號`;
  const st=document.createElement('style');
  st.textContent=`.topnav{display:flex;gap:16px;flex-wrap:wrap;align-items:center;margin-bottom:18px}
.topnav .home{margin-bottom:0}
.topnav a.pn{color:#fefefe;opacity:.85;font-size:13px;text-decoration:none;border-bottom:1px solid rgba(254,254,254,.4)}
.topnav a.pn:hover,.topnav .home:hover{opacity:1}
.botnav{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;margin:36px 0 0;padding:16px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);font-size:14px}
.botnav a{text-decoration:none;color:var(--coral);font-weight:700}
.botnav a:hover{color:var(--ink)}
.botnav .l{justify-self:start}.botnav .c{justify-self:center}.botnav .r{justify-self:end}
.botnav small{display:block;font-weight:400;color:var(--muted);font-size:12px}`;
  document.head.appendChild(st);
  const home=document.querySelector('.hero .home');
  if(home){
    const w=document.createElement('div');w.className='topnav';
    home.parentNode.insertBefore(w,home);w.appendChild(home);
    if(prev) w.insertAdjacentHTML('beforeend',`<a class="pn" href="${prev}.html">看上個月</a>`);
    if(next) w.insertAdjacentHTML('beforeend',`<a class="pn" href="${next}.html">看下個月</a>`);
  }
  const foot=document.querySelector('main footer');
  if(foot) foot.insertAdjacentHTML('beforebegin',`<nav class="botnav">
    <span class="l">${prev?`<a href="${prev}.html">← 看上個月<small>${lab(prev)}</small></a>`:''}</span>
    <span class="c"><a href="index.html">月報與議題專案總覽</a></span>
    <span class="r" style="text-align:right">${next?`<a href="${next}.html">看下個月 →<small>${lab(next)}</small></a>`:''}</span></nav>`);
})();

/* 手機版焦點：文字往上捲到黏住的圖時，圖隨重疊程度漸變透明；文字、節點與時間線完整顯示在圖上方 */
(function(){
  const fo=document.getElementById('focus');if(!fo)return;
  const st=fo.querySelector('.sticky'),steps=fo.querySelector('.steps');if(!st||!steps)return;
  const s=document.createElement('style');
  s.textContent='@media(max-width:820px){#focus .sticky{z-index:1;transition:opacity .15s linear;will-change:opacity}#focus .steps{position:relative;z-index:2}}';
  document.head.appendChild(s);
  const mq=window.matchMedia('(max-width:820px)'),FADE=140;
  let raf=0;
  const upd=()=>{raf=0;
    if(!mq.matches||st.offsetHeight>innerHeight*.58||getComputedStyle(st).position!=='sticky'){st.style.opacity='';st.style.pointerEvents='';return;}
    const r=st.getBoundingClientRect(),sr=steps.getBoundingClientRect();
    /* 文字區頂端超過圖片底部多少，就淡掉多少；文字區整個捲過圖片後再讓圖回來 */
    const over=r.bottom-sr.top, past=sr.bottom-r.top;
    let o=1;
    if(past<=0) o=1;
    else if(over>0){o=Math.max(0,Math.min(1,1-over/FADE));if(past<FADE)o=Math.max(o,1-past/FADE);}
    st.style.opacity=o.toFixed(3);st.style.pointerEvents=o<.3?'none':'';
  };
  const on=()=>{if(!raf)raf=requestAnimationFrame(upd);};
  addEventListener('scroll',on,{passive:true});addEventListener('resize',on);
  (mq.addEventListener?mq.addEventListener('change',on):mq.addListener(on));
  upd();
})();

/* 浮動大綱：捲過頁首後出現、跟著頁面移動；預設在右側展開，可收起；拖曳把手可移到上、下、左、右，點一下把手換到下一個位置 */
(function(){
  const hn=document.body.dataset.hnav!==undefined?(document.querySelector('.hero .outl')||document.querySelector('.hero')):(document.querySelector('.hero nav')||document.querySelector('.hero'));if(!hn)return;
  const act=document.querySelector('.act');if(act&&!act.id)act.id='support';
  const SUP=/^en/.test(document.documentElement.lang)?'Support Us':'支持蠻野',DON='https://neti.cc/8r8JmWo';
  // 支持蠻野一律放最後：頁面有支持區塊就跳到該處，沒有就連到捐款頁
  const L=(window.FTOC||[...hn.querySelectorAll('a')].map(a=>{const h=a.getAttribute('href');return [h,h==='#next'?'即將登場':a.textContent.trim()]})).filter(([h])=>h!=='#support'&&document.querySelector(h)).concat([[document.getElementById('support')?'#support':DON,SUP]]);
  if(!L.length)return;
  const s=document.createElement('style');
  s.textContent=`.ftoc{position:fixed;z-index:60;display:flex;gap:6px;transition:opacity .25s;font-family:var(--sans)}
.ftoc.off{opacity:0;pointer-events:none}
.ftoc[data-pos=right]{right:12px;top:50%;transform:translateY(-50%);flex-direction:column;align-items:flex-end}
.ftoc[data-pos=left]{left:12px;top:50%;transform:translateY(-50%);flex-direction:column;align-items:flex-start}
.ftoc[data-pos=top]{top:10px;left:50%;transform:translateX(-50%);align-items:center}
.ftoc[data-pos=bottom]{bottom:12px;left:50%;transform:translateX(-50%);align-items:center}
.ftoc .fl,.ftoc .ctl{display:flex;gap:6px;flex-direction:inherit;align-items:inherit}
.ftoc[data-pos=left] .ctl,.ftoc[data-pos=right] .ctl{flex-direction:column}
.ftoc[data-pos=top] .ctl,.ftoc[data-pos=bottom] .ctl{flex-direction:row}
.ftoc a,.ftoc button{background:#fefefe;color:var(--ink);border:1px solid var(--line);border-radius:999px;padding:6px 14px;font:13px/1.4 var(--sans);text-decoration:none;box-shadow:0 2px 10px rgba(87,46,16,.14);white-space:nowrap;cursor:pointer}
.ftoc a:hover,.ftoc a.on{background:var(--coral-soft);border-color:var(--coral)}
.ftoc .hd,.ftoc .tg,.ftoc .hb{width:34px;height:34px;padding:0;display:flex;align-items:center;justify-content:center;flex:none}
.ftoc .hd svg,.ftoc .tg svg,.ftoc .hb svg{display:block}
.ftoc .hb{display:none;color:var(--th,var(--coral))}
.ftoc .hb:hover{background:var(--coral-soft);border-color:var(--th,var(--coral))}
.ftoc.min .hb{display:flex}
.ftoc .hd{cursor:grab;touch-action:none}
.ftoc.drag{transition:none;transform:none!important;opacity:.85}
.ftoc.drag .hd{cursor:grabbing}
.ftoc.min .fl{display:none}
@media(max-width:820px){.ftoc a{padding:5px 11px;font-size:12px}.ftoc .hd,.ftoc .tg,.ftoc .hb{width:30px;height:30px}
 .ftoc[data-pos=top] .fl,.ftoc[data-pos=bottom] .fl{overflow-x:auto;max-width:calc(100vw - 110px);scrollbar-width:none}}
@media print{.ftoc{display:none}}`;
  document.head.appendChild(s);
  const P=['right','bottom','left','top'];
  let pos='right';try{const v=localStorage.getItem('ftocPos');if(P.includes(v))pos=v}catch(e){}
  const EN=/^en/.test(document.documentElement.lang);
  const box=document.createElement('nav');box.className='ftoc off';box.dataset.pos=pos;box.setAttribute('aria-label',EN?'On this page':'本頁大綱');
  const IC_DOT='<svg width="12" height="18" viewBox="0 0 12 18" aria-hidden="true" fill="currentColor"><circle cx="3" cy="3" r="1.7"/><circle cx="9" cy="3" r="1.7"/><circle cx="3" cy="9" r="1.7"/><circle cx="9" cy="9" r="1.7"/><circle cx="3" cy="15" r="1.7"/><circle cx="9" cy="15" r="1.7"/></svg>',
    IC_MIN='<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    IC_MENU='<svg width="16" height="14" viewBox="0 0 16 14" aria-hidden="true"><path d="M2 2h12M2 7h12M2 12h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    IC_HRT='<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.1C.8 8.4 3 4.5 6.8 4.5c2.1 0 3.6 1.1 4.2 2.6h2c.6-1.5 2.1-2.6 4.2-2.6 3.8 0 6 3.9 4.4 7.4C19.5 16.4 12 21 12 21z"/></svg>';
  const T=EN?{mv:'Drag or click to move',mva:'Move outline',min:'Collapse outline',max:'Expand outline'}:{mv:'拖曳或點一下，換到畫面其他位置',mva:'移動大綱位置',min:'收起大綱',max:'展開大綱'};
  box.innerHTML=`<div class="ctl"><button class="hd" type="button" title="${T.mv}" aria-label="${T.mva}">${IC_DOT}</button><button class="tg" type="button" aria-expanded="true" title="${T.min}" aria-label="${T.min}">${IC_MIN}</button><a class="hb" href="${DON}" target="_blank" rel="noopener" title="${SUP}" aria-label="${SUP}">${IC_HRT}</a></div><div class="fl">${L.map(([h,t])=>`<a href="${h}"${/^https?:/.test(h)?' target="_blank" rel="noopener"':''}>${t}</a>`).join('')}</div>`;
  document.body.appendChild(box);
  const hd=box.querySelector('.hd'),tg=box.querySelector('.tg'),A=[...box.querySelectorAll('.fl a')];
  tg.onclick=()=>{const m=box.classList.toggle('min');tg.innerHTML=m?IC_MENU:IC_MIN;tg.title=m?T.max:T.min;tg.setAttribute('aria-label',tg.title);tg.setAttribute('aria-expanded',String(!m))};
  const set=p=>{pos=p;box.classList.remove('drag');box.style.left=box.style.top=box.style.right=box.style.bottom='';box.dataset.pos=p;try{localStorage.setItem('ftocPos',p)}catch(e){}};
  let drag=null;
  hd.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,m:false};hd.setPointerCapture(e.pointerId)});
  hd.addEventListener('pointermove',e=>{if(!drag)return;
    if(!drag.m){if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;const r=box.getBoundingClientRect();drag.m=true;drag.ox=drag.x-r.left;drag.oy=drag.y-r.top;box.style.right=box.style.bottom='auto';box.classList.add('drag')}
    box.style.left=(e.clientX-drag.ox)+'px';box.style.top=(e.clientY-drag.oy)+'px'});
  const end=e=>{if(!drag)return;const d=drag;drag=null;
    if(!d.m){set(P[(P.indexOf(pos)+1)%4]);return}
    const x=e.clientX,y=e.clientY,D={left:x,right:innerWidth-x,top:y,bottom:innerHeight-y};
    set(Object.keys(D).reduce((a,b)=>D[a]<=D[b]?a:b))};
  hd.addEventListener('pointerup',end);hd.addEventListener('pointercancel',end);
  new IntersectionObserver(es=>es.forEach(en=>box.classList.toggle('off',en.isIntersecting))).observe(hn);
  const S=L.map(([h])=>h[0]==='#'?document.querySelector(h):null);
  let raf=0;const mark=()=>{raf=0;let k=-1;S.forEach((el,i)=>{if(el&&el.getBoundingClientRect().top<innerHeight*.4)k=i});A.forEach((a,i)=>a.classList.toggle('on',i===k))};
  addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(mark)},{passive:true});mark();
})();

/* 協會 Logo 與頁尾聯絡資訊：所有頁面共用，底色跟著各頁主題色 */
(function(){
  const base=new URL('../',document.currentScript.src).href,L=f=>`${base}img/logo/${f}`;
  const s=document.createElement('style');
  s.textContent=`.wlogo-row{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 16px}.wlogo{display:block;min-width:0}.wlogo img{display:block;height:28px;width:auto;max-width:100%}
.wlogo-row.has-act{align-items:center;position:relative;z-index:40}.wl-act{flex:none;display:flex;flex-direction:row;align-items:center;gap:8px}.wl-act .lang,.wl-lang{display:inline-flex;align-items:center;justify-content:center;margin:0;font-size:13px;font-weight:700;line-height:1.35;padding:5px 12px;color:#fefefe;text-decoration:none;border:1.5px solid rgba(254,254,254,.75);border-radius:999px;white-space:nowrap;transition:background .15s,color .15s,border-color .15s}
.wl-act .lang:hover,.wl-lang:hover{background:#fefefe;color:var(--coral);border-color:#fefefe;text-decoration:none}
body[class*="th-"] .wl-lang{color:color-mix(in srgb,var(--th) 75%,#000);border-color:color-mix(in srgb,var(--th) 45%,transparent)}
body[class*="th-"] .wl-lang:hover{background:var(--th);color:#fefefe;border-color:var(--th)}
.wl-act .lang .lang-s,.wl-lang .lang-s{display:none}
.wl-menu-wrap{position:relative}
.wl-menu-btn{width:34px;height:34px;padding:0;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;border:1.5px solid rgba(254,254,254,.75);background:transparent;color:#fefefe;cursor:pointer;transition:background .15s,color .15s,border-color .15s}
.wl-menu-btn:hover,.wl-menu-btn[aria-expanded="true"]{background:#fefefe;color:var(--coral);border-color:#fefefe}
.wl-drawer{position:absolute;top:calc(100% + 10px);right:0;min-width:196px;padding:8px;border-radius:14px;background:#fefefe;border:1px solid var(--line);box-shadow:0 12px 30px rgba(87,46,16,.24);display:grid;gap:2px;z-index:50}
.wl-drawer[hidden]{display:none}
.wl-drawer a{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:9px;color:var(--ink);font-size:14.5px;font-weight:700;text-decoration:none;white-space:nowrap}
.wl-drawer a:hover,.wl-drawer a:focus-visible{background:var(--coral-soft);color:var(--coral)}
@media(max-width:600px){.wl-act{flex-direction:row;align-items:center;gap:6px}.wl-act .lang,.wl-lang{font-size:12px;padding:4.5px 10px;line-height:1.3}.wl-act .lang .lang-l,.wl-lang .lang-l{display:none}.wl-act .lang .lang-s,.wl-lang .lang-s{display:inline}body[data-hnav] .wl-menu-btn{width:30px;height:30px}}
.wl-sup{flex:none;display:inline-flex;align-items:center;gap:5px;font-size:13px;font-weight:700;text-decoration:none;padding:6px 12px;border-radius:999px;background:#fefefe;color:var(--coral)}.wl-sup:hover{background:var(--ink);color:#fefefe}
.hero .wrap.wl-r{position:relative}.wl-r .wlogo-row{position:absolute;top:0;right:24px;margin:0;gap:10px}.wl-r .crumb{padding-right:0}@media(min-width:601px){.wl-r .topnav{padding-right:250px}}@media(max-width:900px) and (min-width:601px){.wl-r .crumb{max-width:calc(100% - 290px)}}
@media(max-width:600px){.wlogo img{height:22px}.wl-sup{font-size:12px;padding:5px 10px}.wl-r .wlogo-row{position:static;justify-content:flex-end;margin:0 0 18px}.wl-r .crumb{padding-right:0;row-gap:8px}.wl-r .topnav{row-gap:10px;line-height:1.9}}
.site-ft{background:var(--coral);color:#fefefe;margin-top:48px;padding:40px 0 24px;font:14px/1.7 var(--sans)}
.site-ft .in{max-width:1080px;margin:0 auto;padding:0 24px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr) minmax(0,1fr);gap:28px;align-items:start}
.site-ft h2{color:#fefefe;font-size:15px;letter-spacing:.15em;margin:0 0 12px;font-family:var(--sans)}
.site-ft .lg img{display:block;width:100%;max-width:230px;height:auto}.site-ft .lg{display:flex;flex-direction:column;align-items:flex-end;align-self:stretch;max-width:230px}.site-ft .lg>a{align-self:stretch}.site-ft .lg .badge{display:block;margin-top:auto;padding-top:18px}.site-ft .lg .badge img{display:block;width:auto;height:60px;max-width:none;object-fit:contain}
.site-ft ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.site-ft li{display:flex;gap:10px;align-items:flex-start}
.site-ft li svg{flex:none;margin-top:3px}
.site-ft a{color:#fefefe;text-decoration:none}
.site-ft a:hover{text-decoration:underline}
.site-ft .sns{display:flex;gap:10px;flex-wrap:wrap}
.site-ft .sns a{width:42px;height:42px;border-radius:50%;background:rgba(254,254,254,.16);display:flex;align-items:center;justify-content:center}
.site-ft .sns a:hover{background:#fefefe;color:var(--coral);text-decoration:none}
.site-ft .cp{max-width:1080px;margin:28px auto 0;padding:16px 24px 0;border-top:1px solid rgba(254,254,254,.3);font-size:12.5px;opacity:.85}
body[class*="th-"] .site-ft{background:var(--th)}
body[class*="th-"] .site-ft .sns a:hover{color:var(--th)}
.site-ft .sns a.old{width:auto;height:42px;padding:0 16px;gap:5px;border-radius:21px;background:none;border:1.5px solid rgba(254,254,254,.7);font-size:14px;font-weight:700;white-space:nowrap}
@media(max-width:820px){.site-ft .in{grid-template-columns:1fr}.site-ft .lg{flex-direction:row;align-items:flex-start;justify-content:space-between;gap:16px;max-width:none}.site-ft .lg>a{align-self:auto;flex:0 1 230px;min-width:0}.site-ft .lg .badge{flex:none;margin:0;padding:0}.site-ft .lg .badge img{height:52px}}
@media print{.site-ft .sns{display:none}}`;
  document.head.appendChild(s);
  const I=d=>`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const IC={
    tel:I('<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>'),
    fax:I('<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="9" rx="2"/><path d="M7 14h10v7H7z"/>'),
    mail:I('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
    pin:I('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>')
  };
  const S=d=>`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${d}</svg>`;
  const SNS=[
    ['Facebook','https://www.facebook.com/wildatheart.org/',S('<path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.6 1.6-1.6h1.7V3.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H7.4V13h2.8v8z"/>')],
    ['Instagram','https://www.instagram.com/wild_at_heart_taiwan/',I('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor" stroke="none"/>')],
    ['Threads','https://www.threads.com/@wild_at_heart_taiwan',I('<path d="M16.5 11.2c-.4-2.6-2.2-3.9-4.6-3.9-2.6 0-4.4 1.6-4.4 1.6"/><path d="M17 12.5c0 2.3-1.6 3.6-3.8 3.6-1.8 0-3-1-3-2.4 0-1.6 1.5-2.5 3.6-2.5 3.5 0 5.7 1.6 5.7 4.3 0 2.9-2.8 5-6.4 5C8.4 20.5 5 17.6 5 12s3.4-8.5 8-8.5c3.4 0 5.6 1.6 6.5 4.4"/>')],
    ['YouTube','https://youtube.com/@wildatheart-ngo',S('<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z"/>')]
  ];
  const EN=/^en/.test(document.documentElement.lang);
  // 新官網首頁（Logo 連結）；舊官網放在頁尾
  const HOME=`${base}home/`+(EN?"en.html":""),OLD="https://www.wildatheart.org.tw/";
  const ORG=EN?'Taiwan Wild at Heart Legal Defense Association':'台灣蠻野心足生態協會';
  const W=EN?{sup:'Support Us',ct:'Contact Us',tel:'Phone',fax:'Fax',mail:'Email',adr:'Address',addr:'9F, No. 63, Sec. 1, Hangzhou S. Rd., Zhongzheng Dist., Taipei 100022, Taiwan',fl:'Follow Us',badge:'1% for the Planet Member',cp:'© Copyright 2026 Taiwan Wild at Heart Legal Defense Association. All rights reserved.'}:{sup:'支持蠻野',ct:'聯絡我們',tel:'電話',fax:'傳真',mail:'電子郵件',adr:'地址',addr:'100022 台北市中正區杭州南路一段63號9樓',fl:'追蹤我們',badge:'1% for the Planet 會員',cp:'© Copyright 2026 台灣蠻野心足生態協會 版權所有'};
  // 頁首 Logo
  const hw=document.querySelector('.hero .wrap');
  if(hw&&hw.querySelector(".crumb,.topnav,a.home"))hw.classList.add("wl-r");
  if(hw&&!hw.querySelector('.wlogo'))hw.insertAdjacentHTML("afterbegin",`<div class="wlogo-row"><a class="wlogo" href="${HOME}"><img src="${L(document.body.className.includes("th-")?"logo-black-text.png":"logo-white-text.png")}" alt="${ORG}" onerror="this.parentNode.remove()"></a>${document.body.dataset.home!==undefined?`<div class="wl-act"><a class="wl-sup" href="https://neti.cc/8r8JmWo" target="_blank" rel="noopener">${W.sup}</a></div>`:""}</div>`);
  // 首頁與對應雙語頁：語言切換按鈕；有 data-hnav 的首頁再附上 ≡ 收納選單（認識蠻野、環境教育、白海豚媽祖宮）
  const wa=hw&&hw.querySelector('.wl-act'),lg=document.querySelector('.mnav .lang');
  if(wa&&lg){wa.appendChild(lg);wa.parentNode.classList.add('has-act')}
  else{
    // 語言切換：頁面 head 裡每個 <link rel="alternate" hreflang> 各做一顆按鈕（中文 zh-Hant、台文 nan-Hant-TW、英文 en）
    const lr=hw&&hw.querySelector('.wlogo-row'),cur=document.documentElement.lang||'zh-Hant';
    const LB={'zh-Hant':['中文','中','中文版'],'nan-Hant-TW':['台文','台','台文版'],'en':['English','EN','English version']},ORD=Object.keys(LB);
    const alts=[...document.querySelectorAll('head link[rel="alternate"][hreflang]')].filter(l=>LB[l.getAttribute('hreflang')]&&l.getAttribute('hreflang')!==cur&&l.getAttribute('href')).sort((x,y)=>ORD.indexOf(x.getAttribute('hreflang'))-ORD.indexOf(y.getAttribute('hreflang')));
    const logo=lr&&lr.querySelector('.wlogo');
    alts.forEach(l=>{
      const h=l.getAttribute('hreflang'),[lt,st,al]=LB[h],a=document.createElement('a');
      a.href=l.getAttribute('href');a.lang=h;a.hreflang=h;a.setAttribute('aria-label',al);
      a.innerHTML=`<span class="lang-l">${lt}</span><span class="lang-s">${st}</span>`;
      if(wa){a.className='lang';wa.appendChild(a);lr.classList.add('has-act')}
      else if(lr){a.className='wl-lang';lr.insertBefore(a,logo||lr.firstChild)}
    });
  }
  if(wa&&document.body.dataset.hnav!==undefined){
    const mLinks=[...document.querySelectorAll('.mnav a:not(.lang)')];
    if(mLinks.length){
      const mw=document.createElement('div');mw.className='wl-menu-wrap';
      const ml=EN?'Open site menu':'展開選單';
      mw.innerHTML=`<button class="wl-menu-btn" type="button" aria-expanded="false" aria-haspopup="menu" aria-label="${ml}" title="${ml}"><svg width="16" height="14" viewBox="0 0 16 14" aria-hidden="true"><path d="M2 2h12M2 7h12M2 12h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button><nav class="wl-drawer" hidden aria-label="${EN?'Explore Wild at Heart':'認識與主題入口'}"></nav>`;
      const dr=mw.querySelector('.wl-drawer'),btn=mw.querySelector('.wl-menu-btn');
      mLinks.forEach(a=>dr.appendChild(a.cloneNode(true)));
      const setOpen=o=>{dr.hidden=!o;btn.setAttribute('aria-expanded',String(o))};
      btn.addEventListener('click',e=>{e.stopPropagation();setOpen(dr.hidden)});
      document.addEventListener('click',e=>{if(!mw.contains(e.target))setOpen(false)});
      document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dr.hidden){setOpen(false);btn.focus()}});
      wa.appendChild(mw);
    }
  }
  // 頁尾
  const ft=document.createElement('footer');ft.className='site-ft';ft.id='contact';
  ft.innerHTML=`<div class="in">
    <div class="lg"><a href="${HOME}"><img src="${L('logo-white-text.png')}" alt="${ORG}" onerror="this.closest('.lg').firstChild.textContent='${ORG}'"></a><span class="badge"><img src="${L('1percent-planet.png')}" alt="${W.badge}" onerror="this.parentNode.remove()"></span></div>
    <div><h2>${W.ct}</h2><ul>
      <li>${IC.tel}<span class="sr">${W.tel}</span><a href="tel:+886223825789">${EN?'+886-2-2382-5789':'02-2382-5789'}</a></li>
      <li>${IC.fax}<span class="sr">${W.fax}</span><span>${EN?'+886-2-2382-5810':'02-2382-5810'}</span></li>
      <li>${IC.mail}<span class="sr">${W.mail}</span><a href="mailto:comment@wildatheart.org.tw">comment@wildatheart.org.tw</a></li>
      <li>${IC.pin}<span class="sr">${W.adr}</span><a href="https://maps.google.com/?q=100022 台北市中正區杭州南路一段63號9樓" target="_blank" rel="noopener">${W.addr}</a></li>
    </ul></div>
    <div id="follow"><h2>${W.fl}</h2><div class="sns">${SNS.map(([n,u,ic])=>`<a href="${u}" target="_blank" rel="noopener" aria-label="${n}" title="${n}">${ic}</a>`).join('')}<a class="old" href="${OLD}" target="_blank" rel="noopener">${EN?'Previous site':'舊版官網'}<svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 16 16 8M9 8h7v7"/></svg></a></div></div>
  </div>
  <div class="cp">${W.cp}</div>`;
  document.body.appendChild(ft);
  const sr=document.createElement('style');sr.textContent='.site-ft .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}';document.head.appendChild(sr);
})();


/* 按鈕可點範圍：Logo 與語言按鈕疊在連結列之上，整個圖像都能點；小圓點按鈕往外擴大可點範圍 */
(function(){
  const s=document.createElement('style');
  s.textContent=`.wl-r .wlogo-row{z-index:41}.wlogo,.wl-lang,.wl-act .lang{cursor:pointer}
.aw-dots button,.sc-dots button{position:relative}.aw-dots button::after,.sc-dots button::after{content:"";position:absolute;inset:-9px -4px}`;
  document.head.appendChild(s);
})();

/* 頁首連結列：右邊預留 Logo 與語言按鈕的寬度；連結放不下時橫向捲動、邊緣淡出（沒入），不疊到 Logo 與按鈕 */
(function(){
  const hw=document.querySelector('.hero .wrap.wl-r');if(!hw)return;
  const row=hw.querySelector('.wlogo-row'),bar=hw.querySelector('.crumb')||hw.querySelector('.topnav');if(!row||!bar)return;
  const s=document.createElement('style');
  s.textContent=`@media(min-width:601px){.wl-r .crumb,.wl-r .topnav{padding-right:var(--wl-res,250px)!important;max-width:none!important}}
.crumb,.topnav{flex-wrap:nowrap!important}
.crumb>a,.topnav>a{flex:none;white-space:nowrap}
:is(.crumb,.topnav) .cmw{position:relative;flex:1 1 0;min-width:0;display:flex}:is(.crumb,.topnav) .cm{flex:1 1 0;min-width:0;overflow-x:auto;scrollbar-width:none}:is(.crumb,.topnav) .cm::-webkit-scrollbar{display:none}:is(.crumb,.topnav) .cm-in{display:inline-flex;gap:12px;white-space:nowrap;align-items:baseline}
:is(.crumb,.topnav) .cmw:before,:is(.crumb,.topnav) .cmw:after{content:"";position:absolute;top:0;bottom:0;width:28px;pointer-events:none;z-index:1;opacity:0;transition:opacity .2s}:is(.crumb,.topnav) .cmw:before{left:0;background:linear-gradient(90deg,var(--hbg,var(--coral)),transparent)}:is(.crumb,.topnav) .cmw:after{right:0;background:linear-gradient(270deg,var(--hbg,var(--coral)),transparent)}:is(.crumb,.topnav) .cmw.l:before,:is(.crumb,.topnav) .cmw.r:after{opacity:1}`;
  document.head.appendChild(s);
  // 依 Logo 列的實際寬度預留空間（含語言按鈕），Logo 圖載入或視窗改變時重算
  const res=()=>hw.style.setProperty('--wl-res',Math.ceil(row.getBoundingClientRect().width+20)+'px');
  res();addEventListener('resize',res);
  const im=row.querySelector('img');if(im&&!im.complete)im.addEventListener('load',res);
  if(window.ResizeObserver)new ResizeObserver(res).observe(row);
  // 手寫頁面與月報的連結列：第一個連結以外的放進可捲動的列，和議題頁的月號列同樣做法
  if(bar.querySelector('.cm'))return;
  const kids=[...bar.children];if(kids.length<2)return;
  const w=document.createElement('span');w.className='cmw';w.innerHTML='<span class="cm"><span class="cm-in"></span></span>';
  const c=w.firstChild,inn=c.firstChild;kids.slice(1).forEach(k=>inn.appendChild(k));bar.appendChild(w);
  const E=44,V=2.2;let t=0,d=0;
  const st=()=>{const m=c.scrollWidth-c.clientWidth;c.classList.toggle('fit',m<=2);w.classList.toggle('l',m>2&&c.scrollLeft>1);w.classList.toggle('r',m>2&&c.scrollLeft<m-1)};
  const run=()=>{t=0;if(!d)return;c.scrollLeft+=d;st();const m=c.scrollWidth-c.clientWidth;if((d>0&&c.scrollLeft<m)||(d<0&&c.scrollLeft>0))t=requestAnimationFrame(run)};
  const set=v=>{if(v===d)return;d=v;if(d&&!t)t=requestAnimationFrame(run)};
  c.addEventListener('mousemove',e=>{if(c.classList.contains('fit'))return;const r=c.getBoundingClientRect(),x=e.clientX;set(x>r.right-E?V:x<r.left+E?-V:0)});
  c.addEventListener('mouseleave',()=>set(0));c.addEventListener('scroll',st,{passive:true});addEventListener('resize',st);st();
  if(window.ResizeObserver)new ResizeObserver(st).observe(c);
})();

/* 數字框大字與小字依實際繪製字符下緣對齊（相容 Songti TC 與 Noto Serif TC） */
(function(){
  try{
    const clean=t=>t.replace(/[,、/<>≈+]+/g,'').trim()||t.trim();
    const c=document.createElement('canvas'),ctx=c.getContext('2d',{willReadFrequently:true});
    if(!ctx)return;
    const cache=new Map();
    const inkBottom=(txt,wt,sz,fam)=>{
      const k=`${wt}|${sz}|${fam}|${txt}`;
      if(cache.has(k))return cache.get(k);
      const S=2,FS=sz*S,W=Math.max(40,Math.ceil(txt.length*FS*1.35+FS)),H=Math.ceil(FS*2.1),base=Math.round(FS*1.35);
      c.width=W;c.height=H;ctx.clearRect(0,0,W,H);
      ctx.fillStyle='#000';ctx.font=`${wt} ${FS}px ${fam}`;ctx.textBaseline='alphabetic';
      ctx.fillText(txt,Math.round(FS*.3),base);
      const d=ctx.getImageData(0,0,W,H).data;
      let maxY=-1;
      for(let y=H-1;y>=0;y--){
        const row=y*W*4;
        for(let x=0;x<W;x++){if(d[row+x*4+3]>=48){maxY=y;break;}}
        if(maxY>=0)break;
      }
      const res=maxY>=0?(maxY-base)/S:0;
      cache.set(k,res);
      return res;
    };
    const run=()=>{
      document.querySelectorAll('.fact b, .stat b, .card b, .big-n').forEach(b=>{
        if(b.closest('.pie-i'))return;
        const smalls=[...b.querySelectorAll('small')].filter(s=>s.textContent.trim());
        if(!smalls.length)return;
        let main='';
        b.childNodes.forEach(nd=>{if(nd.nodeType===3)main+=nd.textContent;else if(nd.nodeName!=='SMALL')main+=nd.textContent});
        main=clean(main);if(!main)return;
        const bs=getComputedStyle(b),botN=inkBottom(main,bs.fontWeight,parseFloat(bs.fontSize),bs.fontFamily);
        smalls.forEach(s=>{
          const st=clean(s.textContent);if(!st)return;
          const ss=getComputedStyle(s),botU=inkBottom(st,ss.fontWeight,parseFloat(ss.fontSize),ss.fontFamily);
          s.style.position='relative';
          s.style.top=(botN-botU).toFixed(2)+'px';
        });
      });
    };
    run();
    if(document.fonts&&document.fonts.ready){
      document.fonts.ready.then(()=>{cache.clear();run()});
      if(document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',()=>{cache.clear();run()});
    }
    addEventListener('resize',run,{passive:true});
  }catch(_){}
})();

/* 網頁縮圖：蠻野白圓底＋蠻野淺色 Logo，由 logo-color.png 即時繪製；img/logo/favicon.png 上傳後也可直接使用 */
(function(){
  const base=new URL('../',document.currentScript.src).href;
  const img=new Image();
  img.onload=()=>{
    const N=128,s=N*.8,o=(N-s)/2;
    const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');
    x.fillStyle='#fefefe';x.beginPath();x.arc(N/2,N/2,N/2,0,Math.PI*2);x.fill();
    const t=document.createElement('canvas');t.width=t.height=s;const y=t.getContext('2d');
    y.drawImage(img,0,0,s,s);y.globalCompositeOperation='source-in';y.fillStyle='#a26736';y.fillRect(0,0,s,s);
    x.drawImage(t,o,o);
    let u;try{u=c.toDataURL('image/png')}catch(e){return}
    let ln=document.querySelector('link[rel="icon"]');
    if(!ln){ln=document.createElement('link');ln.rel='icon';document.head.appendChild(ln)}
    ln.type='image/png';ln.href=u;
  };
  img.src=`${base}img/logo/logo-color.png`;
})();
