/* 一月焦點：殼狀珊瑚藻覆蓋率 */
M.focus.widget=function(el){
  el.innerHTML=`<h4>如果大潭藻礁是 100 格</h4>
  <div class="wg-tabs"><button data-k="80" class="on">過去：約八成</button><button data-k="9">記者會上提出：不到一成</button></div>
  <div class="waffle">${'<i></i>'.repeat(100)}</div>
  <div class="wg-note" id="wn"></div>
  <div class="wg-cap">每一格代表 1% 的覆蓋率；數字來自桃園市議員吳進昌在 01.15 記者會上的發言，「不到一成」以 9 格示意。</div>`;
  const cells=[...el.querySelectorAll('.waffle i')],note=el.querySelector('#wn');
  const show=k=>{
    cells.forEach((c,i)=>setTimeout(()=>c.classList.toggle('on',i<k),i*12));
    el.querySelectorAll('.wg-tabs button').forEach(b=>b.classList.toggle('on',+b.dataset.k===k));
    note.innerHTML=k>50?'<b>八成</b>的礁體曾被活的殼狀珊瑚藻覆蓋，藻礁靠它們一層層長大。':'剩下<b>不到一成</b>。三接工程改變海流，漂砂沉降、淤泥埋覆，藻礁不是老了，是被悶死。';
  };
  el.querySelectorAll('.wg-tabs button').forEach(b=>b.onclick=()=>show(+b.dataset.k));
  show(80);
};
