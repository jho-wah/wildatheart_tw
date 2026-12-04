/* 九月焦點：同一塊海，兩種說法 */
M.focus.widget=function(el){
  el.innerHTML=`<h4>同一塊海，港務公司怎麼說？</h4>
  <div class="wg-tabs"><button data-k="a" class="on">寫環境報告書時</button><button data-k="b">面對環評爭議時</button><button data-k="c">環境部怎麼判斷</button></div>
  <div class="bubble" id="b1"><small>台中港務公司《2025 年環境報告書》</small>南填方區是「<b>外海填方區</b>」</div>
  <div class="bubble" id="b2"><small>面對環評爭議時</small>南填方區「<b>位於既有防波堤內</b>」，所以免環評</div>
  <div class="bubble" id="b3"><small>環境部</small>照單全收交通部的說法</div>
  <div class="wg-note" id="wn"></div>`;
  const note=el.querySelector('#wn'),B={a:el.querySelector('#b1'),b:el.querySelector('#b2'),c:el.querySelector('#b3')};
  const T={a:'自己的報告書寫得很清楚：這是<b>外海</b>。',b:'一遇到環評，就改口成<b>防波堤內</b>。前後說法矛盾。',c:'所以，環團在 09.16 正式對環境部提起<b>公民訴訟</b>，並聲請南填方區停工。'};
  const show=k=>{Object.entries(B).forEach(([x,b])=>{b.classList.toggle('on',x===k);b.style.opacity=x<=k?1:.35});
    el.querySelectorAll('.wg-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));note.innerHTML=T[k]};
  el.querySelectorAll('.wg-tabs button').forEach(b=>b.onclick=()=>show(b.dataset.k));
  show('a');
};
