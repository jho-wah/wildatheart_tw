/* 七月焦點：一條 6.7 公里的虛線（依交通部 2026/6 函覆環境部研析說明圖描繪；座標取自原圖） */
M.focus.widget=function(el){
  const K=2464/3508,Y=y=>+(y*K).toFixed(1),pt=a=>a.map(([x,y])=>`${x},${Y(y)}`).join(' ');
  const G={"coast":[[30,358],[253,358],[252,423],[253,466],[298,471],[393,469],[417,471],[422,446],[540,448],[538,505],[689,518],[689,550],[591,552],[588,561],[460,566],[459,550],[444,543],[398,546],[400,480],[301,480],[299,487],[142,487],[140,539],[304,539],[307,602],[274,650],[274,670],[293,668],[293,657],[307,657],[334,618],[659,616],[664,654],[645,691],[567,691],[545,686],[533,706],[557,727],[608,727],[611,720],[666,720],[709,650],[726,648],[771,752],[803,749],[745,616],[739,589],[742,564],[739,541],[761,539],[766,582],[774,607],[799,616],[799,602],[785,600],[785,580],[798,586],[798,573],[783,566],[780,555],[782,534],[761,512],[761,475],[868,564],[939,568],[968,573],[951,763],[924,783],[963,770],[970,786],[33,786],[32,360]],"nbw":[[752,254],[745,385],[761,446],[788,430],[761,448],[761,475]],"sbw":[[715,421],[691,460],[688,516]],"dash":[[752,251],[253,358]],"fill":[[255,419],[363,419],[363,466],[255,466]],"old1":[[419,417],[419,471]],"old2":[[255,358],[255,419]],"ind2":[[248,365],[250,426],[135,428],[110,432],[43,430],[38,403],[40,360],[245,362]],"petro":[[422,473],[441,500],[537,505],[540,451],[420,448],[420,473]],"basinL":[[715,423],[705,464],[705,494],[710,512],[709,557],[675,568],[452,573],[395,571],[389,564],[385,528],[365,496],[339,489],[322,498],[304,528],[311,577],[334,600],[361,595],[377,611],[662,609],[674,632],[693,648],[721,641],[739,623]],"basinR":[[744,417],[744,448],[748,471],[744,512],[737,530],[736,559],[729,577],[737,611],[734,627]]};
  /* 原圖邊緣只是裁切，陸地實際向左、右、下延伸：把貼邊的點推出畫面外 */
  G.coast=G.coast.map(([x,y])=>[x<=45?-200:x>=920?1200:x,y>=740?1400:y]);
  const basin=G.basinL.concat(G.basinR.slice().reverse());
  const sea='color-mix(in srgb,var(--thp) 30%,#fefefe)';
  const dol=(x,y)=>`<g transform="translate(${x} ${Y(y)}) scale(1.2)"><path d="M0 0 q14 -10 30 -2 q-4 4 -2 8 q-14 6 -28 -6z" fill="#e8a7a0"/><path d="M14 -6 l4 -7 l3 7z" fill="#e8a7a0"/></g>`;
  const T=(x,y,s,o='')=>`<text x="${x}" y="${Y(y)}" ${o}>${s}</text>`;
  const ang=(Math.atan2(Y(358)-Y(251),253-752)*180/Math.PI+180).toFixed(1);
  el.innerHTML=`<h4>畫一條線，開放海域就變成「防波堤內」？</h4>
  <div class="wg-tabs"><button data-k="real" class="on">實際的海</button><button data-k="line">交通部的畫法</button></div>
  <div id="wmap"><svg viewBox="20 ${Y(70)} 970 ${Y(620)}" style="width:100%;display:block;border-radius:8px;background:${sea}">
   <rect x="0" y="0" width="1000" height="${Y(1000)}" fill="${sea}"/>
   <polygon points="${pt(G.coast)}" fill="#e8dccd" stroke="#cdb79a" stroke-width="1.5"/>
   <polygon points="${pt(basin)}" fill="${sea}"/>
   <polygon points="${pt(G.ind2)}" fill="#cdb79a"/><polygon points="${pt(G.petro)}" fill="#cdb79a"/>
   <polygon points="${pt(G.fill)}" fill="#a24c27" fill-opacity=".22" stroke="#a24c27" stroke-width="2.5" stroke-dasharray="7 4"/>
   <polyline points="${pt(G.nbw)}" fill="none" stroke="#8c7666" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
   <polyline points="${pt(G.sbw)}" fill="none" stroke="#8c7666" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
   <polyline points="${pt(G.old1)}" stroke="#572e10" stroke-width="5"/><polyline points="${pt(G.old2)}" stroke="#572e10" stroke-width="5"/>
   <g font-size="18" fill="#572e10" text-anchor="middle">${T(145,400,'工業專區 II')}${T(480,481,'石化工業專區')}</g>
   <g font-size="16" fill="#8c7666">${T(770,330,'北防波堤')}${T(684,445,'南防波堤','text-anchor="end"')}${T(346,528,'港內水域','text-anchor="middle"')}</g>
   <g font-size="13.5" font-weight="700" fill="#a24c27" text-anchor="middle">${T(310,438,'南填方 III＋IV')}${T(310,458,'90.61 公頃')}</g>
   <g id="old" font-size="13" fill="#572e10" style="transition:opacity .4s">${T(247,395,'既設','text-anchor="end"')}${T(247,412,'防波堤','text-anchor="end"')}${T(427,432,'既設防波堤')}</g>
   <g transform="translate(904 ${Y(245)})"><line x1="0" y1="0" x2="50" y2="${Y(-37)}" stroke="#572e10" stroke-width="2.5"/><path d="M50 ${Y(-37)} l-12 1 l6 9z" fill="#572e10"/><text x="56" y="${Y(-40)}" font-size="16" fill="#572e10">N</text></g>
   ${T(615,353,'台灣海峽（開放海域）','font-size="20" fill="#8c7666" text-anchor="middle"')}
   <g id="pod">${dol(450,300)}${dol(495,335)}${dol(470,370)}</g>
   <polyline id="dash" points="${pt(G.dash)}" fill="none" stroke="#a24c27" stroke-width="5" stroke-dasharray="14 9" style="opacity:0;transition:opacity .4s"/>
   <text id="dl" x="370" y="${Y(320)}" font-size="20" font-weight="700" fill="#a24c27" text-anchor="middle" transform="rotate(${ang} 370 ${Y(320)})" style="opacity:0;transition:opacity .4s">這條虛線長 6.7 公里</text>
   <text id="in" x="610" y="${Y(415)}" font-size="18" font-weight="700" fill="var(--th)" text-anchor="middle" style="opacity:0;transition:opacity .4s">「既有防波堤堤線以內」</text>
  </svg></div>
  <div class="wg-note" id="wn"></div><div class="wg-cap" id="wc"></div>`;
  const note=el.querySelector('#wn'),cap=el.querySelector('#wc'),[d,dl,inn]=['#dash','#dl','#in'].map(s=>el.querySelector(s)),pod=el.querySelector('#pod'),
        old=el.querySelector('#old');
  let t,a=0;clearInterval(t);t=setInterval(()=>{a+=.06;pod.setAttribute('transform',`translate(${Math.sin(a)*35} ${Math.cos(a*1.3)*15})`)},50);
  const show=k=>{const L=k==='line';[d,dl,inn].forEach(x=>x.style.opacity=L?1:0);old.style.opacity=L?.35:1;
    el.querySelectorAll('.wg-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
    note.innerHTML=L?'交通部用一條 <b>6.7 公里</b>的虛線，從北防波堤的堤頭拉到南填方區西側的既設防波堤，線內的海就成了「既有防波堤堤線以內」，南填方區因此被認定<b>免環評</b>。':
      '南填方區外側是沒有防波堤遮蔽的開放海域，冬季風浪大時工程還得停工，這裡也是台灣白海豚經常出沒的熱點。';
    cap.innerHTML='依交通部 2026 年 6 月函覆環境部之研析說明圖描繪，位置與方位同原圖（上方為海）；白海豚為示意。原圖見 <a href="https://wildatheart.org.tw/posts/2607" target="_blank" rel="noopener">07.14 新聞稿圖二</a>。';};
  el.querySelectorAll('.wg-tabs button').forEach(b=>b.onclick=()=>show(b.dataset.k));
  show('real');
};
