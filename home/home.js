/* 官網首頁：每月活動月曆、新聞稿滑動、成果時間軸、跑馬燈。中英文版共用，依 <html lang> 切換文字 */
const EN=/^en/.test(document.documentElement.lang);
/* 每月活動：月報統計（1–11 月）＋ events.js；英文版的統計項目用 tr.js 翻譯，events.js 只取有 en 欄位的 */
(()=>{
  const clean=s=>s.replace(/^\+/,'').replace(/^(?:[A-Za-z]+|[一-龥]{2,5})(?:\.(?:[A-Za-z]+|[一-龥]{2,5}))+\s*/,'').replace(/^(?:[A-Z]{2,3}|ALL)\s+/,'').replace(/^[A-Z]{2}(?=[「《])/,'').replace(/（[^）]*旁聽）/g,'').replace(/(準備程序)[0-9]+(?:-[^（]*)?/,"$1").replace(/^(?:美惠|稔毅|醒之|憲政|月英|紋全|家茂|楠傑|可欣|瑞珠|湛博|秉亨|愛龍|育憬)\s+/,'').replace(/(\d{1,2})\/(\d{1,2})/g,(_,a,b)=>a.padStart(2,'0')+'.'+b.padStart(2,'0')).replace(/(\d{2}\.\d{2})-(?=\d{2}\.)/g,'$1–').replace(/(\d{2}\.\d{2})-(\d{1,2})(?![\d.])/g,(_,a,b)=>a+'–'+b.padStart(2,'0'));
  const NXSKIP=/名間|焚化爐|漁電|國土功能分區|高鐵|廢清法|褒忠|馬太鞍|西海岸破壞|枋山|大發石礦|社子島|空污法|大林蒲|下海墘|興達|濁水溪|中火開庭|三接.*開庭|四接.*開庭|台泥案件-空污許可|七接|世豐|亞泥|污染管制|ESG活動with環資/;
  const PICK=[
    [2,s=>!/支援$/.test(s),()=>"記者會"],
    [3,s=>/環評|範疇界定|說明會|審查|公聽會|都委會|委員會/.test(s)&&!/書面意見|部落會議|旁聽$/.test(s),()=>"審查"],
    [4,s=>/開庭|宣判|辯論|準備程序|準備庭/.test(s)&&!/會議|討論|律師|族人|閱卷/.test(s),()=>"開庭"],
    [5,()=>true,s=>/擺攤|市集|義賣|園遊會/.test(s)?"擺攤":/走讀/.test(s)?"走讀":/放映|紀錄片|電影/.test(s)?"放映":/講座|演講|講堂|論壇/.test(s)?"講座":"活動"]
  ];
  const KC={擺攤:"#a26736",講座:"#2f5d52",記者會:"#224c6a",開庭:"#a24c27",審查:"#79641d",放映:"#5b4a72",走讀:"#42522b",活動:"#8c7666"};
  const KEN={擺攤:"Booth",講座:"Talk",記者會:"Press conference",開庭:"Court hearing",審查:"Review meeting",放映:"Screening",走讀:"Field trip",活動:"Event"};
  const kind=s=>Object.keys(KC).find(k=>s.includes(k))||"活動";
  const WD=EN?["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]:[..."日一二三四五六"],MO=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],MF=["January","February","March","April","May","June","July","August","September","October","November","December"];
  const L=EN?{prev:"Previous month",next:"Next month",ended:"Ended",sign:"Register",info:"Details",none:"No public events this month yet.",grid:"Public events calendar"}:{prev:"看上個月",next:"看下個月",ended:"已結束",sign:"報名",info:"活動資訊",none:"這個月還沒有公開活動。",grid:"公開活動月曆"};
  const pad=n=>String(n).padStart(2,"0");
  const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
  const today=ymd(new Date());
  const SEV=[];
  if(typeof D!=="undefined")PICK.forEach(([r,ok,kf])=>Object.entries(D[r]||{}).forEach(([mo,arr])=>arr.forEach(s=>{
    const[md,t]=s.replace(/^\+/,"").split("|");if(!t||!ok(t)||NXSKIP.test(t))return;
    const[a,b]=md.split("/").map(Number);const R=s.replace(/^\+/,""),h=EN?((window.TR||{})[R]||clean(t)):clean(t).replace(/^鹿港(場館)?\s+/,"").replace(/^講座：/,"蠻野講座：");
    const isAohua=/^11\/7\|.*澳花議題走讀/.test(R);
    SEV.push({d:`2026-${pad(a)}-${pad(b)}`,e:isAohua?"2026-11-08":undefined,k:kf(t),h:isAohua?(EN?"Aohua issues field walk":"澳花議題走讀"):h,u:isAohua?(EN?"../projects/aohua-walk-en.html":"../projects/aohua-walk.html"):`../2026-${pad(+mo)}.html`,ul:isAohua?(EN?"Feature page":"看專頁"):(EN?"Monthly report (in Chinese)":"看月報")});
  })));
  const OWN=(window.EVENTS||[]).filter(x=>!EN||x.en).map(x=>EN?Object.assign({},x,{h:x.en[0],p:x.en[1]}):x);
  const ALL=SEV.concat(OWN);
  const root=document.getElementById("next");if(!root)return;
  const grid=root.querySelector(".cgrid"),list=root.querySelector(".clist"),wrap=root.querySelector(".cwrap");
  grid.setAttribute("aria-label",L.grid);
  let y=+today.slice(0,4),m=+today.slice(5,7),cache={};
  const G=window.GCAL||{};
  const prevDay=s=>{const d=new Date(s+"T12:00:00");d.setDate(d.getDate()-1);return ymd(d)};
  const inMonth=(x,key)=>(x.e||x.d).slice(0,7)>=key&&x.d.slice(0,7)<=key;
  async function load(yy,mm){
    const key=`${yy}-${pad(mm)}`;if(cache[key])return cache[key];
    let ev=null;
    if(!EN&&G.calendarId&&G.apiKey){
      try{
        const a=`${key}-01T00:00:00+08:00`,nx=mm==12?`${yy+1}-01`:`${yy}-${pad(mm+1)}`,b=`${nx}-01T00:00:00+08:00`;
        const r=await fetch(`https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(G.calendarId)}/events?key=${G.apiKey}&singleEvents=true&orderBy=startTime&timeMin=${encodeURIComponent(a)}&timeMax=${encodeURIComponent(b)}`);
        if(r.ok){const j=await r.json();ev=SEV.filter(x=>inMonth(x,key)).concat((j.items||[]).map(x=>{const s=x.start.date||x.start.dateTime.slice(0,10),e=x.end.date?prevDay(x.end.date):x.end.dateTime.slice(0,10),u=((x.description||"").match(/https?:\/\/[^\s"<]+/)||[])[0];return{d:s,e:e!==s?e:undefined,t:x.start.dateTime?x.start.dateTime.slice(11,16):undefined,k:kind(x.summary||""),h:x.summary||"",p:x.location,u}}))}
      }catch(_){}
    }
    if(!ev)ev=ALL.filter(x=>inMonth(x,key));
    ev.sort((p,q)=>p.d<q.d?-1:p.d>q.d?1:0);
    return cache[key]=ev;
  }
  const edge=()=>wrap.classList.toggle("end",list.scrollTop+list.clientHeight>=list.scrollHeight-2);
  const fit=()=>edge();
  const md=d=>EN?`${MO[d.getMonth()]} ${pad(d.getDate())}`:`${pad(d.getMonth()+1)}.${pad(d.getDate())}`;
  async function draw(){
    const key=`${y}-${pad(m)}`;
    const ev=await load(y,m);
    const first=new Date(y,m-1,1).getDay(),days=new Date(y,m,0).getDate();
    const AL='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',AR='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
    let h=`<div class="chd"><button type="button" class="cprev" title="${L.prev}" aria-label="${L.prev}">${AL}</button><b class="cmon" aria-live="polite">${EN?`${MF[m-1]} ${y}`:`${y} 年 ${m} 月`}</b><button type="button" class="cnext" title="${L.next}" aria-label="${L.next}">${AR}</button></div>`+WD.map(w=>`<span class="wd" role="columnheader">${w}</span>`).join("");
    for(let i=0;i<first;i++)h+=`<span class="dy out"></span>`;
    for(let d=1;d<=days;d++){
      const ds=`${key}-${pad(d)}`,on=ev.filter(x=>x.d<=ds&&(x.e||x.d)>=ds);
      const cls=["dy",on.length?"has":"",ds===today?"td":""].join(" ");
      const lab=EN?`${MO[m-1]} ${d}, ${on.length} event${on.length>1?"s":""}`:`${m} 月 ${d} 日，${on.length} 場活動`;
      h+=on.length?`<button type="button" class="${cls}" data-d="${ds}" aria-label="${lab}"><span>${d}</span><span class="dots">${on.slice(0,3).map(x=>`<i style="--kc:${KC[x.k]||KC.活動}"></i>`).join("")}</span></button>`:`<span class="${cls}">${d}</span>`;
    }
    grid.innerHTML=h;
    list.innerHTML=ev.length?ev.map(x=>{
      const d=new Date(x.d+"T12:00:00"),e=x.e&&new Date(x.e+"T12:00:00");
      const dt=EN?`${md(d)}${e?`–${e.getMonth()!==d.getMonth()?md(e):pad(e.getDate())}`:""}`:`${md(d)}${e?`–${e.getMonth()!==d.getMonth()?md(e):pad(e.getDate())}`:""}`;
      const sub=EN?`${WD[d.getDay()]}${e?`–${WD[e.getDay()]}`:""}${x.t?` ${x.t}`:""}`:`週${WD[d.getDay()]}${e?`至週${WD[e.getDay()]}`:""}${x.t?` ${x.t}`:""}`;
      const past=(x.e||x.d)<today;
      const lk=x.ul?`<a class="lk" href="${x.u}">${x.ul}</a>`:x.u&&!past?`<a class="lk" href="${x.u}" target="_blank" rel="noopener">${/forms\.gle|報名/.test(x.u+x.h)?L.sign:L.info}</a>`:"";
      return`<li data-s="${x.d}" data-e="${x.e||x.d}" style="--kc:${KC[x.k]||KC.活動}"><div class="d">${dt}<small>${sub}</small></div><div><span class="k">${EN?KEN[x.k]||KEN.活動:x.k}</span>${past?`<span class="ended">${L.ended}</span>`:""}<h3>${x.h}</h3>${x.p?`<p>${x.p}</p>`:""}${lk}</div></li>`}).join(""):`<li class="none">${L.none}</li>`;
    list.scrollTop=0;fit();
    if(key===today.slice(0,7)){const up=[...list.querySelectorAll("li[data-e]")].find(li=>li.dataset.e>=today);if(up)list.scrollTop=up.offsetTop}
    edge();
  }
  const go=n=>{m+=n;if(m<1){m=12;y--}if(m>12){m=1;y++}draw()};
  grid.addEventListener("click",e=>{if(e.target.closest(".cprev"))go(-1);else if(e.target.closest(".cnext"))go(1)});
  list.addEventListener("scroll",edge,{passive:true});
  addEventListener("resize",fit);
  grid.addEventListener("click",e=>{
    const b=e.target.closest(".dy.has");if(!b)return;
    grid.querySelectorAll(".on").forEach(x=>x.classList.remove("on"));b.classList.add("on");
    let f=null;list.querySelectorAll("li[data-s]").forEach(li=>{const hit=li.dataset.s<=b.dataset.d&&li.dataset.e>=b.dataset.d;li.classList.toggle("hl",hit);if(hit&&!f)f=li});
    if(f)list.scrollTo({top:f.offsetTop,behavior:"smooth"});
  });
  let sx=0,sy=0;
  grid.addEventListener("touchstart",e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
  grid.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)go(dx<0?1:-1)},{passive:true});
  draw();
})();
/* 頁首詳細介紹收合（手機版預設收合，展開後只留左側向上三角形；電腦版維持展開） */
(()=>{
  const hero=document.querySelector(".hero"),tog=hero&&hero.querySelector(".mis-tog");
  if(!hero||!tog)return;
  const openLbl=EN?"Collapse details":"收合介紹";
  const closeLbl=EN?"Our clients & “Wild at Heart”":"我們的客戶與「蠻野・心足」";
  tog.addEventListener("click",()=>{
    const open=hero.classList.toggle("is-open");
    tog.setAttribute("aria-expanded",String(open));
    tog.setAttribute("aria-label",open?openLbl:closeLbl);
  });
})();
/* 新聞稿與影響力月報：左右切換 */
(()=>{
  const bind=(secId,trackCls,itemCls)=>{
    const s=document.getElementById(secId);if(!s)return;
    const n=s.querySelector(trackCls),pv=s.querySelector(".cal-nav button:first-child"),nx=s.querySelector(".cal-nav button:last-child");
    if(!n||!pv||!nx)return;
    const step=()=>{const c=n.querySelector(itemCls);return c?c.offsetWidth+14:300};
    const st=()=>{pv.disabled=n.scrollLeft<=2;nx.disabled=n.scrollLeft>=n.scrollWidth-n.clientWidth-2};
    pv.onclick=()=>n.scrollBy({left:-step(),behavior:"smooth"});
    nx.onclick=()=>n.scrollBy({left:step(),behavior:"smooth"});
    n.addEventListener("scroll",st,{passive:true});addEventListener("resize",st);st();
  };
  bind("news",".news",".nw");
  bind("reports",".reports",".rp");
})();
/* 成果時間軸：依 wins.js 產生；同類別同年份合併；年距等比例，間距自動放大到不重疊；支援手動拖曳調整顯示高度 */
(()=>{
  const box=document.querySelector(".wtl-in");if(!box||!window.WINS)return;
  const W=window.WINS,C=window.WCOLS,ys=W.map(x=>x.y),y0=Math.min(...ys),y1=Math.max(...ys);
  box.style.setProperty("--y0",y0);box.style.setProperty("--y1",y1);box.style.setProperty("--nc",C.length);
  let h='<div class="wax" aria-hidden="true">';for(let y=y1;y>=y0;y--)h+=`<span style="--y:${y}">${y}</span>`;h+="</div>";
  C.forEach(([c,zh,en],ci)=>{
    const by={};W.filter(x=>x.c===c).forEach(x=>(by[x.y]=by[x.y]||[]).push(x));
    h+=`<div class="wcol th-${c}" style="grid-column:${ci+2}">`;
    Object.keys(by).sort().reverse().forEach(y=>{
      const g=by[y],allP=g.every(x=>!x.w);
      h+=`<div class="wn${allP?" o":""}" style="--y:${y}"><b>${y}</b>${g.map(x=>{const[tg,tx]=EN?x.e:[x.g,x.t];const ext=/^https?:/.test(x.u);return`<a class="${x.w?"":"o"}" href="${x.u}"${ext?' target="_blank" rel="noopener"':""}><i>${tg}</i><span>${tx}</span></a>`}).join("")}</div>`;
    });
    h+="</div>";
  });
  h+=`<div class="whd" aria-hidden="true"><span></span>${C.map(([c,zh,en])=>`<h3 class="th-${c}">${EN?en:zh}</h3>`).join("")}</div>`;
  box.innerHTML=h;

  const wtl=box.closest(".wtl"),wrap=wtl&&wtl.closest(".wtl-wrap");
  const drag=wrap&&wrap.querySelector(".wtl-drag"),tog=wrap&&wrap.querySelector(".wtl-tog");
  const DEF_H=320,MIN_H=200;
  const getMaxH=()=>Math.max(360,box.scrollHeight+12);

  const syncUi=()=>{
    if(!wtl)return;
    const atEnd=wtl.scrollTop+wtl.clientHeight>=wtl.scrollHeight-4;
    wtl.classList.toggle("at-end",atEnd);
    const maxH=getMaxH();
    const cur=Math.round(wtl.offsetHeight||DEF_H);
    const isFull=cur>=maxH-16;
    if(drag){
      drag.setAttribute("aria-valuemax",String(maxH));
      drag.setAttribute("aria-valuenow",String(cur));
    }
    if(tog){
      const label=EN?(isFull?"Default height":"Expand all"):(isFull?"收合預設":"展開全部");
      tog.setAttribute("aria-label",label);
      tog.title=label;
      tog.setAttribute("aria-expanded",String(isFull));
    }
  };

  const setH=px=>{
    if(!wtl)return;
    const clamped=Math.max(MIN_H,Math.min(Math.round(px),getMaxH()));
    wtl.style.height=clamped+"px";
    syncUi();
  };

  const lay=()=>{
    let py=72;
    box.querySelectorAll(".wcol").forEach(col=>{const ns=[...col.querySelectorAll(".wn")];for(let i=1;i<ns.length;i++){const dy=+ns[i-1].style.getPropertyValue("--y")-+ns[i].style.getPropertyValue("--y");py=Math.max(py,(ns[i-1].offsetHeight+16)/dy)}});
    box.style.setProperty("--py",Math.ceil(py)+"px");
    let tail=0;box.querySelectorAll(".wn").forEach(n=>{if(+n.style.getPropertyValue("--y")===y0)tail=Math.max(tail,n.offsetHeight)});
    box.style.setProperty("--tail",tail+24+"px");
    if(wtl&&wtl.style.height){
      const cur=parseInt(wtl.style.height,10);
      if(cur>getMaxH())wtl.style.height=getMaxH()+"px";
    }
    syncUi();
  };

  lay();
  addEventListener("resize",lay);
  document.fonts&&document.fonts.ready.then(lay);
  if(wtl)wtl.addEventListener("scroll",syncUi,{passive:true});

  if(drag&&wtl&&wrap){
    let pid=null,sy=0,sh=0;
    const stop=()=>{
      if(pid===null)return;
      pid=null;
      wrap.classList.remove("is-resizing");
    };
    drag.addEventListener("pointerdown",e=>{
      if(e.button&&e.button!==0)return;
      pid=e.pointerId;sy=e.clientY;sh=wtl.offsetHeight;
      wrap.classList.add("is-resizing");
      try{drag.setPointerCapture(pid);}catch(_){}
      e.preventDefault();
    });
    drag.addEventListener("pointermove",e=>{
      if(e.pointerId!==pid)return;
      setH(sh+(e.clientY-sy));
    });
    drag.addEventListener("pointerup",e=>{if(e.pointerId===pid)stop();});
    drag.addEventListener("pointercancel",e=>{if(e.pointerId===pid)stop();});
    drag.addEventListener("dblclick",()=>{
      const isFull=wtl.offsetHeight>=getMaxH()-16;
      setH(isFull?DEF_H:getMaxH());
    });
    drag.addEventListener("keydown",e=>{
      const cur=wtl.offsetHeight||DEF_H;
      if(e.key==="ArrowDown"){e.preventDefault();setH(cur+60);}
      else if(e.key==="ArrowUp"){e.preventDefault();setH(cur-60);}
      else if(e.key==="Home"){e.preventDefault();setH(DEF_H);}
      else if(e.key==="End"){e.preventDefault();setH(getMaxH());}
    });
  }

  if(tog&&wtl){
    tog.addEventListener("click",()=>{
      const isFull=wtl.offsetHeight>=getMaxH()-16;
      setH(isFull?DEF_H:getMaxH());
    });
  }
})();
/* 跑馬燈：複製一份接在後面，循環不中斷 */
(()=>{const t=document.querySelector(".tk-track");if(t){const c=t.cloneNode(true);c.setAttribute("aria-hidden","true");c.querySelectorAll("a").forEach(a=>a.tabIndex=-1);t.parentNode.appendChild(c)}})();
/* 手機點按時也顯示按壓色 */
document.addEventListener("touchstart",()=>{},{passive:true});

/* 議題與行動：每類最多顯示四筆，其餘捲動 */
(()=>{const us=[...document.querySelectorAll('.cat ul')];if(!us.length)return;
 const f=()=>us.forEach(u=>{const l=u.children;u.style.maxHeight='';u.classList.remove('scr');
  if(l.length>4){u.style.maxHeight=(l[3].offsetTop+l[3].offsetHeight)+'px';u.classList.add('scr')}});
 f();addEventListener('resize',f);document.fonts&&document.fonts.ready.then(f)})();

/* 案件名稱過長：單行、可左右滑動，右緣淡出 */
(()=>{const ns=[...document.querySelectorAll('.cat .nm')];
 const f=n=>{const s=n.firstElementChild;n.classList.toggle('of',s.scrollWidth-s.clientWidth-s.scrollLeft>2)};
 const all=()=>ns.forEach(f);
 ns.forEach(n=>n.firstElementChild.addEventListener('scroll',()=>f(n),{passive:true}));
 all();addEventListener('resize',all);document.fonts&&document.fonts.ready.then(all)})();

/* 成果數字：依統計資料自動計算，與 work.html 一致 */
(()=>{const W=window.WORK;if(!W)return;
 W.all.forEach(x=>{const b=document.querySelector(`.nums [data-k="${x.id}"] b`);if(b)b.textContent=x.it.length});
 const k=document.querySelector('#impact .kicker');const EN=/^en/.test(document.documentElement.lang);
 const ME=['','January','February','March','April','May','June','July','August','September','October','November','December'];
 if(k)k.textContent=EN?`January–${ME[W.last]} 2026`:`2026 年 1 月至 ${W.last} 月`})();

/* 焦點行動輪播：自動換下一則；滑鼠移入、手指觸碰或鍵盤操作時暫停 */
(()=>{const c=document.querySelector('.spot-car');if(!c)return;
 const t=c.querySelector('.sc-track'),S=[...t.children],nav=c.querySelector('.sc-nav'),d=c.querySelector('.sc-dots'),pv=c.querySelector('.sc-p'),nx=c.querySelector('.sc-n');
 if(S.length<2){nav.hidden=true;return}
 pv.setAttribute('aria-label',EN?'Previous':'上一則');nx.setAttribute('aria-label',EN?'Next':'下一則');
 S.forEach((s,i)=>{s.setAttribute('role','group');s.setAttribute('aria-roledescription',EN?'slide':'焦點');s.setAttribute('aria-label',`${i+1} / ${S.length}`)});
 d.innerHTML=S.map((s,i)=>`<button type="button" aria-label="${EN?`Slide ${i+1}`:`第 ${i+1} 則`}"></button>`).join('');
 const B=[...d.children];let cur=0,tm=0,hold=false;
 const step=()=>S[1].offsetLeft-S[0].offsetLeft;
 const mark=()=>B.forEach((b,i)=>b.setAttribute('aria-current',String(i===cur)));
 const go=i=>{cur=(i+S.length)%S.length;t.scrollTo({left:cur*step(),behavior:'smooth'});mark()};
 const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const play=()=>{clearInterval(tm);if(!RM&&!hold)tm=setInterval(()=>{if(!document.hidden)go(cur+1)},7000)};
 const stop=()=>{hold=true;clearInterval(tm)},resume=()=>{hold=false;play()};
 pv.onclick=()=>{go(cur-1);play()};nx.onclick=()=>{go(cur+1);play()};
 B.forEach((b,i)=>b.onclick=()=>{go(i);play()});
 let sc=0;t.addEventListener('scroll',()=>{cancelAnimationFrame(sc);sc=requestAnimationFrame(()=>{const k=Math.round(t.scrollLeft/step());if(k!==cur){cur=k;mark()}})},{passive:true});
 c.addEventListener('mouseenter',stop);c.addEventListener('mouseleave',resume);
 c.addEventListener('focusin',stop);c.addEventListener('focusout',resume);
 t.addEventListener('touchstart',stop,{passive:true});t.addEventListener('touchend',()=>setTimeout(resume,4000),{passive:true});
 addEventListener('resize',()=>t.scrollTo({left:cur*step()}));
 mark();play();
})();
