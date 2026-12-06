/* 月報共用版型：讀取 window.M（當月設定）、ROWS/D（成果統計）、PJ（所有議題專案） */
(function(){
const M=window.M, m=M.m, $=s=>document.querySelector(s);
const CN=["","一","二","三","四","五","六","七","八","九","十","十一","十二"];
const THN={land:"國土山林",ocean:"海洋生態",energy:"能源轉型正義",indig:"原住民族權益",wild:"野生動物保育",degrowth:"去成長"};
// 數字卡單位：中文單位接在數字後要往上提（cj），接在中文字後要往下放（cjb），兩者字底才會對齊
const UC=(n,u)=>/^[㐀-鿿]/.test(u||"")?(/[㐀-鿿]$/.test(String(n).replace(/<[^>]*>/g,""))?' class="cjb"':' class="cj"'):"";
const POST=id=>/^https?:/.test(id)?id:`https://wildatheart.org.tw/posts/${id}`;
const prl=(id,l)=>id?`<a class="pr" href="${POST(id)}" target="_blank" rel="noopener">${l||(/^https?:/.test(id)?'報導':'新聞稿')} ↗</a>`:'';
const pjl=p=>p?`<a class="pj" href="projects/${p}.html">專案 →</a>`:'';
const ym=d=>{const[y,mo]=d.split('/');return [+y,+mo]};
// 顯示用日期：「2026 / 3 / 2」「3/2」→「2026.03.02」「03.02」，資料檔不用改
const FD=s=>String(s).replace(/\s*\/\s*/g,'/').replace(/\s*–\s*/g,'–').replace(/\d+(?:\/\d+)+/g,v=>v.split('/').map(p=>p.padStart(2,'0')).join('.')).replace(/–(\d)(?!\d)/g,'–0$1');

// 對外顯示時拿掉開頭的同仁代號，例如「CK.YT 中火開庭」→「中火開庭」
const clean=s=>s.replace(/^\+/,'').replace(/^(?:[A-Za-z]+|[一-龥]{2,5})(?:\.(?:[A-Za-z]+|[一-龥]{2,5}))+\s*/,'').replace(/^(?:[A-Z]{2,3}|ALL)\s+/,'').replace(/^[A-Z]{2}(?=[「《])/,'').replace(/（[^）]*旁聽）/g,'').replace(/(準備程序)[0-9]+(?:-[^（]*)?/,"$1").replace(/^(?:美惠|稔毅|醒之|憲政|月英|紋全|家茂|楠傑|可欣|瑞珠|湛博|秉亨|愛龍|育憬)\s+/,'').replace(/(\d{1,2})\/(\d{1,2})/g,(_,a,b)=>a.padStart(2,'0')+'.'+b.padStart(2,'0')).replace(/(\d{2}\.\d{2})-(?=\d{2}\.)/g,'$1–').replace(/(\d{2}\.\d{2})-(\d{1,2})(?![\d.])/g,(_,a,b)=>a+'–'+b.padStart(2,'0'));
// 依關鍵字把活動對應到議題專案
const KW=[["degrowth",/去成長|被賣掉的電力政策|被漂綠的化石氣|「能」怎麼辦|改稱為化石氣/],["dolphin",/台中港|白海豚棲地|南填方|廢土填海|漁民獎勵金/],["reef",/三接|藻礁|觀塘/],["taichung-power",/中火|台中電廠/],
  ["mining",/礦業|礦權|礦場|礦山|亞泥|亞洲水泥|石礦|大理石礦/],["tcc-hoping",/德卡倫|台泥|克尼布|吾谷子|卡那岸/],["kehe",/協和|四接/],["nuclear",/核四|核三|核二|反核|非核|廢核|核電|核能/],
 ["onshore-wind",/陸域風機|石門.*風|風機環評|福漢|大鵬風|枋山風|風力環評|石門綠能/],["shalun",/沙崙|草鴞/],["erlin",/二林精機/],["qiaotou",/橋頭|新市鎮|保變住|住 ?6-6|都市林|螢火蟲森林/],["wildlife",/遊蕩|犬貓|浪犬|餵食|穿山甲|收容所/],["wetland",/彰化.*濕地|國家濕地/]];
const proj=t=>{for(const[k,r] of KW) if(r.test(t)&&PJ.some(p=>p.id===k)) return k; return ''};
// 同一天、同一專案的時間軸節點若有新聞稿，就帶上連結
const KIND={2:/記者會|新聞稿/,3:/審查/,4:/法律行動|開庭/,10:/新聞稿|聲明/};
const prFor=(p,md,k)=>{if(!p||!KIND[k])return '';const P=PJ.find(x=>x.id===p);const n=P.tl.find(x=>x.pr&&x.d===`2026/${md.split('/').map(v=>v.padStart(2,'0')).join('/')}`&&KIND[k].test(x.k)&&!(k===2&&/投書/.test(x.t))&&!(x.prl||'').startsWith('見'));return n?n.pr:''};

// 非公開的內部會議、討論、拜訪不列入
const PRIV=/學生訪談|師生訪談|委託訪談|討論|顧問團會議|律師團會議|準備會議|訴訟會議|聲明會議|線上會議|拜訪|拜會/;
const items=k=>(D[k][m]||[]).filter(s=>!PRIV.test(s)).map(s=>{const[md,t]=s.replace(/^\+/,'').split('|');const tx=clean(t);const p=proj(tx);return{md,t:tx,p,pr:prFor(p,md,k)}});
const CARDS=[
 {k:[2],l:"場記者會",big:1},{k:[4],l:"次開庭與法律行動"},{k:[3],l:"場審查會議"},{k:[5],l:"場公開活動"},
 {k:[7],l:"次媒體採訪"},{k:[8],l:"趟現勘與出海"},{k:[9,10],l:"篇專欄、投書與聲明"}
].map(c=>({...c,it:c.k.flatMap(items)})).filter(c=>c.it.length);
const total=CARDS.reduce((a,c)=>a+c.it.length,0);

// 本月有進展的議題專案
const TR=PJ.filter(P=>!P.noTrack).map(P=>({P,n:P.tl.filter(x=>{const[y,mo]=ym(x.d);return y===2026&&mo===m})})).filter(x=>x.n.length);
/* 即將登場：只列確定對外開放的行程——記者會、開庭（可旁聽）、環評與公開審查會議、蠻野自辦講座／台語講堂、募款茶會。
   擺攤、宣導、保育講座等可能只對特定團體，不列。 */
const PICK=[
 [2,'記者會',s=>!/支援$/.test(s)],
 [3,'審查',s=>/環評|範疇界定|說明會|審查|公聽會|都委會|委員會/.test(s)&&!/書面意見|部落會議|旁聽$/.test(s)],
 [4,'開庭',s=>/開庭|宣判|辯論|準備程序|準備庭/.test(s)&&!/會議|討論|律師|族人|閱卷/.test(s)],
 [5,'講座',s=>/講座：|台語講堂|募款茶會/.test(s)]
];
// 審查類依會議性質分標籤：只有環境影響評估相關才標「環評」
const REV=s=>/環評|範疇界定|影響說明會/.test(s)?'環評':/都委會|都市計畫|細部計畫|國土功能分區/.test(s)?'都市計畫・國土':/公聽會/.test(s)?'公聽會':'審查會議';
const WD='日一二三四五六',pad=n=>String(n).padStart(2,'0');
// 活動說明：取同日、同專案時間軸節點（優先有新聞稿者）
// 手寫說明（無新聞稿者）：key 為「月/日｜標題關鍵字」，值為 {p:說明, pr:新聞稿或報導網址}
const TY="台灣環境與食材系列：從日常食材的來源，看見森林、農藥、污染與光電爭地如何影響我們的三餐。";
const NX={
 "3/6｜台中港擴建":{p:"僅剩 47 隻的台灣白海豚，棲地正被台中港南填方區填海造陸，已填築 10 公頃、放置 18 座沉箱。團體要求環境部撤銷免環評認定，南填方區立即停工、補辦二階環評。",pr:"https://www.twsousa.org.tw/%E8%AD%B0%E9%A1%8C%E8%88%87%E8%A1%8C%E5%8B%95/%E8%A8%98%E8%80%85%E6%9C%83/%E5%8F%B0%E4%B8%AD%E6%B8%AF%E5%A1%AB%E6%B5%B7%E9%80%A0%E9%99%B8%E7%99%BD%E6%B5%B7%E8%B1%9A%E6%BB%85%E7%B5%95%E5%8A%A0%E9%80%9F",prl:"台灣媽祖魚保育聯盟記者會稿"},
 "3/16｜四接土污":{p:"台電協和電廠土地有嚴重土壤污染，環評資料卻只放未驗出污染的檢測點位。我們要求政府不再放水，四接環評應重新審查。",pr:"2435",prl:"2025/3/20 相關新聞稿"},
 "3/18｜台中電廠第二期":{p:"中火燃氣二期規劃 5,500MW，完成後將使中火成為全球最大火力發電廠。我們主張本案應進入二階環評；10/8 法院已判決撤銷本案環評結論。",pr:"2626",prl:"10.08 判決新聞稿"},
 "3/2｜德卡倫案件-空污許可":{p:"德卡倫案的另一條訴訟線，針對台泥和平廠代燒垃圾的空污許可。準備程序是正式辯論前，法院與雙方整理爭點和證據的庭期。"},
 "5/6｜德卡倫案件-空污許可":{p:"德卡倫案的另一條訴訟線，針對台泥和平廠代燒垃圾的空污許可。準備程序是正式辯論前，法院與雙方整理爭點和證據的庭期。"},
 "4/29｜核三延役":{p:"核三有恆春活動斷層通過廠區，歷年至少 7 次起火、35 次輻射污染事件。我們主張核三延役應先做環評，專心除役、不冒險重啟。",pr:"2571",prl:"04.27 聲明"},
 "5/27｜石門綠能":{p:"台泥石門綠能風場規劃 2 座約 8.6MW 風機，加上台電更新案，尖鹿里將被 5 座近 200 公尺高的風機包圍。我們懇請環評委員決議不應開發。",pr:"2579",prl:"05.26 文章"},
 "6/18｜土方送台中港":{p:"全台營建剩餘土石方去化失控，台中港被提議當作填海去處。蠻野與多個團體 4/7 已共同聲明：海洋不應是土方的最終去處。",pr:"2562",prl:"04.07 共同聲明"},
 "7/23｜禁止廢土填海":{p:"台中港 7/25 起收受營建廢土，9 月起將填入白海豚重要棲息環境。7/16 多個團體已向監察院陳情，要求調查八個機關、補辦環評。",pr:"2608",prl:"07.16 新聞稿"},
 "7/30｜福漢風機":{p:"彰化福漢風電規劃 14 座、高約 200 公尺的陸域風機，最近一座距住宅僅 21 公尺，並鄰近漢寶濕地與福寶酪農區。專案小組初審建議不應開發。",pr:"https://news.pts.org.tw/article/831898",prl:"公視我們的島"},
 "8/5｜大鵬風機":{p:"苗栗大鵬、新北石門兩個風場更新案，500 公尺內仍有住家，居民長期受低頻噪音與眩影影響。我們主張住宅 500 公尺內的風機應一律不通過。",pr:"https://news.pts.org.tw/article/837190",prl:"公視新聞"},
 "10/1｜南科沙崙範疇界定":{p:"南科沙崙園區二階環評範疇界定第二次會議，每次從早上開到傍晚。我們要求開發單位提出能迴避環境衝擊的替代方案，並面對 2.7GW 用電與用水的整體衝擊。",pr:"https://eiadoc.moenv.gov.tw/public/documentDetail/1150589A",prl:"環評書件與直播紀錄"},
 "10/12｜南科沙崙範疇界定":{p:"範疇界定第三次會議，近二十個團體參與，開發單位仍未提出可行替代方案。以南部光電估算，2.7GW 用電相當於至少一萬公頃的光電用地。",pr:"https://eiadoc.moenv.gov.tw/public/documentDetail/1150589A",prl:"環評書件與直播紀錄"},
 "9/10｜反杜邦":{p:"1986 年鹿港居民抗議杜邦設二氧化鈦廠長達 400 天，是台灣第一場大型環境運動。40 週年由蠻野、台灣媽祖魚保育聯盟與彰化縣環境保護聯盟，在白海豚媽祖宮粘錫麟老師紀念館開展。",pr:"https://www.civilmedia.tw/event/%E3%80%90%E6%8E%A1%E8%A8%AA%E9%80%9A%E7%9F%A5%E3%80%91%E9%B9%BF%E6%B8%AF%E5%8F%8D%E6%9D%9C%E9%82%A640%E9%80%B1%E5%B9%B4%E8%A8%98%E5%BF%B5%E5%B1%95%E9%96%8B%E5%B1%95%EF%BC%8C%E5%8F%B0%E7%81%A3%E7%AC%AC",prl:"公民行動影音紀錄資料庫"},
 "9/15｜為野生動物而走":{p:"3,000 人走上街頭，喊出「台中港填海造陸 白海豚滅絕加速」「野生動物正告急 犬貓有家不遊蕩」。蠻野攤位用「白海豚大冒險」遊戲，帶民眾認識白海豚面臨的威脅。"},
 "4/11｜台語講堂":{p:"單一蜜源的蜂蜜，需要大面積同種花樹與無藥無毒的環境；蜜蜂是授粉者，也是環境的指標。"},
 "5/16｜台語講堂":{p:"從黑潮、台灣海峽到北方三島，不同海域孕育不同魚種與飲食文化，認識台灣海鮮與海洋環境的關係。"},
 "7/19｜台語講堂":{p:"蚵仔會把周邊海域的滋味吸進肉裡；海岸破壞與污染讓許多潮間帶養不出蚵仔，是環境影響物產的實例。"},
 "9/12｜台語講堂":{p:TY},
 "11/14｜台語講堂":{p:TY},
 "8/19｜被賣掉的電力政策":{p:"「聊聊環境政策」系列第一場：剖析成長中的火力發電。免費線上講座。"},
 "9/10｜被漂綠的化石氣":{p:"「聊聊環境政策」系列第二場：台電絕口不提的燃氣真相，三接、四接、五接到底在接什麼？免費線上講座。"},
 "9/30｜「能」怎麼辦":{p:"從去成長的角度，分析台灣的氣候政策。免費線上講座。"},
 "11/11｜去成長第一場":{p:"「拯救環境的去成長」系列第一場：解開經濟成長的詛咒。主講洪碩辰研究員，免費線上講座。",pr:"https://e-info.org.tw/event/243201",prl:"活動資訊"},
 "8/29｜募款茶會":{p:"「2026 與蠻野同行 生態守護茶會」在台北格萊天漾大飯店舉行，有阿美族創作歌手莫言、臺語創作歌手鄭宜雰演出，以及海洋與山林議題分享。",pr:"https://wildatheart.neticrm.tw/civicrm/contribute/transact?reset=1&id=40",prl:"活動頁"}
};
// 不列入「即將登場」：資料不足或非公開性質（仍計入工作統計）
const NXSKIP=/名間|焚化爐|漁電|國土功能分區|高鐵|廢清法|褒忠|馬太鞍|西海岸破壞|枋山|大發石礦|社子島|空污法|大林蒲|下海墘|興達|濁水溪|中火開庭|三接.*開庭|四接.*開庭|台泥案件-空污許可|七接|世豐|亞泥|污染管制/;
const about=(t,a,b,g0)=>{const h=Object.keys(NX).find(k=>{const[d,w]=k.split("｜");return d===`${a}/${b}`&&t.includes(w)});if(h)return NX[h];const P=PJ.find(x=>x.id===proj(t));if(!P)return null;const ns=P.tl.filter(x=>x.d===`2026/${pad(a)}/${pad(b)}`&&(x.pr||x.p));const bg=s=>{const o=[];for(let i=0;i<s.length-1;i++)o.push(s.slice(i,i+2));return o},tb=bg(t),KM={記者會:/記者會/,審查:/審查/,開庭:/法律行動|開庭/},sc=x=>tb.filter(g=>(x.t+(x.p||"")).includes(g)).length*2+(KM[g0]&&KM[g0].test(x.k)?3:0)+(x.pr&&!(x.prl||"").startsWith("見")?1:0);return ns.sort((x,y)=>sc(y)-sc(x))[0]||null};
const nm=m+1, live=new Date(2026,nm,0,23,59)>=new Date(), nextEv=PICK.flatMap(([k,tag,ok])=>(D[k][nm]||[]).filter(s=>ok(s)&&!NXSKIP.test(s)).map(s=>{const[md,t]=s.replace(/^\+/,'').split('|');const[a,b]=md.split('/').map(Number);const dt=new Date(2026,a-1,b),nx=new Date(2026,a-1,b+1);
  const ymd=d=>`${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}`;
  const tx=clean(t).replace(/^鹿港(場館)?\s+/,"").replace(/^講座：/,"蠻野講座：");
  return{md,w:WD[dt.getDay()],t:tx,tag:k===3||(/說明會$/.test(t)&&k===2)?REV(t):tag,n:about(tx,a,b,tag),p:proj(tx),s:ymd(dt),e:ymd(nx),k:a*100+b}})).sort((x,y)=>x.k-y.k);
const gcal=x=>`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(x.t)}&dates=${x.s}/${x.e}`;
const F=M.focus, th=F.th;

document.title=`蠻野心足 影響力月報 2026年${m}月`;
document.body.innerHTML=`
<header class="hero"><div class="wrap">
  <a class="home" href="index.html">← 月報與議題專案總覽</a>
  <div class="issue">台灣蠻野心足生態協會 ・ 影響力月報 ・ 2026 / ${String(m).padStart(2,'0')}</div>
  <h1>${M.h1}<br><em>${CN[m]}月</em>的蠻野行動</h1>
  <p>${M.lede}</p>
  <nav><a href="#numbers">本月數字</a><a href="#focus">本月焦點</a><a href="#tracks">議題追蹤</a>${M.quiz?'<a href="#quiz">猜猜看</a>':''}${nextEv.length?`<a href="#next">${nm}月登場</a>`:''}</nav>
</div><svg class="waves" viewBox="0 0 1200 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40 Q150 10 300 40 T600 40 T900 40 T1200 40 V70 H0Z" fill="#fefefe"/></svg></header>
<main class="wrap">
<section id="numbers">
  <div class="kicker">本月數字</div>
  <h2>${CN[m]}月，蠻野的 <span id="total">${total}</span> 次行動</h2>
  <p class="lede">每一張卡片背後，都是一場記者會、一次開庭，或者一堂課。</p>
  <div class="cards" id="cards"></div>
</section>
<section id="focus" class="focus th-${th}" style="margin:0 -24px;padding-left:24px;padding-right:24px">
  <span class="thchip">${THN[th]}</span><div class="kicker">本月焦點 ・ ${F.kicker}</div>
  <h2>${F.h2}</h2>
  <p class="lede">${F.lede}</p>
  ${F.proj?`<a class="projbtn" href="projects/${F.proj}.html">看「${PJ.find(p=>p.id===F.proj).title}」完整時間軸 →</a>`:''}
  <div class="story">
    <div class="sticky">${F.widget?`<div class="wg" id="wg"></div>`:''}<div class="statbox${F.widget?' row':''}">${F.stats.map(s=>s.pie?`<div class="stat stat-pie"><div class="pies" role="img" aria-label="${s.pie.map(p=>p.t).join(' → ')}">${s.pie.map((p,i)=>`${i?'<span class="pie-arr" aria-hidden="true">→</span>':''}<div class="pie-i"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#efe4d7"/><circle cx="16" cy="16" r="8" fill="none" stroke="${i?'var(--thp)':'var(--th)'}" stroke-width="16" stroke-dasharray="${p.v} 100" pathLength="100" transform="rotate(-90 16 16)"/></svg><b>${p.t}</b></div>`).join('')}</div><span>${s.l}</span></div>`:`<div class="stat"><b>${s.n}<small${UC(s.n,s.u)}>${s.u||''}</small></b><span>${s.l}</span></div>`).join('')}</div>${F.cap?`<div class="caption">${F.cap}</div>`:''}</div>
    <div class="steps">${F.steps.map(s=>`<div class="step"><div class="d">${FD(s.d)}</div><h3>${s.h}${prl(s.pr,s.prl)}</h3>${s.p?`<p>${s.p}</p>`:''}</div>`).join('')}</div>
  </div>
</section>
<section id="tracks">
  <div class="kicker">議題追蹤看板</div>
  <h2>這個月，這些事有進展</h2>
  <p class="lede">蠻野長期追蹤的議題與案件，以及它們目前走到哪一步。</p>
  <div class="themes"><span class="th-land"><i></i>國土山林</span><span class="th-ocean"><i></i>海洋生態</span><span class="th-energy"><i></i>能源轉型正義</span><span class="th-indig"><i></i>原住民族權益</span><span class="th-wild"><i></i>野生動物保育</span><span class="th-degrowth"><i></i>去成長</span><span></span></div>
  <div class="tracks">${TR.map(({P,n})=>`<div class="track th-${P._th}"><span class="thchip">${THN[P._th]}</span><h3>${P.title}${P.win?'<span class="tag win">勝訴</span>':''}</h3><div class="why">${P.now?'目前：'+P.now:''}</div>
    ${P.stages?`<div class="bar" style="grid-template-columns:repeat(${P.stages.length},1fr)">${P.stages.map((s,i)=>`<div class="${i<P.stage?'done':i===P.stage?'now':''}"></div>`).join('')}</div>
    <div class="barlab" style="grid-template-columns:repeat(${P.stages.length},1fr)">${P.stages.map(s=>`<span>${s}</span>`).join('')}</div>`:''}
    <button>看本月進展 ↓</button><a class="projbtn" href="projects/${P.id}.html">專案頁 →</a>
    <ol>${n.map(x=>`<li><b>${x.d.length===10?x.d.slice(5).replace('/','.'):x.dl||(m+'月')}</b> ${x.t}${prl(x.pr,x.prl)}</li>`).join('')}</ol></div>`).join('')}</div>
</section>
${M.quiz?`<section id="quiz"><div class="kicker">猜猜看</div><h2>你猜得到嗎？</h2><div class="quiz" id="quizList"></div></section>`:''}
${nextEv.length?`<section id="next"><div class="kicker">即將登場 ・ 2026 年 ${nm} 月</div><h2>${CN[nm]}月，邀你一起關注、參與</h2><p class="lede">${live?'歡迎一起參與，也邀請你轉發給關心這些議題的朋友。':`本期出刊時預告的 ${nm} 月公開行程。`}</p>
  <div class="cal">${nextEv.map(x=>`<div class="ev"><div class="day">${FD(x.md)}<small>週${x.w}</small></div><div><h4>${x.t}<span class="tag">${x.tag}</span></h4>${x.n?`<p>${x.n.p||(x.n.t===x.t?"":x.n.t)}${x.n.pr?prl(x.n.pr,x.n.prl):''}${pjl(x.p)}</p>`:(x.p?`<p>${pjl(x.p)}</p>`:'')}</div>${live?`<a class="add" href="${gcal(x)}" target="_blank" rel="noopener">＋ 加入日曆</a>`:''}</div>`).join('')}</div></section>`:''}
<div class="act"><div><div class="kicker" style="color:#fefefe;opacity:.85">一起行動</div><h2>讓每一次行動<br>都有人看見</h2><p style="margin:8px 0 0;opacity:.92">蠻野的訴訟、出海與教育工作，靠的是每一位支持者。</p></div>
  <div class="btns"><a href="https://neti.cc/8r8JmWo" target="_blank" rel="noopener">支持蠻野 <svg class="hrt" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.7 1.2 5.3 3.2 1.6-2 3.1-3.2 5.3-3.2 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg></a><a href="#" id="shareBtn">分享這期月報 <svg class="shr" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path transform="rotate(-28 12 12)" d="M14 4l8.5 7.5L14 19v-4.6c-5.6-.2-9.3 1.6-12 5.6.8-6.3 4.4-10.6 12-11.6z"/></svg></a></div></div>
<footer>資料來源：台灣蠻野心足生態協會 2026 年 ${m} 月工作成果統計、各場記者會新聞稿${M.src?'、'+M.src:''}。</footer>
</main>`;

// 數字卡片
const cards=$('#cards');
CARDS.forEach(c=>{
  const b=document.createElement('button');b.className='card'+(c.big?' big':'');
  b.innerHTML=`<i>+</i><b>${c.it.length}</b><span>${c.l}</span>`;
  const d=document.createElement('div');d.className='drawer';
  d.innerHTML=`<h4>${c.it.length} ${c.l}</h4><ul>${c.it.map(x=>`<li>${FD(x.md)} ${x.t}${prl(x.pr)}${pjl(x.p)}</li>`).join('')}</ul>`;
  b.onclick=()=>{const on=!d.classList.contains('on');document.querySelectorAll('.drawer').forEach(x=>x.classList.remove('on'));document.querySelectorAll('.card').forEach(x=>x.classList.remove('open'));if(on){d.classList.add('on');b.classList.add('open')}};
  cards.appendChild(b);cards.appendChild(d);
});
const sio=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)),{rootMargin:'-35% 0px -35% 0px'});
document.querySelectorAll('.step').forEach(s=>sio.observe(s));
document.querySelectorAll('.track button').forEach(b=>b.onclick=()=>{const t=b.parentElement;t.classList.toggle('open');b.textContent=t.classList.contains('open')?'收起 ↑':'看本月進展 ↓'});
if(M.quiz) renderQuiz(document.getElementById('quizList'),M.quiz,prl);
if(F.widget) F.widget($('#wg'));
$('#shareBtn').onclick=async e=>{e.preventDefault();const u=location.href;if(navigator.share){try{await navigator.share({title:document.title,url:u})}catch(_){}}else{await navigator.clipboard.writeText(u);alert('已複製連結')}};
 // 大數字旁的中文單位：依字形實際邊界，下緣對齊數字底部
 {const cv=document.createElement('canvas').getContext('2d');
  const desc=(el,t)=>{const cs=getComputedStyle(el);cv.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;return cv.measureText(t).actualBoundingBoxDescent;};
  const fit=()=>document.querySelectorAll('.stat b small').forEach(sm=>{const t=(sm.textContent.match(/[㐀-鿿]/g)||[]).join('');if(t){sm.style.position='relative';sm.style.top=-desc(sm,t)+'px';}});
  fit();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);}
})();
