/* 四月焦點：四接工程與保護區重疊（示意圖） */
M.focus.widget=function(el){
  el.innerHTML=`<h4>四接蓋在哪裡？</h4>
  <div class="wg-tabs"><button data-k="a">水產動植物保育區</button><button data-k="b">一級海岸保護區</button><button data-k="c">四接海事工程</button></div>
  <svg viewBox="0 0 400 240">
    <rect width="400" height="240" fill="color-mix(in srgb,var(--thp) 22%,#fefefe)"/>
    <path d="M0 0 H400 V70 C330 90 300 60 250 80 C200 100 170 70 120 95 C80 115 40 95 0 110Z" fill="#e8dccd"/>
    <text x="16" y="34" font-size="13" fill="#8c7666">基隆・協和電廠（陸地）</text>
    <g id="la" style="opacity:0;transition:opacity .5s"><path d="M60 120 C140 100 260 90 380 95 V230 H40Z" fill="var(--thp)" opacity=".45"/><text x="230" y="215" font-size="12" fill="var(--th)">水產動植物保育區</text></g>
    <g id="lb" style="opacity:0;transition:opacity .5s"><path d="M0 110 C40 95 80 115 120 95 C170 70 200 100 250 80 C300 60 330 90 400 70 V120 C330 140 300 110 250 130 C200 150 170 120 120 145 C80 165 40 145 0 160Z" fill="var(--th)" opacity=".28"/><text x="290" y="112" font-size="12" fill="var(--th)">一級海岸保護區</text></g>
    <g id="lc" style="opacity:0;transition:opacity .5s"><rect x="140" y="88" width="110" height="78" rx="8" fill="none" stroke="#a24c27" stroke-width="3" stroke-dasharray="6 4"/><text x="148" y="184" font-size="12" font-weight="700" fill="#a24c27">四接：防波堤、圍堤造地、卸收碼頭</text></g>
  </svg>
  <div class="wg-note" id="wn">四接工程與兩種保護區的位置關係。</div>
  <div class="wg-cap">示意圖，非實際範圍。依據 04.24 聲明稿：工程位於基隆水產動植物保育區與一級海岸保護區。</div>`;
  const on={a:0,b:0,c:0},note=el.querySelector('#wn');
  el.querySelectorAll('.wg-tabs button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;on[k]^=1;b.classList.toggle('on',!!on[k]);el.querySelector('#l'+k).style.opacity=on[k];
    note.innerHTML=on.a&&on.b&&on.c?'三層全打開：四接的海事工程<b>同時壓在兩種保護區上</b>，一旦動工，損害難以回復。':'四接工程與兩種保護區的位置關係。'});
};
