/* 我們做了這些事：讀 assets/stats.js 的 D，依四類行動產生說明、每月長條與清單 */
(function(){
 if(typeof D==="undefined")return;
 const EN=/^en/.test(document.documentElement.lang);
 const clean=s=>s.replace(/^\+/,'').replace(/^(?:[A-Za-z]+|[一-龥]{2,5})(?:\.(?:[A-Za-z]+|[一-龥]{2,5}))+\s*/,'').replace(/^(?:[A-Z]{2,3}|ALL)\s+/,'').replace(/^[A-Z]{2}(?=[「《])/,'').replace(/（[^）]*旁聽）/g,'').replace(/(準備程序)[0-9]+(?:-[^（]*)?/,"$1").replace(/^(?:美惠|稔毅|醒之|憲政|月英|紋全|家茂|楠傑|可欣|瑞珠|湛博|秉亨|愛龍|育憬)\s+/,'').replace(/(\d{1,2})\/(\d{1,2})/g,(_,a,b)=>a.padStart(2,'0')+'.'+b.padStart(2,'0')).replace(/(\d{2}\.\d{2})-(?=\d{2}\.)/g,'$1–').replace(/(\d{2}\.\d{2})-(\d{1,2})(?![\d.])/g,(_,a,b)=>a+'–'+b.padStart(2,'0'));
 const PRIV=/學生訪談|師生訪談|委託訪談|討論|顧問團會議|律師團會議|準備會議|訴訟會議|聲明會議|線上會議|拜訪|拜會|ESG活動with環資|閱卷|遞狀|申請法扶/;
 const list=k=>{const o=[];for(let m=1;m<=12;m++)(D[k][m]||[]).filter(s=>!PRIV.test(s)).forEach(s=>{const r=s.replace(/^\+/,''),[md,t]=r.split('|');o.push({m,md,t:EN&&window.TR&&TR[r]||clean(t)})});return o};
 const KINDS=[
  {id:'press',k:2,zh:['場記者會','記者會','把現場的證據和受影響的人帶到媒體前，讓還沒被看見的問題，變成社會必須回應的議題。'],
   en:['press conferences','Press conferences','We bring evidence from the field, and the people affected, in front of the media so that overlooked problems become issues the public must answer.']},
  {id:'legal',k:4,zh:['次法律行動','法律行動','由專職律師陪同居民與部落提起行政訴訟、聲請停止執行、出庭辯論。無論勝敗訴，訴訟都讓開發單位必須依法說明。'],
   en:['legal actions','Legal actions','Our staff lawyers stand with residents and Indigenous communities in administrative lawsuits, suspension requests and hearings. Win or lose, litigation makes developers answer to the law.']},
  {id:'review',k:3,zh:['場環評與都計審查','環評與都計審查','出席環評、都市計畫、土地徵收等審查與說明會，提出書面意見與現場發言，在開發決定之前把問題講清楚。'],
   en:['EIA & planning reviews','EIA & planning reviews','We attend environmental impact assessment, urban planning and land expropriation reviews, submitting written and spoken comments before decisions are made.']},
  {id:'events',k:5,zh:['場講座、活動、擺攤','講座、活動、擺攤','從蠻野講堂、走讀到市集擺攤，把議題帶到更多人身邊，邀請大家一起關心。'],
   en:['talks, events & booths','Talks, events & booths','From our lecture series and field walks to market booths, we bring these issues to more people and invite them to get involved.']}
 ];
 const MZ=['','1 月','2 月','3 月','4 月','5 月','6 月','7 月','8 月','9 月','10 月','11 月','12 月'];
 const ME=['','January','February','March','April','May','June','July','August','September','October','November','December'];
 const all=KINDS.map(x=>({...x,it:list(x.k)}));
 const last=Math.max(...all.flatMap(x=>x.it.map(i=>i.m)));
 window.WORK={all,last};
 const root=document.getElementById('kinds');if(!root)return;
 const rng=EN?`January–${ME[last]} 2026`:`2026 年 1 月至 ${last} 月`;
 document.querySelectorAll('[data-rng]').forEach(e=>e.textContent=rng);
 root.innerHTML=all.map(x=>{const L=EN?x.en:x.zh,by={};x.it.forEach(i=>(by[i.m]=by[i.m]||[]).push(i));
  const mx=Math.max(1,...Object.values(by).map(a=>a.length));
  const bars=Array.from({length:last},(_,i)=>{const n=(by[i+1]||[]).length;return `<a href="#${x.id}-${i+1}" style="--h:${n/mx}" title="${EN?ME[i+1]:MZ[i+1]}：${n}"><i></i><small>${i+1}</small></a>`}).join('');
  const months=Object.keys(by).map(Number).sort((a,b)=>b-a).map(m=>`<div class="wm" id="${x.id}-${m}"><h4><b>${by[m].length}</b><span>${EN?ME[m]:MZ[m]}</span><a href="../2026-${String(m).padStart(2,'0')}.html">${EN?'Monthly report (in Chinese)':'看當月月報'}</a></h4><ul>${by[m].map(i=>`<li><time>${(([a,b])=>EN?ME[+a].slice(0,3)+' '+b.padStart(2,'0'):a.padStart(2,'0')+'.'+b.padStart(2,'0'))(i.md.split('/'))}</time><span class="tx"><span>${i.t}</span></span></li>`).join('')}</ul></div>`).join('');
  return `<section id="${x.id}"><div class="wk-h"><div><div class="kicker">${L[1]}</div><h2><b>${x.it.length}</b> ${L[0]}</h2><p>${L[2]}</p></div><div class="wbar" aria-hidden="true">${bars}</div></div><div class="wms">${months}</div></section>`}).join('');
})();
/* 英文項目過長：單行、右緣淡出、可左右滑動 */
(()=>{if(!/^en/.test(document.documentElement.lang))return;const ns=[...document.querySelectorAll('.wm .tx')];
 const f=n=>{const s=n.firstElementChild;n.classList.toggle('of',s.scrollWidth-s.clientWidth-s.scrollLeft>2)};
 const all=()=>ns.forEach(f);ns.forEach(n=>n.firstElementChild.addEventListener('scroll',()=>f(n),{passive:true}));
 all();addEventListener('resize',all);document.fonts&&document.fonts.ready.then(all)})();
