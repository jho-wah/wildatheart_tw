/* 三月焦點：台電的「先拆後建」vs 我們的「先除役、後整治」，以及法定程序時間軸 */
M.focus.widget=function(el){
  const SEQ={
   tp:{t:"台電的做法：先拆後建",s:[["1","以「應變必要措施計畫」申請先拆 1、2 號機"],["2","電廠變成部分拆除、部分商轉"],["3","邊營運邊拆，勞工與社區暴露在公安風險中"],["4","一路推進協和四接"]]},
   we:{t:"我們的主張：先除役、後整治",s:[["1","除役協和 3、4 號燃油機組，停止繼續污染"],["2","完整調查全廠土壤污染，公開資訊、納入公民監督"],["3","依法完成整治"],["4","放棄四接，轉向節能、能源管理、儲能、再生能源"]]}
  };
  el.innerHTML=`<h4>同一座電廠，兩種順序</h4>
  <div class="wg-tabs"><button data-k="tp" class="on">台電的做法</button><button data-k="we">我們的主張</button><button data-k="yr">依法要等到哪一年？</button></div>
  <div id="wv"></div><div class="wg-note" id="wn"></div>`;
  const v=el.querySelector('#wv'),note=el.querySelector('#wn');
  const seq=k=>{const S=SEQ[k];v.innerHTML=`<ol class="seq">${S.s.map(([n,x])=>`<li><b>${n}</b>${x}</li>`).join('')}</ol>`;
    [...v.querySelectorAll('li')].forEach((li,i)=>setTimeout(()=>li.classList.add('on'),200+i*350));note.textContent=S.t};
  const yr=()=>{v.innerHTML=`<div class="big-n" id="y">2026</div><input type="range" id="r" min="2026" max="2032" value="2026" aria-label="年份"><ol class="seq" style="margin-top:10px">
     <li data-a="2026"><b>現在</b>已被公告為土壤污染整治場址</li><li data-a="2027"><b>至少三年</b>土污調查、整治計畫與審查</li><li data-a="2030"><b>兩年多</b>整治工程</li><li data-a="2032"><b>2032 年後</b>四接陸域開發最快才能動工</li></ol>`;
    const r=v.querySelector('#r'),y=v.querySelector('#y'),L=[...v.querySelectorAll('li')];
    const up=()=>{y.textContent=r.value;L.forEach(li=>li.classList.toggle('on',+r.value>=+li.dataset.a))};r.oninput=up;up();
    note.innerHTML='依法定程序走完，四接陸域開發<b>最快 2032 年以後</b>才能動工。年份分段為示意。'};
  const show=k=>{k==='yr'?yr():seq(k);el.querySelectorAll('.wg-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.k===k))};
  el.querySelectorAll('.wg-tabs button').forEach(b=>b.onclick=()=>show(b.dataset.k));
  show('tp');
};
