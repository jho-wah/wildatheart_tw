/* 五月焦點：全台 22 縣市代表齊聚 */
M.focus.widget=function(el){
  const C=["基隆市","臺北市","新北市","桃園市","新竹市","新竹縣","苗栗縣","臺中市","彰化縣","南投縣","雲林縣","嘉義市","嘉義縣","臺南市","高雄市","屏東縣","宜蘭縣","花蓮縣","臺東縣","澎湖縣","金門縣","連江縣"];
  const VOICE={"屏東縣":"恆春","澎湖縣":"澎湖","臺東縣":"蘭嶼","花蓮縣":"花蓮"};
  el.innerHTML=`<h4>點亮 22 縣市</h4>
  <button class="wg-btn" id="go">▶ 點亮全台</button>
  <div class="cty" style="margin-top:12px">${C.map(c=>`<button data-c="${c}">${c.replace(/[縣市]$/,'')}</button>`).join('')}</div>
  <div class="wg-note" id="wn">外框加深的縣市，有在地代表分享核廢的處境。</div>`;
  const B=[...el.querySelectorAll('.cty button')],note=el.querySelector('#wn');
  const lit=()=>B.filter(b=>b.classList.contains('on')).length;
  const say=b=>{const c=b.dataset.c;note.innerHTML=VOICE[c]?(VOICE[c]==='蘭嶼'?'<b>蘭嶼</b>：「新的核廢料要放在哪裡？」蘭嶼核廢料場自威權時期設置至今，從未真正解決。':`<b>${VOICE[c]}</b>：核廢總被丟到離島和原住民地區，這是環境不正義。`):`已點亮 <b>${lit()}</b> / 22 縣市。`};
  B.forEach(b=>{if(VOICE[b.dataset.c])b.classList.add('voice');b.onclick=()=>{b.classList.add('on');say(b)}});
  el.querySelector('#go').onclick=()=>B.forEach((b,i)=>setTimeout(()=>{b.classList.add('on');if(i===B.length-1)note.innerHTML='<b>22 / 22</b>：全台縣市代表一起說「拒絕重啟、面對核廢」。'},i*90));
};
