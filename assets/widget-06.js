/* 六月焦點：新舊風機高度比較與起火 */
M.focus.widget=function(el){
  const tb=(x,h,id)=>{const top=220-h;return `<g id="${id}"><rect x="${x-3}" y="${top}" width="6" height="${h}" fill="#8c7666"/>
    <g class="spin" style="transform-box:view-box;transform-origin:${x}px ${top}px">${[0,120,240].map(a=>{const L=h*.32;return `<path d="M${x-2.6} ${top} Q${x-3.2} ${top-L*.45} ${x-.7} ${top-L} L${x+.7} ${top-L} Q${x+2.4} ${top-L*.4} ${x+2.6} ${top}Z" fill="#6e6259" transform="rotate(${a} ${x} ${top})"/>`}).join('')}</g>
    <circle cx="${x}" cy="${top}" r="5" fill="#572e10"/><g class="fire" style="opacity:0;transition:opacity .4s"><path d="M${x-10} ${top+2} q10 -26 10 -34 q8 14 10 34 q-10 8 -20 0z" fill="#e0644a"/><path d="M${x-5} ${top+2} q5 -14 5 -18 q4 8 5 18 q-5 4 -10 0z" fill="#f6c453"/></g>
    <text x="${x}" y="236" font-size="12" text-anchor="middle" fill="#8c7666">${h===56?'舊風機 約 70 公尺':'新風機 約 200 公尺'}</text></g>`};
  el.innerHTML=`<h4>石門的新風機有多高？</h4>
  <div class="wg-tabs"><button data-k="old" class="on">舊風機</button><button data-k="new">新風機</button><button data-k="fire">如果起火？</button></div>
  <svg viewBox="0 0 400 240"><rect width="400" height="240" fill="color-mix(in srgb,var(--thp) 18%,#fefefe)"/><rect y="220" width="400" height="20" fill="#e8dccd"/>
   <g opacity=".7"><rect x="300" y="196" width="26" height="24" fill="#cdb79a"/><path d="M296 196 l17 -12 l17 12z" fill="#a26736"/><text x="313" y="236" font-size="11" text-anchor="middle" fill="#8c7666">民宅</text></g>
   ${tb(110,56,'t1')}${tb(210,160,'t2')}</svg>
  <div class="wg-note" id="wn"></div><div class="wg-cap">高度依比例示意；風機與民宅距離非實際比例。</div>`;
  const note=el.querySelector('#wn'),t2=el.querySelector('#t2'),F=[...el.querySelectorAll('.fire')];
  const show=k=>{t2.style.opacity=k==='old'?.15:1;F.forEach(f=>f.style.opacity=k==='fire'?1:0);
    el.querySelectorAll('.wg-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
    note.innerHTML={old:'2003 年，台電在石門尖鹿里設置本島第一座陸域風機，當年不需環評，也不需地方同意。',
      new:'更新計畫的新風機高度約 <b>200 公尺</b>，將近舊風機的三倍。尖鹿里不到 1,500 人，將被 5 座近 200 公尺的風機包圍。',
      fire:'05.31 雲林麥寮風機起火，<b>高空燃燒超過 3 小時</b>才自然熄滅。消防隊沒有能力滅火，只能等它自己燒完。'}[k]};
  el.querySelectorAll('.wg-tabs button').forEach(b=>b.onclick=()=>show(b.dataset.k));
  show('old');
};
