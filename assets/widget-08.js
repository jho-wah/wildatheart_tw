/* 八月焦點：95.4 公頃有多大＋判決怎麼說 */
M.focus.widget=function(el){
  el.innerHTML=`<h4>95.4 公頃，被法院撤銷了</h4>
  <div class="wg-tabs"><button data-k="park" class="on">換成大安森林公園</button><button data-k="field">換成足球場</button><button data-k="court">判決怎麼說</button></div>
  <div id="wv"></div><div class="wg-note" id="wn"></div>`;
  const v=el.querySelector('#wv'),note=el.querySelector('#wn');
  const V={
   park:()=>{const n=95.4/25.9;v.innerHTML=`<div class="big-n">${n.toFixed(1)}<small>座大安森林公園</small></div><div style="display:flex;gap:8px;margin-top:12px">${[0,1,2,3].map(i=>`<div style="flex:1;height:70px;border-radius:10px;background:#efe4d7;overflow:hidden"><div class="pk" data-w="${Math.max(0,Math.min(1,n-i))*100}" style="height:100%;width:0;background:var(--thp);transition:width .6s ${i*.3}s"></div></div>`).join('')}</div>`;
     setTimeout(()=>v.querySelectorAll('.pk').forEach(p=>p.style.width=p.dataset.w+'%'),50);note.textContent='以大安森林公園約 25.9 公頃換算。'},
   field:()=>{const n=Math.round(95.4/0.714);v.innerHTML=`<div class="big-n" id="c">0<small>座標準足球場</small></div><div class="dots" style="margin-top:10px;gap:3px">${'<i style="width:14px;height:10px"></i>'.repeat(n)}</div>`;
     const D=[...v.querySelectorAll('.dots i')],c=v.querySelector('#c');D.forEach((x,i)=>setTimeout(()=>{x.classList.add('on');c.firstChild.nodeValue=i+1},i*12));note.textContent='以標準足球場 105 × 68 公尺（約 0.714 公頃）換算。'},
   court:()=>{v.innerHTML=`<ul class="chk"><li data-s="yes"><i>?</i>最小需用原則</li><li data-s="no"><i>?</i>其他審查要件</li></ul>`;
     [...v.querySelectorAll('li')].forEach((li,i)=>setTimeout(()=>{li.classList.add(li.dataset.s);li.querySelector('i').textContent=li.dataset.s==='yes'?'✓':'✕'},400+i*600));
     note.innerHTML='最高行政法院 114 年度上字第 331 號判決：內政部海審會除了「最小需用原則」，<b>其他要件都沒有審查</b>，屬於違法。'}
  };
  const show=k=>{V[k]();el.querySelectorAll('.wg-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.k===k))};
  el.querySelectorAll('.wg-tabs button').forEach(b=>b.onclick=()=>show(b.dataset.k));
  show('park');
};
