/* 二月焦點：彰化海岸濕地有多大、泥灘地還剩多少 */
M.focus.widget=function(el){
  el.innerHTML=`<h4>彰化海岸濕地，用三種方式看</h4>
  <div class="wg-tabs"><button data-k="size" class="on">有多大？</button><button data-k="mud">泥灘地還剩多少？</button><button data-k="cart">海牛車採蚵</button></div>
  <div id="wv"></div><div class="wg-note" id="wn"></div>`;
  const v=el.querySelector('#wv'),note=el.querySelector('#wn');
  const V={
   size:()=>{const n=463;v.innerHTML=`<div class="big-n" id="cnt">0<small>座大安森林公園</small></div><div class="dots" style="margin-top:10px">${'<i></i>'.repeat(n)}</div>`;
     const d=[...v.querySelectorAll('.dots i')],c=v.querySelector('#cnt');
     d.forEach((x,i)=>setTimeout(()=>{x.classList.add('on');c.firstChild.nodeValue=i+1},i*4));
     note.innerHTML='從彰濱工業區延伸到濁水溪口，約 <b>1.2 萬公頃</b>的潮間帶，大約是 463 座大安森林公園（以每座約 25.9 公頃換算）。'},
   mud:()=>{v.innerHTML=`<svg viewBox="0 0 400 150"><text x="0" y="18" font-size="13" fill="#8c7666">1950 年代</text><rect x="0" y="26" width="400" height="34" rx="6" fill="var(--thp)"/>
     <text x="0" y="92" font-size="13" fill="#8c7666">2010 年</text><rect x="0" y="100" width="400" height="34" rx="6" fill="#efe4d7"/><rect id="mb" x="0" y="100" width="400" height="34" rx="6" fill="var(--thp)" style="transition:width 1.2s"/>
     <text id="mt" x="12" y="122" font-size="14" font-weight="700" fill="#fefefe">100%</text></svg>`;
     setTimeout(()=>{v.querySelector('#mb').setAttribute('width',168);v.querySelector('#mt').textContent='42%'},60);
     note.innerHTML='1950 年代到 2010 年，台灣的泥灘地減少了 <b>58%</b>。彰化海岸是僅存最大、最完整的一片。'},
   cart:()=>{v.innerHTML=`<svg viewBox="0 0 400 150"><rect width="400" height="150" fill="color-mix(in srgb,var(--thp) 25%,#fefefe)"/><rect y="104" width="400" height="46" fill="#cdb79a"/>
     <g id="cart" style="transition:transform 3s ease-in-out"><ellipse cx="70" cy="92" rx="34" ry="16" fill="#8c7666"/><circle cx="102" cy="74" r="10" fill="#8c7666"/><rect x="36" y="100" width="6" height="14" fill="#8c7666"/><rect x="92" y="100" width="6" height="14" fill="#8c7666"/>
     <rect x="0" y="80" width="40" height="22" rx="4" fill="#a26736"/><circle cx="12" cy="110" r="10" fill="none" stroke="#572e10" stroke-width="3"/><circle cx="32" cy="110" r="10" fill="none" stroke="#572e10" stroke-width="3"/></g>
     <g fill="#572e10" opacity=".55">${[150,190,230,270,310,350].map(x=>`<rect x="${x}" y="98" width="3" height="18"/>`).join('')}</g></svg>`;
     const c=v.querySelector('#cart');setTimeout(()=>c.style.transform='translateX(250px)',60);
     note.innerHTML='全世界獨有的<b>海牛車採蚵</b>。芳苑的海牛學校接待過來自 49 個國家的旅客。'}
  };
  const show=k=>{V[k]();el.querySelectorAll('.wg-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.k===k))};
  el.querySelectorAll('.wg-tabs button').forEach(b=>b.onclick=()=>show(b.dataset.k));
  show('size');
};
