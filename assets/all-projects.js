/* 由 projects/data-*.js 合併產生，請勿直接編輯 */
const PJ=[];
const DG_IMG_A=`<svg viewBox="0 0 320 150" role="img" aria-label="去成長甜甜圈圖：內圈是滿足基本需求的社會基礎，外圈是地球可承受的生態上限，兩圈之間是適足空間；部分區塊衝出外圈代表生態超載，部分區塊落在內圈之內代表基本需求不足"><rect width="320" height="150" fill="#eef3f1"/><circle cx="100" cy="76" r="58" fill="#a6c6bb" opacity=".55"/><circle cx="100" cy="76" r="30" fill="#eef3f1"/><path d="M110.1 18.9L112.5 5.1A72 72 0 0 1 141.3 17L133.3 28.5A58 58 0 0 0 110.1 18.9Z" fill="#2f5d52"/><path d="M144.4 38.7L152.1 32.3A68 68 0 0 1 163.9 52.7L154.5 56.2A58 58 0 0 0 144.4 38.7Z" fill="#2f5d52"/><path d="M85 102L91 91.6A18 18 0 0 1 84.4 85L74 91A30 30 0 0 0 85 102Z" fill="#fefefe" stroke="#2f5d52" stroke-width="1.5" stroke-dasharray="3 2"/><circle cx="100" cy="76" r="58" fill="none" stroke="#2f5d52" stroke-width="3"/><circle cx="100" cy="76" r="30" fill="none" stroke="#2f5d52" stroke-width="3"/><g font-size="12" fill="#1f3f38"><rect x="196" y="40" width="12" height="12" rx="2" fill="#2f5d52"/><text x="214" y="50">生態超載（耗竭）</text><rect x="196" y="70" width="12" height="12" rx="2" fill="#a6c6bb" opacity=".75"/><text x="214" y="80" font-weight="700">適足空間</text><rect x="196" y="100" width="12" height="12" rx="2" fill="#fefefe" stroke="#2f5d52" stroke-width="1.5" stroke-dasharray="3 2"/><text x="214" y="110">基本需求不足</text></g></svg>`,
DG_IMG_B=`<svg viewBox="0 0 320 150" role="img" aria-label="畫出北美洲與歐洲的地球，旁邊一張日曆停在 7 月 30 日，一年的資源在這天已經用完"><defs><clipPath id="dgGlobe"><circle cx="110" cy="76" r="54"/></clipPath></defs><rect width="320" height="150" fill="#eef3f1"/><circle cx="110" cy="76" r="54" fill="#a6c6bb"/><g clip-path="url(#dgGlobe)"><g fill="#2f5d52" stroke="#2f5d52" stroke-width="1.5" stroke-linejoin="round"><path d="M50 44L58 38L70 32L84 30L96 34L100 44L94 48L98 54L106 52L108 60L102 64L98 72L94 78L96 86L92 86L90 80L82 82L80 90L86 98L84 101L76 94L68 82L62 68L58 56L54 50Z"/><path d="M102 26L114 22L121 28L115 40L107 43L100 34Z"/><path d="M128 58L132 65L140 63L144 58L148 66L151 59L157 57L166 52L166 40L154 34L148 44L141 46L136 51L130 53Z"/><path d="M125 46L130 43L132 50L127 53Z"/><path d="M90 106L100 103L112 110L107 124L99 134L94 120Z"/></g><g fill="none" stroke="#fefefe" stroke-width="1" opacity=".55"><ellipse cx="110" cy="76" rx="20" ry="54"/><ellipse cx="110" cy="76" rx="40" ry="54"/><path d="M110 22V130M56 76H164M63 49H157M63 103H157"/></g><path d="M134 26A54 54 0 0 1 134 126A60 60 0 0 0 134 26Z" fill="#1f3f38" opacity=".15"/></g><circle cx="110" cy="76" r="54" fill="none" stroke="#2f5d52" stroke-width="2.5"/><rect x="196" y="38" width="86" height="80" rx="10" fill="#fefefe" stroke="#2f5d52" stroke-width="3"/><rect x="196" y="38" width="86" height="22" rx="10" fill="#2f5d52"/><rect x="196" y="50" width="86" height="10" fill="#2f5d52"/><text x="239" y="55" text-anchor="middle" font-size="13" font-weight="700" fill="#fefefe">7 月</text><text x="239" y="102" text-anchor="middle" font-size="34" font-weight="900" fill="#1f3f38">30</text><path d="M212 28v18M266 28v18" stroke="#1f3f38" stroke-width="4" stroke-linecap="round"/><text x="239" y="138" text-anchor="middle" font-size="12" fill="#1f3f38">地球超載日</text></svg>`,
DG_IMG_C=`<svg viewBox="0 0 320 150" role="img" aria-label="地面上三株植物，地底下的根系彼此相連，一隻蜜蜂在花間授粉"><rect width="320" height="150" fill="#eef3f1"/><rect y="92" width="320" height="58" fill="#a6c6bb" opacity=".55"/><g fill="none" stroke="#2f5d52" stroke-width="2.5" stroke-linecap="round"><path d="M70 92c0 14-10 20-22 28M70 92c2 18 14 24 40 30 30 6 50 0 70-10M180 92c-2 14-14 22-30 26M180 92c4 16 18 22 40 22 20 0 32-8 46-20M266 92c-4 12-10 20-20 26"/></g><g stroke="#1f3f38" stroke-width="3" stroke-linecap="round"><path d="M70 92V52M180 92V40M266 92V60"/></g><g fill="#2f5d52"><path d="M70 66c-16-2-24-12-24-22 14 0 24 8 24 22zM70 60c14-4 22-14 20-24-14 2-22 10-20 24zM180 56c-18-2-26-14-26-24 16 0 26 10 26 24zM180 50c16-4 24-16 22-26-16 2-24 12-22 26zM266 74c-14-2-22-10-22-20 12 0 22 8 22 20z"/></g><g fill="#1f3f38"><circle cx="70" cy="48" r="7"/><circle cx="180" cy="36" r="8"/><circle cx="266" cy="56" r="7"/></g><g transform="translate(222 34)"><ellipse cx="0" cy="0" rx="9" ry="6" fill="#a6c6bb" stroke="#1f3f38" stroke-width="2"/><path d="M-3-5v10M3-5v10" stroke="#1f3f38" stroke-width="2"/><ellipse cx="-2" cy="-9" rx="6" ry="4" fill="#fefefe" opacity=".9"/><ellipse cx="5" cy="-8" rx="5" ry="3.5" fill="#fefefe" opacity=".9"/></g><path d="M196 40c8-8 14-10 18-8" fill="none" stroke="#1f3f38" stroke-width="1.5" stroke-dasharray="3 3"/></svg>`;
PJ.push({
 id:"degrowth",
 title:"拯救環境的去成長",
 h1:"不是更多成長，<br><em>而是適足與平等</em>",
 sub:"再生能源一直在增加，台灣的火力發電卻沒有減少，因為用電成長得更快。去成長（degrowth）主張從源頭減量開始，以平等和社會需求為本，讓人人都能過適足的生活，同時守住地球的極限。",
 now:"「拯救環境的去成長」系列第三場 12.23 報名中",
 tracks:false,
 facts:[
  {n:"21.5",u:"GW",l:"2015–2035 年全台火力裝置由 29.3 GW 增至 50.8 GW，增加 73%"},
  {n:"82",u:"倍",l:"甲烷 20 年內的暖化潛勢，是二氧化碳的倍數"},
  {n:"6",u:"場",l:"2026 年兩個系列的免費線上講座"}
 ],
 milestone:{k:"下一場講座",h:"12.23（三）19:30–21:30｜走向不需成長的繁榮",p:"「拯救環境的去成長」系列第三場。主講洪碩辰研究員，台灣蠻野心足生態協會主辦，免費線上講座。各場次兩日前寄發 Teams 會議連結。",links:[["報名表單","https://forms.gle/CfoVP2u8Gwgi9mii7"],["活動貼文","https://www.facebook.com/share/p/1N9WDPqqAL/"]]},
 home:{id:"what",kicker:"去成長是什麼",title:"我們需要的是適足和平等",lede:"去成長不是要大家過苦日子，而是減少非必要的消費與生產，把資源留給真正的需求。",items:[
  {img:DG_IMG_A,h:"改善不平等：從「耗竭」走向「適足」",p:"全球不平等研究室的「全球正義報告」沒有要求更多經濟成長，而是提出「適足」：可以適當消費，但不過度消費。問題不在缺乏資源，而在資源分配不平等。",s:[["蠻野貼文","https://www.facebook.com/share/p/18M6yk5dK6/"],["衛報報導","https://www.theguardian.com/environment/2026/jun/04/world-inequality-lab-equality-academics-planetary-survival"],["全球正義報告","https://globaljusticeproject.wid.world/"]]},
  {img:DG_IMG_B,h:"富裕國家，有縮減生態足跡的義務",p:"2026 年的地球超載日是 07.30，這天人類已耗盡地球一年能提供的資源。富裕國家和富裕階層往往更早迎來自己的超載日，使用的資源早已超出地球負荷。",s:[["蠻野貼文","https://www.facebook.com/share/p/1EstUTJh29/"]]},
  {img:DG_IMG_C,h:"從「掠奪者」回到「互助者」",p:"自然界的生物除了競爭也互相合作，沒有任何生命能獨自活在地球上。我們需要從追求競爭與利潤的經濟模式，轉向合作、再生、復育與照護。",s:[["蠻野貼文","https://www.facebook.com/share/p/1EstUTJh29/"]]}
 ]},
 blocks:[
  {id:"intro",nav:"五張圖簡介",deckRatio:"4/5",kicker:"懶人包",title:"五張圖簡介去成長",lede:"去成長對追求無限經濟成長的三個核心批判，以及從源頭減量開始、以平等和社會需求為本的轉型步驟。",deck:[["degrowth-intro/1.jpeg","封面：五張圖簡介 degrowth 去成長。減少經濟體的物料和能源吞吐量，使之恢復與生命世界的平衡，同時更公平地分配所得和資源。引自《少即是多》"],["degrowth-intro/2.jpeg","批判一：無視生態極限。不可能在有限的地球，追求無限的經濟成長；台灣也不可能在有限的土地上追求無限的用電成長"],["degrowth-intro/3.jpeg","批判二：不平等的低效成長。1980–2023 年間，最富有的 1% 佔全球成長的 54%，最富有的 5% 佔 70%。資料來源：globalinequality.org"],["degrowth-intro/4.jpeg","批判三：錯誤指標。在 GDP 裡，一片森林是沒價值的荒地，砍伐掉森林卻叫做經濟成長"],["degrowth-intro/5.jpeg","就結而論，過往模式不可行：貧窮國家若都用過往模式脫貧，全球 GDP 增 4 倍、能源需求增 3.1 倍、材料消耗增 2.5 倍；富裕國家的資源有 43% 來自外部提供"],["degrowth-intro/6.jpeg","去成長初步的轉型步驟：停止盲目經濟成長、縮減經濟規模、改善經濟分配、重訂發展指標。研究指出，僅需目前 30% 資源就可滿足全球人口的基本需求"]]},
  {id:"energy",nav:"台灣的能源",kicker:"從台灣的能源看起",layout:"ev",title:"為什麼再生能源還不夠？",lede:"整理自「聊聊環境政策」系列講座：從電廠擴建、化石氣到用電成長。",items:[
   {g:"口號與現實",n:"21.5",u:"GW",h:"增氣減煤，實際上是「大增氣、小減煤」",p:"2015–2025 年的實際數據顯示，傳統能源使用量仍在增加；2015 到 2035 年，全台火力裝置將由 29.3 GW 增加到 50.8 GW，總計增加 21.5 GW，相當於增加 73%。",s:[["講座回顧","https://www.facebook.com/share/p/1CLZscs6pf/"]]},
   {g:"口號與現實",n:"2050",u:"年",h:"化石氣不是「過渡、橋接」能源",p:"燃氣發電不僅大幅擴建，還將使用到政府口中「淨零碳排」的 2050 年，前後超過三十年。",s:[["講座回顧","https://www.facebook.com/share/p/1CLZscs6pf/"]]},
   {g:"被忽略的排放",n:"82",u:"倍",h:"甲烷洩漏，讓化石氣沒有宣傳中乾淨",p:"甲烷 20 年內的暖化潛勢約是二氧化碳的 82 倍。化石氣在上游生產端常大量洩漏，計入洩漏後，短期溫室效應不亞於其他化石燃料。",s:[["講座貼文","https://www.facebook.com/share/p/1Kp2MQKv44/"],["中火新聞稿","https://wildatheart.org.tw/posts/2626"]]},
   {g:"根本的問題",n:"用電",u:"成長",h:"再生能源，追不上用電成長",p:"再生能源持續增加，但用電需求成長更多，努力被抵銷。傳統能源占比減少，不代表用量減少。",s:[["講座回顧","https://www.facebook.com/share/p/1CLZscs6pf/"]]},
   {g:"根本的問題",n:"源頭",u:"減量",h:"不能再無條件、無上限滿足產業用電",p:"除了發展再生能源，還要同時減少傳統能源的實際用量，才能真正減少污染和碳排。",s:[["講座回顧","https://www.facebook.com/share/p/1CLZscs6pf/"]]}
  ]},
  {id:"recap0819",deckRatio:"4/5",kicker:"講座回顧",title:"被賣掉的電力政策？剖析台灣成長中的火力發電",lede:"08.19「聊聊環境政策」第一場的課程回顧。資料來源：全國電力資源供需報告、環評書件系統、台電網站。",deck:[["degrowth-0819/1.jpeg","電力結構變化：2025 原訂目標氣 50%、煤 30%、綠 20%，實際為氣 47.7%、煤 35.3%、綠 13.3%（其中 1.3% 為燒垃圾）"],["degrowth-0819/2.jpeg","能源地圖：當前規劃或運轉中的 7 個接收站和火力發電廠，裝置容量以 2025 年底商轉中容量為準"],["degrowth-0819/3.jpeg","大幅擴建中的接收站和儲槽"],["degrowth-0819/4.jpeg","火力電廠裝置量和規劃"],["degrowth-0819/5.jpeg","火力發電裝置總量變化：2015 年 29.31 GW 到 2035 年 50.83 GW，總計增加 21.5 GW，增加 73%"],["degrowth-0819/6.jpeg","2015–2025 發電量分析與 10 年間變化"],["degrowth-0819/7.jpeg","至 2035 用電與火力發電推估：以氣候變遷委員會 2030、2035 目標估算"],["degrowth-0819/8.jpeg","2050 用電與火力發電推估"],["degrowth-0819/9.jpeg","開源不節流的後果"],["degrowth-0819/10.jpeg","刻意誤導資訊的政府：能源統計網站發電量結構、台電中火二期環評圖表扭曲比例、國發會氣候變遷委員會簡報"],["degrowth-0819/11.jpeg","我們的發現與擔憂：增加中的火力、追不上的再生能源"]]},
  {id:"terms",kicker:"關鍵用語",title:"先讀懂這幾個詞",items:[
   {h:"去成長 degrowth",p:"批判追求無限經濟成長的發展模式，主張從源頭減量開始，以平等和社會需求為本進行轉型。",s:[["蠻野貼文","https://www.facebook.com/share/p/1W7ZphYz9u/"]]},
   {h:"適足 sufficiency",p:"也可譯為充足性、豐足：人人都能享有足夠的資源，但不過度消費。",s:[["蠻野貼文","https://www.facebook.com/share/p/18M6yk5dK6/"]]},
   {h:"化石氣 fossil gas",p:"也就是常說的「天然氣」。「天然」容易讓人聯想到乾淨無害，但它的主要成分甲烷開採自化石燃料，開採會破壞環境，使用時仍有空污與碳排。耶魯大學的研究也證實，「天然」的形容影響了美國民眾對化石燃料的觀感。",s:[["蠻野貼文","https://www.facebook.com/share/p/19ULY8cRpe/"]]},
   {h:"頁岩氣與水力壓裂",p:"許多化石氣屬於污染更嚴重的頁岩氣，以水力壓裂技術開採，會污染當地社區的土壤與水資源。",s:[["蠻野貼文","https://www.facebook.com/share/p/19ULY8cRpe/"]]}
  ]},
  {id:"trees",kicker:"懶人包",title:"樹和我們之間",lede:"《少即是多：棄成長如何拯救世界》第六章節錄導讀。",deck:[["degrowth/1.jpg","樹和我們之間：你可能不知道的小秘密"],["degrowth/2.jpg","我們與樹比想像中更親近"],["degrowth/3.jpg","漫步森林改變心情：日本研究，森林漫步者的負面情緒明顯降低"],["degrowth/4.jpg","樹讓我們更像人類：接觸自然可能促進合作、關懷與慷慨"],["degrowth/5.jpg","波蘭研究：冬季樹林中停留 15 分鐘，情緒仍明顯改善"],["degrowth/6.jpg","樹木與我們的健康息息相關：心血管、壓力反應、免疫功能"],["degrowth/7.jpg","量化幸福感：一個街廓多 10 棵樹，效益相當於多賺 1 萬美元或感覺年輕 7 歲"],["degrowth/8.jpg","與樹共生的人：樹與我們是長久以來相互依存的生命"]]},
  {id:"read",kicker:"延伸閱讀",title:"想知道更多",items:[
   {h:"全球不平等研究室「全球正義報告」",p:"由《21世紀資本論》作者帶領的研究團隊，提出在守住地球宜居環境的同時，實現更平等、正義制度的具體策略。",s:[["衛報報導","https://www.theguardian.com/environment/2026/jun/04/world-inequality-lab-equality-academics-planetary-survival"],["全球正義報告網站","https://globaljusticeproject.wid.world/"]]},
   {h:"去成長好文介紹",p:"地球超載日貼文中推薦的五篇去成長文章。",s:[["❶","https://reurl.cc/x39WXE"],["❷","https://reurl.cc/ko1yvK"],["❸","https://reurl.cc/da2yvz"],["❹","https://reurl.cc/ek3yZM"],["❺","https://reurl.cc/EQr6av"]]}
  ]}
 ],
 askTitle:"從源頭檢討無止盡成長的需求",
 asks:[
  "從源頭檢討能源需求，不再以無條件、無上限滿足產業用電為前提。",
  "不只提高再生能源占比，更要減少傳統能源的實際用量，做到真正的源頭減量。",
  "正視化石氣的甲烷洩漏與開採問題，以「化石氣」取代「天然氣」的稱呼。",
  "改善財富與所得分配的不平等，從過度消費轉向適足。"
 ],
 askSrc:[["講座回顧","https://www.facebook.com/share/p/1CLZscs6pf/"],["化石氣貼文","https://www.facebook.com/share/p/19ULY8cRpe/"],["適足貼文","https://www.facebook.com/share/p/18M6yk5dK6/"]],
 tl:[
  {d:"2026/07/30",k:"貼文",t:"地球超載日：富裕國家有縮減生態足跡的義務",p:"這天人類已耗盡地球一年能提供的資源。我們提倡思考去成長，從競爭與利潤轉向合作、再生、復育與照護。",pr:"https://www.facebook.com/share/p/1EstUTJh29/",prl:"貼文",inIssue:false},
  {d:"2026/08/19",k:"講座",t:"聊聊環境政策 第一場｜被賣掉的電力政策？剖析台灣成長中的火力發電",p:"盤點台灣現有及規劃中的火力電廠與七個化石氣接收站，指出增氣減煤實際上是「大增氣、小減煤」。",pr:"https://www.facebook.com/share/p/1CLZscs6pf/",prl:"講座回顧",inIssue:false},
  {d:"2026/09/10",k:"講座",t:"聊聊環境政策 第二場｜被漂綠的化石氣？台電絕口不提的「燃氣」真相",p:"介紹接收站與儲槽的開發衝突、頁岩氣與水力壓裂開採，以及甲烷造成的溫室效應。",pr:"https://www.facebook.com/share/p/1ExDV51ttS/",prl:"活動貼文",inIssue:false},
  {d:"2026/09/30",k:"講座",t:"聊聊環境政策 第三場｜「能」怎麼辦？從「去成長」分析台灣氣候變遷政策",p:"除了還不夠完美的再生能源，我們能否找到更根本的解方？",pr:"https://www.facebook.com/share/p/1Kp2MQKv44/",prl:"活動貼文",inIssue:false},
  {d:"2026/11/11",k:"講座",t:"拯救環境的去成長 第一場｜解開經濟成長的詛咒",p:"介紹去成長的核心理念：對無限經濟成長的批判，以及從源頭減量開始的轉型步驟。",pr:"https://www.facebook.com/share/p/1W7ZphYz9u/",prl:"活動貼文",inIssue:false},
  {d:"2026/12/02",k:"講座",t:"拯救環境的去成長 第二場｜破解綠色成長的謊言",p:"科技進步追得上經濟成長暴增的需求嗎？「綠色成長」究竟可不可行？",pr:"https://www.facebook.com/share/p/1N9WDPqqAL/",prl:"活動貼文",inIssue:false},
  {d:"2026/12/23",k:"講座",t:"拯救環境的去成長 第三場｜走向不需成長的繁榮",p:"免費線上講座，報名中。",pr:"https://forms.gle/CfoVP2u8Gwgi9mii7",prl:"報名",inIssue:false}
 ],
 tlKicker:"講座與活動",tlTitle:"講座紀錄",tlLede:"蠻野今年舉辦的去成長講座與相關活動。",
 footer:"資料來源：台灣蠻野心足生態協會臉書粉專貼文。",
 cta:"我們需要的是適足和平等，而非更多的經濟成長"
});
PJ.push({
 id:"dolphin",
 title:"守護台灣白海豚",
 h1:"聽見<em>台灣白海豚</em><br>守住牠們最後的淺海",
 sub:"白海豚用聲音彼此聯繫、尋找食物，填海機具、船隻和施工噪音卻讓這些聲音愈來愈難被聽見。2003 年至今，蠻野和夥伴推動正名、劃設棲地、與漁民合作，也為牠們走進法院。如今台中港填海、二接與五接開發，仍在壓縮牠們最後的家。",
 now:"台中港南填方區訴訟進行中，持續監督西海岸開發",
 issues:["2026-10","2026-11"],
 facts:[
  {n:"<50",u:"隻",l:"僅存的瀕危台灣白海豚"},
  {n:"23",u:"年",l:"從 2003 年公布發現至今"},
  {n:"763",u:"km²",l:"2020 年公告的白海豚重要棲息環境"}
 ],
 milestone:{k:"重大進程・2025/04/08",h:"白海豚在法庭上，有人替牠們發聲",p:"臺北高等行政法院 111 年度訴字第 867 號判決，肯認長期守護白海豚的公民團體具「當事人適格」，可以代牠們提起行政訴訟。野生動物如同兒童，應受監護與代理。案件源自台灣媽祖魚保育聯盟 2021 年底對環保署提起的行政訴訟，爭點是離岸風電開發對白海豚的影響。",links:[["看判決","https://judgment.judicial.gov.tw/FJUD/data.aspx?ty=JD&id=TPBA,111%2c%e8%a8%b4%2c867%2c20250408%2c2"],["看蠻野回顧","https://wildatheart.org.tw/posts/2517"]]},
 home:{
  kicker:"牠們的家",
  title:"貼著西海岸的一條淺海",
  lede:"萬物各有交流的方式，白海豚靠的是聲音。牠們生活的淺海，卻在缺乏生態觀點的開發下愈來愈難生存。",
  items:[
   {h:"只住在近岸淺水",p:"多在水深 25 公尺內、離岸約 3 公里的近岸與河口。",s:[["海保署","https://www.oca.gov.tw/ch/home.jsp?id=368&parentpath=0,296,360"],["IUCN","https://iucn-csg.org/csg-focal-taxa/eastern-taiwan-strait-humpback-dolphins/"]],
    img:`<svg viewBox="0 0 240 110" role="img" aria-label="白海豚在近岸淺水"><rect width="240" height="110" fill="#cfe0ec"/><path d="M0 108L190 40H240V110H0Z" fill="#e8dccb"/><rect x="190" y="14" width="50" height="26" fill="#b8946c"/><path d="M0 22H190" stroke="#224c6a"/><g fill="#e9b9b0" stroke="#c98c84" stroke-width="2.5"><use href="#dph" transform="translate(80 38) scale(.42)"/></g><path d="M40 22V90" stroke="#224c6a" stroke-dasharray="3 3"/><text x="46" y="86" font-size="12" fill="#224c6a">25 m</text><path d="M80 15H186M80 11V19M186 11V19" stroke="#224c6a"/><text x="133" y="10" font-size="11" fill="#224c6a" text-anchor="middle">離岸約 3 km</text></svg>`},
   {h:"也是開發最密集的海岸",p:"航運、填海、工業區、風電都擠在這裡。彰化海岸線 50 年向海推進 1.5–5 公里。",s:[["海保署","https://www.oca.gov.tw/ch/home.jsp?id=368&parentpath=0,296,360"]],
    img:`<svg viewBox="0 0 240 110" role="img" aria-label="海岸線因填海工程向海推進"><rect width="240" height="110" fill="#cfe0ec"/><rect x="170" y="0" width="70" height="110" fill="#e8dccb"/><rect x="110" y="30" width="60" height="50" fill="#c9a27e"/><rect x="122" y="40" width="22" height="14" fill="#7e6a58"/><rect x="136" y="28" width="6" height="12" fill="#7e6a58"/><path d="M156 48V18H134M138 18V28" stroke="#5c4a3a" stroke-width="2.5" fill="none"/><rect x="40" y="40" width="3" height="50" fill="#8a8a8a"/><g stroke="#8a8a8a" stroke-width="2.5" stroke-linecap="round"><path d="M41.5 40V24M41.5 40L55.4 48M41.5 40L27.6 48"/></g><circle cx="41.5" cy="40" r="2.8" fill="#6d6d6d"/><path d="M170 94H112M120 88L112 94L120 100" stroke="#224c6a" stroke-width="2" fill="none"/><text x="140" y="108" font-size="10" fill="#224c6a" text-anchor="middle">外推 1.5–5 km</text></svg>`},
   {h:"二十多年少了一半",p:"約 99 隻到 45–50 隻，一年只多出兩、三頭小海豚。",s:[["環境資訊中心","https://e-info.org.tw/node/241746"]],
    img:`<svg viewBox="0 0 240 110" role="img" aria-label="族群數量：2002 年 99 隻、2010 年 74 隻、2025 年約 45 至 50 隻"><g fill="#6196b5"><rect x="30" y="20" width="44" height="70"/><rect x="98" y="38" width="44" height="52"/></g><rect x="166" y="57" width="44" height="33" fill="#224c6a"/><g font-size="13" fill="#224c6a" text-anchor="middle" font-weight="700"><text x="52" y="15">99</text><text x="120" y="33">74</text><text x="188" y="52">45–50</text></g><g font-size="11" fill="#224c6a" text-anchor="middle"><text x="52" y="104">2002</text><text x="120" y="104">2010</text><text x="188" y="104">2025</text></g><path d="M20 90H220" stroke="#224c6a"/></svg>`},
   {h:"台中港是育幼的地方",p:"禁漁、魚多，2026 年看到 14 隻的育幼群；施工時牠們游進來就匆匆離開。",s:[["我們的島","https://ourisland.pts.org.tw/content/11919"],["07.01 新聞稿","https://wildatheart.org.tw/posts/2603"]],
    img:`<svg viewBox="0 0 240 110" role="img" aria-label="台中港防波堤內的育幼群"><rect width="240" height="110" fill="#cfe0ec"/><rect x="200" y="0" width="40" height="110" fill="#e8dccb"/><path d="M200 18H60V28H200ZM200 92H90V82H200Z" fill="#8a8a8a"/><g fill="#e9b9b0" stroke="#c98c84" stroke-width="3"><use href="#dph" transform="translate(96 44) scale(.34)"/><use href="#dph" transform="translate(136 62) scale(.34)"/></g><use href="#dph" transform="translate(150 42) scale(.22)" fill="#a7adb3" stroke="#7d858c" stroke-width="4"/><text x="30" y="60" font-size="11" fill="#224c6a" text-anchor="middle">港內</text></svg>`},
   {h:"育幼方式在改變",p:"從一母帶一子，變成多隻成體一起陪幼豚，提高存活機率。",s:[["蠻野與夥伴海上觀察",""]],
    img:`<svg viewBox="0 0 240 110" role="img" aria-label="從一隻母豚帶一隻幼豚，變成多隻成體陪伴幼豚"><rect width="240" height="110" fill="#cfe0ec"/><g fill="#e9b9b0" stroke="#c98c84" stroke-width="3"><use href="#dph" transform="translate(14 46) scale(.36)"/><use href="#dph" transform="translate(132 26) scale(.32)"/><use href="#dph" transform="translate(176 50) scale(.32)"/><use href="#dph" transform="translate(128 74) scale(.32)"/></g><g fill="#a7adb3" stroke="#7d858c" stroke-width="4"><use href="#dph" transform="translate(30 68) scale(.22)"/><use href="#dph" transform="translate(146 54) scale(.22)"/></g><path d="M86 58H112M104 52L112 58L104 64" stroke="#224c6a" stroke-width="2" fill="none"/><g font-size="11" fill="#224c6a" text-anchor="middle"><text x="40" y="104">過去</text><text x="172" y="104">現在</text></g></svg>`},
   {h:"彼此連結變弱",p:"族群分成北、中、南三群，往來變少；中群的年輕個體很少。",s:[["Bai 等 2025","https://doi.org/10.1002/aqc.70089"]],
    img:`<svg viewBox="0 0 240 110" role="img" aria-label="族群分成北中南三群，群間連結微弱"><g stroke="#6196b5" stroke-width="1.5" fill="none"><path d="M30 30L50 20L60 40L30 30M50 20L40 50"/><path d="M110 55L130 45L135 68L110 55"/><path d="M185 75L205 65L215 88L185 75M205 65L195 95L215 88"/></g><g stroke="#6196b5" stroke-dasharray="2 5" opacity=".7"><path d="M60 40L110 55M135 68L185 75"/></g><g fill="#224c6a"><circle cx="30" cy="30" r="5"/><circle cx="50" cy="20" r="5"/><circle cx="60" cy="40" r="5"/><circle cx="40" cy="50" r="5"/><circle cx="110" cy="55" r="5"/><circle cx="130" cy="45" r="5"/><circle cx="135" cy="68" r="5"/><circle cx="185" cy="75" r="5"/><circle cx="205" cy="65" r="5"/><circle cx="215" cy="88" r="5"/><circle cx="195" cy="95" r="5"/></g><g font-size="11" fill="#224c6a" text-anchor="middle"><text x="20" y="62">北</text><text x="122" y="88">中</text><text x="172" y="100">南</text></g></svg>`}
  ]
 },
 blocks:[{id:"advise",after:"threats",nav:"四項建議",kicker:"國際顧問團建言",title:"國際顧問團提出的四項建議",lede:"12.04，台灣白海豚保育國際顧問團在第八屆國際研討會後提出保育建言。與會學者後續也將提出正式保育建議書，並整理研討成果投稿學術期刊；協會將於公開建議書時說明本會立場與後續行動計畫，預計 2027 年初也將邀請漁業經濟領域專家來台，協助與漁民及相關各方溝通兼顧白海豚保育與漁民生計。",items:[
 {img:`<svg viewBox="0 0 160 80" role="img" aria-label="行政院統籌五個部會合作"><rect width="160" height="80" fill="#e3edf3"/><path d="M58 30L80 16L102 30Z" fill="#224c6a"/><rect x="60" y="30" width="40" height="4" fill="#224c6a"/><g fill="#6196b5"><rect x="63" y="36" width="5" height="18"/><rect x="72" y="36" width="5" height="18"/><rect x="83" y="36" width="5" height="18"/><rect x="92" y="36" width="5" height="18"/></g><rect x="58" y="54" width="44" height="5" fill="#224c6a"/><g stroke="#6196b5" stroke-width="1.4" stroke-dasharray="2 2"><path d="M58 44H30M102 44H130M70 60L44 70M90 60L116 70M80 60V70"/></g><g fill="#224c6a"><circle cx="24" cy="44" r="6"/><circle cx="136" cy="44" r="6"/><circle cx="40" cy="72" r="5"/><circle cx="120" cy="72" r="5"/><circle cx="80" cy="73" r="5"/></g></svg>`,h:"行政院統籌跨部會",p:"漁業署、海委會、勞動部、環境部、經濟部一起規劃，讓刺網退出棲地，也保障漁村生計。",s:[["中央社","https://www.cna.com.tw/news/aipl/202612040099.aspx"]]},
 {img:`<svg viewBox="0 0 160 80" role="img" aria-label="海面下由浮子與沉子撐開的刺網被收購，漁民改用替代漁具"><rect width="160" height="80" fill="#e3edf3"/><rect y="16" width="160" height="64" fill="#cfe0ea"/><path d="M0 16Q10 13 20 16T40 16T60 16T80 16T100 16T120 16T140 16T160 16" stroke="#6196b5" stroke-width="1.4" fill="none"/><path d="M10 16V4" stroke="#224c6a" stroke-width="1.4"/><path d="M10 4L18 7L10 10Z" fill="#224c6a"/><circle cx="10" cy="16" r="3" fill="#224c6a"/><path d="M10 19V24" stroke="#224c6a" stroke-width="1"/><g stroke="#224c6a" stroke-width=".8" opacity=".75"><path d="M10 24L66 24M10 30H66M10 36H66M10 42H66M10 48H66M10 54H66M10 60H66"/><path d="M14 24L14 66M20 24V66M26 24V66M32 24V66M38 24V66M44 24V66M50 24V66M56 24V66M62 24V66"/></g><path d="M10 24H66M10 66H66" stroke="#224c6a" stroke-width="1.8"/><g fill="#fefefe" stroke="#224c6a" stroke-width="1"><ellipse cx="16" cy="24" rx="3" ry="2"/><ellipse cx="28" cy="24" rx="3" ry="2"/><ellipse cx="40" cy="24" rx="3" ry="2"/><ellipse cx="52" cy="24" rx="3" ry="2"/><ellipse cx="64" cy="24" rx="3" ry="2"/></g><g fill="#224c6a"><rect x="14" y="65" width="4" height="3" rx="1"/><rect x="26" y="65" width="4" height="3" rx="1"/><rect x="38" y="65" width="4" height="3" rx="1"/><rect x="50" y="65" width="4" height="3" rx="1"/><rect x="62" y="65" width="4" height="3" rx="1"/></g><path d="M76 42H94M88 36L96 42L88 48" stroke="#224c6a" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M106 16H150L144 26H112Z" fill="#224c6a"/><rect x="118" y="8" width="10" height="8" fill="#6196b5"/><path d="M144 17L156 4" stroke="#224c6a" stroke-width="1.6" stroke-linecap="round"/><path d="M156 4V44" stroke="#224c6a" stroke-width=".8"/><path d="M156 44q0 4-3 4" stroke="#224c6a" stroke-width="1.2" fill="none"/><path d="M112 30V58" stroke="#224c6a" stroke-width=".8"/><path d="M104 58H120V70H104Z" fill="none" stroke="#224c6a" stroke-width="1.3"/><path d="M104 64H120M108 58V70M112 58V70M116 58V70" stroke="#224c6a" stroke-width=".7"/></svg>`,h:"收購刺網、協助轉型",p:"與漁民和漁業團體一起規劃收購，協助改用替代漁具、漁法，或轉向其他生計。",s:[["中央社","https://www.cna.com.tw/news/aipl/202612040099.aspx"]]},
 {img:`<svg viewBox="0 0 160 80" role="img" aria-label="2027 年 5 月啟動規劃，2028 年 7 月前全棲地禁用"><rect width="160" height="80" fill="#e3edf3"/><path d="M24 44H136" stroke="#6196b5" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="44" r="7" fill="#fefefe" stroke="#224c6a" stroke-width="2.4"/><circle cx="120" cy="44" r="9" fill="#224c6a"/><path d="M116 44l3 3 6-6" stroke="#fefefe" stroke-width="2" fill="none" stroke-linecap="round"/><g font-size="11" fill="#224c6a" text-anchor="middle" font-weight="700"><text x="40" y="27">2027.5</text><text x="120" y="27">2028.7</text></g><g font-size="9" fill="#224c6a" text-anchor="middle"><text x="40" y="67">啟動規劃</text><text x="120" y="67">全棲地禁用</text></g></svg>`,h:"訂定刺網禁用時程",p:"最遲 2027 年 5 月啟動禁用規劃，2028 年 7 月前在白海豚全棲地範圍實施。",s:[["中央社","https://www.cna.com.tw/news/aipl/202612040099.aspx"]]},
 {img:`<svg viewBox="0 0 160 80" role="img" aria-label="補償基金照顧漁業所有人、船員與家屬"><rect width="160" height="80" fill="#e3edf3"/><g fill="#6196b5" stroke="#224c6a" stroke-width="1.2"><ellipse cx="42" cy="58" rx="20" ry="6"/><ellipse cx="42" cy="50" rx="20" ry="6"/><ellipse cx="42" cy="42" rx="20" ry="6"/><ellipse cx="42" cy="34" rx="20" ry="6"/></g><path d="M70 44H84M78 38L86 44L78 50" stroke="#224c6a" stroke-width="2.4" fill="none" stroke-linecap="round"/><g fill="#224c6a"><circle cx="104" cy="30" r="7"/><path d="M93 62Q93 42 104 42Q115 42 115 62Z"/><circle cx="126" cy="34" r="6"/><path d="M117 62Q117 45 126 45Q135 45 135 62Z"/><circle cx="144" cy="42" r="4.5"/><path d="M137 62Q137 50 144 50Q151 50 151 62Z"/></g></svg>`,h:"設立補償基金",p:"獨立、透明管理，引入公私部門資金，補償刺網漁業的所有人、經營者、船員與家屬，並提供退休、職訓與就業支持。",s:[["中央社","https://www.cna.com.tw/news/aipl/202612040099.aspx"]]}
]},
{id:"statement",after:"threats",nav:"聯合聲明",deckRatio:"4/5",kicker:"懶人包",title:"法規及環評對海洋保護區的開發管制聯合聲明",lede:"台中燃氣港外擴建位在白海豚重要棲息環境，環團逐一回應中油提出的減輕措施，說明為何無法真正避免重大生態衝擊。",deck:[["dolphin-statement/1.jpg","海洋保護區開發管制不能再被忽視：台中燃氣港外擴建於白海豚重要棲息環境，中油減輕措施無法真正避免重大生態衝擊；環評會前未提供會議資料或簡報、現場未提供紙本，違背環評「充分揭露、有效參與」基本原則"],["dolphin-statement/2.jpg","中油聲明措施：遵循相關規範、劃設警戒區並派員監看、距打樁作業處 750 公尺範圍內進行水下噪音監測、噪音不得超過水下聲曝值 160 分貝"],["dolphin-statement/3.jpg","環團聯合回應：相關規範適用條件未被檢視、鯨豚觀察員無法避免棲地衝擊、750 公尺處噪音監測距離缺乏科學依據、160 分貝標準並非為白海豚制定"],["dolphin-statement/4.jpg","「遵循規範」僅具形式：未檢視規範適用條件與範圍、未說明是否適用白海豚棲地；海洋保護區與水下噪音管制法規仍未完備，多數規範僅屬參考指引"],["dolphin-statement/5.jpg","觀察員制度運作條件不相符：制度前提是開闊離岸水域、可接受折損約 5–10%；白海豚活動於近岸淺水、已瀕臨絕種，幾乎沒有可承受折損空間。填海造地使棲地減少，打樁施工使水下噪音增加"],["dolphin-statement/6.jpg","監測距離不適用白海豚：白海豚活動於近岸水深 30 公尺以內，監測距離需建立在聽力受損閾值與噪音影響距離資料上；目前白海豚聽力研究有限，無證據顯示 750 公尺足以觀察到影響"],["dolphin-statement/7.jpg","離岸風場條件不適用台中港棲地：160 分貝出自德國離岸風場的港灣鼠海豚研究，用於推估退避距離與返回時間，不等於聽力安全值或白海豚保護標準；研究用途、對象及場域均無法類比本案"],["dolphin-statement/8.jpg","海洋保護區開發管制應與時俱進：歐盟 MSFD 原則包括優先避免棲地位移、脈衝噪音短期暴露 ≤20%、長期 ≤10%，小型鯨豚行為改變閾值約 130–140 dB；呼籲從源頭審慎評估、法規適用須符合條件、瀕危物種保護應優先於開發便利"]]}],
 threatsKicker:"白海豚面臨什麼",
 threatsFigCap:"示意圖，非實際比例。白海豚與漁網、船隻位置皆為示意。威脅分類參考海洋保育署，海保署另將「食源減少」列為一項。",
 threatsFig:`<svg viewBox="0 0 900 360" role="img" aria-label="台灣西海岸近岸剖面示意：白海豚育幼群生活在水深 25 公尺內的淺海，周圍有填海工程、漁網、污染排放、淡水減少與船隻噪音五種威脅">
<defs><path id="dph" d="M0 10C2 8 8 7 14 7C18 7 20 2 28 0C36-2 42-3 46-3C48-4 50-6 52-6L56-14C58-15 61-13 62-10L64-4C74-1 84 4 92 9L104 3C106 3 106 5 105 6L99 10L105 15C106 17 104 18 102 17L92 13C80 20 60 24 44 23L40 30C38 32 34 32 33 29L34 22C24 20 18 16 14 13C8 12 3 12 0 10ZM2 10.5L15 11"/>
<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe0ec"/><stop offset="1" stop-color="#a9c6da"/></linearGradient></defs>
<path d="M0 120H720V118C450 200 200 300 0 340Z" fill="url(#sea)"/>
<rect x="610" y="106" width="110" height="50" fill="#c9a27e"/>
<path d="M0 340C200 300 450 200 720 118H900V360H0Z" fill="#e8dccb"/>
<path d="M720 104H900V120H720Z" fill="#b8946c"/><path d="M820 104L900 58V104Z" fill="#9aa76a"/>
<path d="M0 120H720" stroke="#224c6a" stroke-width="1.5"/>
<rect x="602" y="102" width="10" height="54" fill="#8a8a8a"/>
<path d="M670 106V48M670 50H618M624 50V70" stroke="#5c4a3a" stroke-width="3" fill="none"/>
<path d="M770 104V114H612" stroke="#6d5a48" stroke-width="4" fill="none"/>
<rect x="756" y="72" width="50" height="32" fill="#7e6a58"/><rect x="790" y="52" width="9" height="20" fill="#7e6a58"/>
<ellipse cx="578" cy="128" rx="30" ry="12" fill="#7b5b3c" opacity=".35"/><ellipse cx="552" cy="138" rx="18" ry="8" fill="#7b5b3c" opacity=".25"/>
<rect x="846" y="82" width="10" height="22" fill="#8a8a8a"/><path d="M856 86L880 72V104H856Z" fill="#6196b5"/>
<path d="M846 102H722" stroke="#6196b5" stroke-width="2" stroke-dasharray="3 5"/>
<path d="M110 112H230L220 126H122Z" fill="#3d4f5c"/><rect x="190" y="96" width="26" height="16" fill="#3d4f5c"/>
<g fill="none" stroke="#224c6a" stroke-width="1.5" stroke-dasharray="4 4" opacity=".7"><path d="M112 128A18 18 0 0 0 148 128"/><path d="M96 128A34 34 0 0 0 164 128"/><path d="M80 128A50 50 0 0 0 180 128"/></g>
<g stroke="#5f707a" stroke-width=".8" opacity=".8"><path d="M270 121H340M270 205H340"/><path d="M270 121V205M280 121V205M290 121V205M300 121V205M310 121V205M320 121V205M330 121V205M340 121V205"/><path d="M270 133H340M270 145H340M270 157H340M270 169H340M270 181H340M270 193H340"/></g>
<g fill="#f2c94c"><circle cx="275" cy="120" r="3.5"/><circle cx="295" cy="120" r="3.5"/><circle cx="315" cy="120" r="3.5"/><circle cx="335" cy="120" r="3.5"/></g>
<g fill="#e9b9b0" stroke="#c98c84" stroke-width="1.6"><use href="#dph" transform="translate(380 135) scale(.6)"/><use href="#dph" transform="translate(420 160) scale(.56)"/></g>
<use href="#dph" transform="translate(454 140) scale(.36)" fill="#a7adb3" stroke="#7d858c" stroke-width="2.4"/>
<text x="435" y="194" font-size="13" fill="#224c6a" text-anchor="middle">育幼群（灰色為幼豚，示意）</text>
<path d="M130 120V306" stroke="#224c6a" stroke-dasharray="2 4"/><text x="136" y="298" font-size="12" fill="#224c6a">水深 25 m</text>
<text x="430" y="320" font-size="14" fill="#224c6a" text-anchor="middle" font-weight="700">白海豚主要活動：離岸約 3 公里內、水深多在 25 公尺內</text>
<path d="M140 330H716" stroke="#224c6a" stroke-width="1.2"/><path d="M140 325V335M716 325V335" stroke="#224c6a" stroke-width="1.2"/>
<text x="14" y="28" font-size="13" fill="#224c6a">← 台灣海峽（西）</text><text x="886" y="28" font-size="13" fill="#5c4a3a" text-anchor="end">台灣西海岸（東）→</text>
<text x="10" y="114" font-size="11" fill="#224c6a">海面</text>
<g font-size="14" font-weight="700"><g fill="#224c6a"><circle cx="665" cy="30" r="13"/><circle cx="305" cy="224" r="13"/><circle cx="560" cy="166" r="13"/><circle cx="862" cy="140" r="13"/><circle cx="170" cy="70" r="13"/></g>
<g fill="#fefefe" text-anchor="middle"><text x="665" y="35">1</text><text x="305" y="229">2</text><text x="560" y="171">3</text><text x="862" y="145">4</text><text x="170" y="75">5</text></g>
<g fill="#224c6a"><text x="648" y="35" text-anchor="end">填海造陸・港口工程</text><text x="322" y="229">漁網混獲</text><text x="577" y="171">污染排放</text><text x="845" y="145" text-anchor="end">淡水減少</text><text x="187" y="75">船隻・水下噪音</text></g></g>
</svg>`,
 threatsTitle:"台灣白海豚的五大威脅",
 threats:[
  ["棲地劣化或消失","填海造陸、港口與海岸開發工程，壓縮或破壞近岸與河口棲息環境。"],
  ["漁業傷害與混獲","流刺網、定置網等漁具誤纏或混獲，常造成白海豚受傷甚至死亡。"],
  ["海洋污染","工業廢水、重金屬與污染物排入海洋，經食物鏈累積並影響健康與免疫。"],
  ["淡水注入量減少","上游水庫與水利工程攔截淡水，降低河口營養鹽與生態系生產力，進而影響食物來源。"],
  ["水下噪音與海上活動","船隻航行、海事工程與打樁噪音，干擾白海豚的聲納溝通、覓食與活動空間。"]
 ],
 stageTitle:"保育走到哪裡",
 stages:["發現","正名・極危","重要棲息環境","當事人適格","棲地零損失"],stage:4,
 askTitle:"白海豚重要棲息環境零損失",
 asks:[
  "台中港南填方區填海造陸工程立即停工，依法補做環評，並進行白海豚重要棲息環境開發利用審查。",
  "環境部依環評法對規避環評的開發單位開罰；海洋不該是營建廢土的最終去處，停止以廢土填海。",
  "台中港擴建、第二與第五天然氣接收站等開發，不應再侵害白海豚重要棲息環境。",
  "監察院徹查交通部、台灣港務公司、台中港務分公司、環境部、海委會、海保署、內政部國土署和臺中市政府，追究失職責任。"
 ],
 askSrc:[["08.26 新聞稿","2614"],["07.14 新聞稿","2607"],["07.16 新聞稿","2608"],["08.31 新聞稿","2615"]],
 extraSrc:"台灣媽祖魚保育聯盟、台灣動物平權促進會、公視《我們的島》、IUCN 鯨豚專家小組、Aquatic Conservation 期刊、海洋委員會海洋保育署、環境資訊中心、工商時報",
 tl:[
  {d:"2003/07",k:"背景",big:1,t:"研究團隊公布：台灣西海岸有一群獨立的白海豚族群",p:"國立海洋生物博物館特約研究員王愈超團隊 2002–2003 年海上調查，在竹南到北港溪口一帶發現白海豚，估計不超過 200 隻，與香港、中國族群不同。",pr:"https://twsousa.blogspot.com/2003/08/?m=0",prl:"報導"},
  {d:"2007/01",k:"背景",big:1,t:"台灣媽祖魚保育聯盟成立，蠻野是六個發起團體之一",p:"以民間力量推動白海豚保育：培訓解說種籽、監督政府保育政策、支持獨立科學研究。",pr:"https://sites.google.com/view/twsousa/%E9%97%9C%E6%96%BC%E6%88%91%E5%80%91/%E5%AA%BD%E7%A5%96%E9%AD%9A%E6%88%90%E7%AB%8B%E6%BA%90%E8%B5%B7",prl:"媽祖魚聯盟"},
  {d:"2008",k:"新聞稿・聲明",t:"環保團體到行政院陳情，要求劃設白海豚重要棲息環境",pr:"http://twsousa.blogspot.com/2015/05/",prl:"媽祖魚聯盟"},
  {d:"2008/08/13",k:"背景",t:"國際自然保護聯盟（IUCN）將台灣白海豚列為「極度瀕危」",pr:"http://twsousa.blogspot.com/2015/05/",prl:"媽祖魚聯盟"},
  {d:"2011/04",k:"背景",big:1,t:"國光石化撤案，白海豚棲地暫時保住",p:"同月水利署也宣布大度攔河堰「不排除不興建」，攔截河口淡水的威脅暫緩。",pr:"https://www.e-info.org.tw/node/66348",prl:"報導"},
  {d:"2012",k:"現勘・行動",t:"保育團體發起凱道集會，之後籌設白海豚媽祖廟、參加媽祖遶境",p:"用在地信仰讓更多人認識「媽祖魚」，並呼籲成立海洋保育署。",pr:"http://twsousa.blogspot.com/2015/05/",prl:"媽祖魚聯盟"},
  {d:"2014/04/21",k:"背景",t:"農委會預告白海豚重要棲息環境，因爭議未能正式公告",pr:"https://www.oca.gov.tw/ch/home.jsp?id=14&parentpath=0&mcustomize=news_view.jsp&dataserno=202008310003",prl:"海保署"},
  {d:"2015/05/29",k:"記者會",big:1,t:"「台灣第一個鯨豚類新亞種──台灣白海豚」記者會",p:"科學研究確認台灣白海豚是獨立亞種（Sousa chinensis taiwanensis）。蠻野理事長文魯彬出席，呼籲降低五大威脅、加速劃設重要棲息環境。",pr:"http://twsousa.blogspot.com/2015/05/",prl:"媽祖魚聯盟"},
  {d:"2017/10/03",k:"記者會",t:"世界動物日，白海豚為海洋眾生請命",p:"到行政院陳情：海洋保育的腳步，要跟上海洋開發的進度。",pr:"1358"},
  {d:"2020/08/31",k:"背景",big:1,t:"海委會公告「中華白海豚野生動物重要棲息環境」，09.01 生效",p:"面積 763 平方公里，涵蓋苗栗、台中、彰化、雲林海域。區內開發須擇影響最少的方式，不得破壞原有生態功能。",pr:"https://www.oca.gov.tw/ch/home.jsp?id=14&parentpath=0&mcustomize=news_view.jsp&dataserno=202008310003",prl:"海保署"},
  {d:"2021",k:"現勘・行動",t:"與海保署合作白海豚陸地觀測，漁民加入目擊回報",p:"漁民從過去擔心保育影響生計，到成為回報白海豚目擊的保育夥伴。",pr:"https://www.ctee.com.tw/news/20231031701509-431401",prl:"報導"},
  {d:"2022",k:"背景",t:"台中港南填方區的開放海域被畫成「既有防波堤內」，填海免環評",p:"台中港務分公司聯手交通部，把南填方區預定地的開放海域認定為「既有防波堤內」，前環保署據此判定免環評。",pr:"2607",prl:"見新聞稿"},
  {d:"2025/04/08",k:"開庭・判決",big:1,t:"法院首度肯認：公民團體可以為台灣白海豚提告",p:"臺北高等行政法院 111 年度訴字第 867 號判決，肯認長期投入保育且參與審查程序的公民團體具「當事人適格」，可為台灣白海豚提起行政訴訟。判決採「野生動物如同兒童，應受監護與代理」的觀點，由長期守護牠們的人代為主張權益。",pr:"2517",prl:"見蠻野回顧"},
  {d:"2026/01/16",k:"記者會",t:"反台中港擴建記者會"},
  {d:"2026/01/27",k:"記者會",t:"反台中港擴建記者會（台中市政府）"},
  {d:"2026/02/27",k:"記者會",t:"【中油又將擴建！威脅白海豚棲地！】記者會"},
  {d:"2026/02/27",k:"審查",t:"台中廠港外擴建（四期）計畫影響說明會"},
  {d:"2026/03/06",k:"記者會",t:"台中港填海造陸危害白海豚"},
  {d:"2026/04/07",k:"新聞稿・聲明",t:"共同聲明｜海洋不應是土方的最終去處！",pr:"2562"},
  {d:"2026/06/16",k:"記者會",t:"交通部畫虛線護航 台中港開放海域變防波堤內？！",p:"與立委陳昭姿、台中市議員吳佩芸共同揭露：行政院自訂收容土石方作業要點，讓中部五縣市營建廢土進台中港填海。",pr:"2592"},
  {d:"2026/06/29",k:"記者會",t:"犧牲藻礁後 再犧牲白海豚？",p:"中油「通霄至大潭第二條海底輸氣管線」環評：鯨豚調查違反「相鄰兩季應間隔 45 天」的規範。",pr:"2601"},
  {d:"2026/07/01",k:"現勘・行動",t:"白海豚的家還剩多少？台中港擴建工程海上踏查",p:"與夥伴團體邀媒體登船，直擊填海造陸與外廓堤開發現場。",pr:"2603"},
  {d:"2026/07/14",k:"法律行動",big:1,t:"台中港白海豚棲地違法填海 南填方區應環評而未環評",p:"到環境部前依環評法提出公民告知書，要求立即開罰、勒令停工。",pr:"2607"},
  {d:"2026/07/16",k:"法律行動",t:"臺中港規避環評違法填海 還要倒廢土",p:"到監察院陳情，要求徹查八個行政機關。",pr:"2608"},
  {d:"2026/07/23",k:"記者會",t:"守護白海豚棲地 禁止廢土填海記者會"},
  {d:"2026/08/26",k:"記者會",t:"搶救白海豚！南填方區立即停工、補做環評",pr:"2614"},
  {d:"2026/08/31",k:"新聞稿・聲明",t:"廢土填海非解方 守護海洋迎新生",p:"帶著 3.2 萬人的「搶救白海豚」連署到行政院。",pr:"2615"},
  {d:"2026/09/16",k:"法律行動",big:1,t:"環團提告環境部 聲請台中港南填方區停工",pr:"2621"},
  {d:"2026/10/19",k:"記者會",t:"通霄海域七條海管！化整為零 不做政策環評？",p:"中油的白海豚調查航跡竟然「開上陸地」，調查有效性遭嚴重質疑。",pr:"2629"},
  {d:"2026/11/06",k:"記者會",t:"台灣西海岸破壞記者會"},
  {d:"2026/11",k:"現勘・行動",t:"七趟漁港發放漁民獎勵金",p:"安平、麗水、鹿港、福興、梧棲、台西、台中港。獎勵金鼓勵漁民回報白海豚目擊，讓漁民成為保育夥伴。"},
  {d:"2026/11/16",k:"推廣",t:"海洋保育面面觀 IN 高雄「關於站在海邊看白海豚的那些事」"},
  {d:"2026/11/30",k:"推廣",t:"2026 第 8 屆台灣漁民福祉與白海豚復育國際研討會",p:"台灣媽祖魚保育聯盟、蠻野與臺灣白海豚國際顧問團共同舉辦，邀請 9 位國際鯨豚保育學者來台。",pr:"https://www.oac.gov.tw/ch/home.jsp?id=661&parentpath=0,6&mcustomize=news_view.jsp&dataserno=202611300002",prl:"海委會"},
  {d:"2026/12/04",k:"記者會",big:1,t:"第八屆白海豚保育國際研討會：國際顧問團保育建言記者會",p:"系列會議 11.30 至 12.04 在臺北、鹿港、雲林舉行，來自 7 國的專家研擬刺網收購方案架構，顧問團在立法院提出四項建議。與會學者後續將提出正式保育建議書並整理成果投稿學術期刊，協會將於公開時說明立場與後續行動計畫；另預計 2027 年初邀請漁業經濟領域專家來台，協助與漁民及各方溝通如何在保育白海豚的同時兼顧漁民生計。",pr:"https://www.cna.com.tw/news/aipl/202612040099.aspx",prl:"中央社",inIssue:false}
 ],
 cta:"讓更多人聽見白海豚"
});
PJ.push({
 id:"erlin",
 title:"二林精機・守住台糖農地",
 h1:"發霉的環評，<br><em>不該換走農地</em>",
 sub:"彰化縣政府推動的二林精密機械產業園區，開發面積約 352 公頃，主要是台糖農地。環評拖了十多年，資料早已過時；隔壁的中科二林園區有 344 公頃產業用地，進駐率只有約三成。",
 now:"環評大會決議補正後再審",
 issues:[],
 facts:[
  {n:"352",u:"公頃",l:"開發面積，主要為台糖農地"},
  {n:"12",u:"年",l:"環評歷時（自民國 103 年起）"},
  {n:"31.3",u:"%",l:"隔壁中科二林園區出租率"},
  {n:"6:5",u:"",l:"09.09 環評大會記名表決結果"}
 ],
 stages:["倡議","專案小組","環評大會","審查結論"],stage:2,
 askTitle:"守住二林台糖農地",
 asks:[
  "環評大會應否決二林精機產業園區開發案。",
  "先活化既有閒置工業用地：中科二林園區進駐率達七成、重新確認產業需求後，才有資格討論二林精機。",
  "在極端氣候與糧食供應鏈風險下，保留大面積、完整且由國家掌握的農地。",
  "產業需求、水電供應、污染與健康風險，應以 2026 年最新資料重新檢驗，退回專案小組重審。",
  "廢水不應排入彰濱海域，衝擊僅存約 48 隻的台灣白海豚。"
 ],
 askSrc:[["09.09 新聞稿","2619"],["09.09 書面意見","2620"]],
 tl:[
  {d:"2014",k:"背景",t:"彰化縣政府推動二林精機產業園區（民國 103 年）",pr:"2619",prl:"見新聞稿"},
  {d:"2020",k:"背景",t:"第 5 次專案小組審查",p:"之後環評大會停了超過五年；農業部堅持應等中科二林基地進駐率超過七成。",pr:"2619",prl:"見新聞稿"},
  {d:"2026/09/09",k:"記者會",big:1,t:"二林精機環評過時 12 年 拒絕二林農地變工業區",p:"與彰化縣環境保護聯盟、環境權保障基金會、彰化青農等在環境部前抗議。",pr:"2619"},
  {d:"2026/09/09",k:"審查",t:"環評大會第 54 次會議書面意見",p:"蔡雅瀅律師：環評審查的是現在與未來，不是替十多年前的預測蓋章。",pr:"2620",prl:"書面意見"},
  {d:"2026/09/09",k:"審查",big:1,t:"環評大會記名表決 6 比 5，決議「補正後提大會再審」",p:"開發單位須在 12.31 前補正，待委員確認後再提環評大會。",pr:"https://money.udn.com/money/story/7307/9744847",prl:"報導"}
 ],
 extraSrc:"經濟日報環評結果報導",
 cta:"農地一旦蓋廠，就回不去了"
});
PJ.push({
 id:"kehe",
 title:"協和電廠・反協和四接",
 h1:"先除役、後整治<br><em>拒絕協和四接</em>",
 sub:"原訂 2024 年 12 月除役的基隆協和電廠，長年燃燒重油造成嚴重土壤污染，2025 年 9 月被公告為土壤污染整治場址。台電卻想「先拆後建」，在整治完成前推進協和四接，海事工程位在基隆水產動植物保育區與一級海岸保護區。",
 now:"四接訴訟進行中；12.15 發布 CREA 協和燃氣機組健康成本報告",
 issues:["2026-10"],tracks:false,
 extraSrc:"能源與清潔空氣研究中心（CREA）《該被淘汰了：臺灣協和電廠新建燃氣機組的健康與經濟成本》研究報告（2026.12，中文版 posts/2644、英文版 en/posts/2645）",
 facts:[
  {n:"680",u:"人",l:"預估協和兩部燃氣機組 30 年運轉期造成之過早死亡"},
  {n:"1,190",u:"億元",l:"預估健康經濟成本（約 38 億美元，不含氣候與海洋損失）"},
  {n:"260",u:"例",l:"預估新增兒童氣喘病例（另有 10.1 萬天工作缺勤）"},
  {n:"0.22",u:"元/度",l:"換算發電量之未計入外部健康成本（2032–2068 年）"}
 ],
 stages:["倡議","環評","訴訟","判決"],stage:2,
 blocks:[
  {id:"crea-health",nav:"健康成本",kicker:"健康成本評估",title:"新建燃氣機組的健康與經濟代價",lede:"2026 年 12 月 15 日，台灣蠻野心足生態協會與獨立研究機構能源與清潔空氣研究中心（CREA）在立法院發表《該被淘汰了：臺灣協和電廠新建燃氣機組的健康與經濟成本》報告，針對台電規劃新增的兩部 1,300 MW 複循環燃氣機組（依審計報告預計分別於 2032 年 1 月與 2038 年 8 月商轉，各運轉 30 年、評估期間 2032–2068 年），依協和四接環評年排放量（NOₓ 872.2 噸、SOₓ 242.7 噸、PM 106.2 噸）以 WRF v4.2.2 與 CALPUFF v7 模式進行空氣污染健康影響評估。",items:[
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="CREA 評估協和兩部燃氣機組 2032 至 2068 年運轉期間，預估造成 680 人過早死亡、260 例新增兒童氣喘病例、120 人次氣喘急診就醫，以及 25 例早產與 29 例低出生體重嬰兒。">
  <rect width="320" height="180" fill="#fefefe"/>
  <rect x="8" y="10" width="134" height="160" rx="10" fill="#f6f1e3" stroke="#a24c27" stroke-width="1.6"/>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif">
    <text x="75" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#a24c27">2032–2068 累積推估</text>
    <text x="75" y="84" text-anchor="middle" font-family="'Noto Serif TC','Songti TC',serif" font-size="38" font-weight="900" fill="#a24c27">680</text>
    <text x="75" y="108" text-anchor="middle" font-size="13.5" font-weight="700" fill="#572e10">人過早死亡</text>
    <rect x="20" y="124" width="110" height="32" rx="6" fill="#fefefe"/>
    <text x="75" y="139" text-anchor="middle" font-size="10.5" fill="#79641d">95% 信賴區間</text>
    <text x="75" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#572e10">370 至 1,320 人</text>
    <rect x="152" y="10" width="160" height="48" rx="8" fill="#f6f1e3"/>
    <text x="164" y="30" font-size="15" font-weight="700" fill="#79641d">260 例</text>
    <text x="164" y="48" font-size="11" fill="#572e10">新增兒童氣喘（60–600 例）</text>
    <rect x="152" y="66" width="160" height="48" rx="8" fill="#f6f1e3"/>
    <text x="164" y="86" font-size="15" font-weight="700" fill="#79641d">120 人次</text>
    <text x="164" y="104" font-size="11" fill="#572e10">氣喘急診就醫（70–160 人次）</text>
    <rect x="152" y="122" width="160" height="48" rx="8" fill="#f6f1e3"/>
    <text x="164" y="142" font-size="15" font-weight="700" fill="#79641d">25 / 29 例</text>
    <text x="164" y="160" font-size="11" fill="#572e10">早產 / 低出生體重嬰兒</text>
  </g>
</svg>`,h:"680 人早逝與跨世代健康風險",p:"化石氣（俗稱天然氣）燃燒仍會排放 NOₓ、SO₂、PM₂.₅、超細微粒、多環芳香烴（PAHs）與重金屬；桃園燃氣電廠周邊實測更指出電廠貢獻高達 32% 的 PAHs。CREA 推估協和新建兩部燃氣機組將造成 680 人過早死亡（兩機組全載年均約 23 人）、13,000 人年生命損失（YLL）、260 例新增兒童氣喘、120 人次氣喘急診、25 例早產與 29 例低出生體重嬰兒，並增加慢性阻塞性肺病（120 YLD）、糖尿病（240 YLD）與中風（250 YLD）等長期失能負擔。",s:[["CREA 中文報告","https://www.wildatheart.org.tw/posts/2644"],["CREA Report (EN)","https://www.wildatheart.org.tw/en/posts/2645"],["12.15 新聞稿","https://www.wildatheart.org.tw/posts/2646"]]},
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="預估健康經濟成本達 38 億美元（新臺幣 1,190 億元）與 101,000 天工作缺勤；且未納入氣候損害、甲烷洩漏與海洋生態衝擊。">
  <rect width="320" height="180" fill="#fefefe"/>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif">
    <rect x="8" y="10" width="304" height="78" rx="10" fill="#f6f1e3"/>
    <text x="160" y="30" text-anchor="middle" font-size="11.5" font-weight="700" fill="#79641d">健康相關經濟成本推估</text>
    <text x="160" y="61" text-anchor="middle" font-family="'Noto Serif TC','Songti TC',serif" font-size="23" font-weight="900" fill="#572e10">38 億美元・1,190 億新臺幣</text>
    <text x="160" y="79" text-anchor="middle" font-size="10.5" fill="#79641d">信賴區間：20 億–73 億美元（新臺幣 640 億–2,300 億元）</text>
    <rect x="8" y="96" width="146" height="74" rx="8" fill="#fefefe" stroke="#c2a952" stroke-width="1.5"/>
    <text x="81" y="122" text-anchor="middle" font-size="19" font-weight="700" fill="#79641d">101,000 天</text>
    <text x="81" y="142" text-anchor="middle" font-size="11.5" font-weight="700" fill="#572e10">工作缺勤</text>
    <text x="81" y="159" text-anchor="middle" font-size="10" fill="#79641d">（86,000–116,000 天）</text>
    <rect x="166" y="96" width="146" height="74" rx="8" fill="#fefefe" stroke="#a24c27" stroke-width="1.5" stroke-dasharray="4 3"/>
    <text x="239" y="120" text-anchor="middle" font-size="12" font-weight="700" fill="#a24c27">尚有以下成本未計入</text>
    <text x="239" y="140" text-anchor="middle" font-size="11" fill="#572e10">氣候損害・甲烷洩漏</text>
    <text x="239" y="157" text-anchor="middle" font-size="11" fill="#572e10">上游供應鏈・海洋生態衝擊</text>
  </g>
</svg>`,h:"健康經濟成本 1,190 億元（每度電 0.22 元）",p:"綜合疾病、早逝與 101,000 天工作缺勤，整個評估期間健康經濟損失高達 38 億美元（新臺幣 1,190 億元）；換算兩機組 80% 容量因數發電量，相當於每度電高達新臺幣 0.22 元（0.12–0.42 元）未計入電價的外部健康成本。在臺灣 2030 NDC 情境下，新建燃氣發電成本亦達每度 6.47 元，約為太陽光電（3.24 元）與風電（2.93 元）的兩倍；且本評估尚未計入氣候損害、甲烷洩漏、上游液化與海運排放及海洋生態衝擊。",s:[["CREA 中文報告","https://www.wildatheart.org.tw/posts/2644"],["CREA Report (EN)","https://www.wildatheart.org.tw/en/posts/2645"],["12.15 新聞稿","https://www.wildatheart.org.tw/posts/2646"]]},
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="基隆市 2015 至 2025 年肺癌死亡率為每十萬人 23.6，全台唯一不降反升；經濟部規劃 2026 至 2035 年全台新增燃氣 25,980 MW，相當於約 10 個協和更新案，民間要求即刻啟動整體政策環評。">
  <rect width="320" height="180" fill="#fefefe"/>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif">
    <rect x="8" y="10" width="146" height="160" rx="10" fill="#f6f1e3"/>
    <text x="81" y="32" text-anchor="middle" font-size="11.5" font-weight="700" fill="#572e10">基隆百年 5 座電廠</text>
    <text x="81" y="72" text-anchor="middle" font-family="'Noto Serif TC','Songti TC',serif" font-size="30" font-weight="900" fill="#a24c27">23.6</text>
    <text x="81" y="90" text-anchor="middle" font-size="10.5" fill="#79641d">肺癌死亡率（每十萬人）</text>
    <rect x="18" y="106" width="126" height="52" rx="6" fill="#fefefe"/>
    <text x="81" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#572e10">2015–2025</text>
    <text x="81" y="146" text-anchor="middle" font-size="11" fill="#a24c27">全台唯一不降反升縣市</text>
    <rect x="166" y="10" width="146" height="160" rx="10" fill="#f6f1e3"/>
    <text x="239" y="32" text-anchor="middle" font-size="11.5" font-weight="700" fill="#572e10">2026–2035 新增燃氣</text>
    <text x="239" y="72" text-anchor="middle" font-family="'Noto Serif TC','Songti TC',serif" font-size="25" font-weight="900" fill="#79641d">25,980 MW</text>
    <text x="239" y="92" text-anchor="middle" font-size="11" fill="#572e10">約 10 個協和更新案</text>
    <rect x="176" y="114" width="126" height="44" rx="8" fill="#79641d"/>
    <text x="239" y="134" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fefefe">將健康納入能源決策</text>
    <text x="239" y="149" text-anchor="middle" font-size="10.5" fill="#f1ebd8">即刻啟動燃氣政策環評</text>
  </g>
</svg>`,h:"停止化石氣擴張，啟動政策環評",p:"基隆百年來承擔五座電廠環境成本，肺癌死亡率 2015–2025 年全台唯一不降反升（每十萬人 23.6）；經濟部又規劃 2026–2035 年新增燃氣 25,980 MW。我們要求依《氣候變遷因應法》第 5 條第 3 項第 2 款逐步降低化石燃料依賴、將健康納入能源決策並即刻啟動新增燃氣「政策環評」，改以節能、儲能、電網與再生能源替代；即使電廠獲准興建，操作許可亦應要求達到最低可行排放並公開正常運轉及起停機期間的即時監測數據。",s:[["CREA 中文報告","https://www.wildatheart.org.tw/posts/2644"],["CREA Report (EN)","https://www.wildatheart.org.tw/en/posts/2645"],["12.15 新聞稿","https://www.wildatheart.org.tw/posts/2646"]]}
  ]}
 ],
 askTitle:"先除役、後整治、放棄四接",
 asks:[
  {h:"拒絕邊營運邊拆的偷吃步開發",
   p:"反對台電以「應變必要措施計畫」偷吃步趕工開發，邊營運邊拆建物，置勞工與周邊社區於公安風險中。",
   img:`<svg viewBox="0 0 240 110" role="img" aria-label="邊營運排放廢氣邊拆除廠房的施工與社區公安風險示意圖"><rect width="240" height="110" fill="#f9f4df"/><rect y="88" width="240" height="22" fill="#e6d7a8"/><g fill="#79641d"><rect x="28" y="34" width="14" height="54"/><rect x="52" y="48" width="38" height="40"/><path d="M52 48l19-12 19 12z"/></g><path d="M35 28c6-9 18-10 26-5c9-4 18 1 22 7" fill="none" stroke="#8c7666" stroke-width="3.5" stroke-linecap="round"/><g fill="#c2a952"><rect x="96" y="60" width="26" height="28"/><path d="M96 60l13 8 13-8z" fill="#f9f4df"/></g><g stroke="#79641d" stroke-width="2" stroke-dasharray="4 3"><line x1="128" y1="22" x2="128" y2="88"/></g><g fill="#a24c27"><circle cx="152" cy="54" r="20" fill="none" stroke="#a24c27" stroke-width="3"/><line x1="138" y1="68" x2="166" y2="40" stroke="#a24c27" stroke-width="3"/></g><g fill="#572e10"><path d="M186 88V64l14-10 14 10v24z"/><rect x="195" y="74" width="10" height="14" fill="#f9f4df"/></g></svg>`},
  {h:"全廠土污完整調查與廢清法稽查",
   p:"基隆市政府立即補充稽查協和電廠違反廢棄物清理法的情形，並完整調查包含 3、4 號機在內的全廠土壤污染。",
   img:`<svg viewBox="0 0 240 110" role="img" aria-label="協和電廠四座鍋爐下方廢棄物與全廠土壤污染調查示意圖"><rect width="240" height="110" fill="#f9f4df"/><rect y="58" width="240" height="52" fill="#e6d7a8"/><path d="M0 78q40-6 80 2t80-2 80 2v30H0z" fill="#cbb578"/><g fill="#79641d"><rect x="22" y="24" width="34" height="34" rx="3"/><rect x="68" y="24" width="34" height="34" rx="3"/><rect x="114" y="24" width="34" height="34" rx="3"/><rect x="160" y="24" width="34" height="34" rx="3"/></g><g fill="#fefefe" font-size="12" font-weight="700" text-anchor="middle"><text x="39" y="45">1</text><text x="85" y="45">2</text><text x="131" y="45">3</text><text x="177" y="45">4</text></g><g fill="#572e10" opacity=".82"><ellipse cx="42" cy="76" rx="14" ry="6"/><ellipse cx="86" cy="80" rx="16" ry="7"/><ellipse cx="132" cy="78" rx="14" ry="6"/><ellipse cx="176" cy="81" rx="15" ry="6"/></g><circle cx="154" cy="72" r="22" fill="none" stroke="#79641d" stroke-width="3"/><line x1="170" y1="88" x2="188" y2="103" stroke="#79641d" stroke-width="4" stroke-linecap="round"/></svg>`},
  {h:"撤銷應變計畫、比照 RCA 公民監督與公開",
   p:"撤銷倉促核定的「土壤污染應變必要措施計畫」；比照桃園 RCA 案設置監督小組，公開土污資訊、納入公民監督。",
   img:`<svg viewBox="0 0 240 110" role="img" aria-label="撤銷倉促應變計畫並建立資料公開與公民監督小組示意圖"><rect width="240" height="110" fill="#f9f4df"/><rect x="22" y="20" width="56" height="70" rx="6" fill="#fefefe" stroke="#c2a952" stroke-width="2"/><g stroke="#c2a952" stroke-width="2.5" stroke-linecap="round"><line x1="33" y1="36" x2="66" y2="36"/><line x1="33" y1="48" x2="62" y2="48"/><line x1="33" y1="60" x2="58" y2="60"/></g><g stroke="#a24c27" stroke-width="3" stroke-linecap="round"><line x1="28" y1="26" x2="72" y2="82"/><line x1="72" y1="26" x2="28" y2="82"/></g><path d="M90 55h18m-5-5 6 5-6 5" fill="none" stroke="#79641d" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="118" y="18" width="98" height="46" rx="6" fill="#fefefe" stroke="#79641d" stroke-width="2"/><rect x="128" y="28" width="24" height="24" rx="3" fill="#e6d7a8"/><path d="M132 45l6-8 5 5 5-7" fill="none" stroke="#79641d" stroke-width="2" stroke-linecap="round"/><g stroke="#79641d" stroke-width="2" stroke-linecap="round"><line x1="160" y1="32" x2="204" y2="32"/><line x1="160" y1="42" x2="196" y2="42"/><line x1="160" y1="52" x2="188" y2="52"/></g><g fill="#79641d"><circle cx="136" cy="78" r="6"/><path d="M126 96c1-8 19-8 20 0z"/><circle cx="167" cy="76" r="6.5"/><path d="M156 96c1-9 21-9 22 0z"/><circle cx="198" cy="78" r="6"/><path d="M188 96c1-8 19-8 20 0z"/></g></svg>`},
  {h:"除役協和 3、4 號機，停止污染",
   p:"除役協和 3、4 號機，停止繼續污染。",
   img:`<svg viewBox="0 0 240 110" role="img" aria-label="協和 3 與 4 號燃油機組停機除役、煙囪停止排煙示意圖"><rect width="240" height="110" fill="#f9f4df"/><rect y="86" width="240" height="24" fill="#e6d7a8"/><g fill="#c2a952"><rect x="42" y="26" width="12" height="60"/><rect x="86" y="26" width="12" height="60"/><rect x="34" y="54" width="84" height="32" rx="3"/></g><g fill="#79641d" font-size="13" font-weight="700" text-anchor="middle"><text x="58" y="75">3</text><text x="92" y="75">4</text></g><g stroke="#79641d" stroke-width="2.2" stroke-linecap="round"><line x1="40" y1="18" x2="56" y2="18"/><line x1="84" y1="18" x2="100" y2="18"/></g><g transform="translate(152 34)"><circle cx="24" cy="24" r="20" fill="#fefefe" stroke="#79641d" stroke-width="2.8"/><path d="M24 12v11" stroke="#79641d" stroke-width="3" stroke-linecap="round"/><path d="M15.5 17.5a12 12 0 1 0 17 0" fill="none" stroke="#79641d" stroke-width="2.8" stroke-linecap="round"/></g></svg>`},
  {h:"放棄協和四接，轉向永續「四能」",
   p:"儘早放棄協和四接，把資源轉向節能、能源管理、儲能和再生能源等永續四能。",
   img:`<svg viewBox="0 0 240 110" role="img" aria-label="節能、能源管理、儲能與再生能源四能替代方案示意圖"><rect width="240" height="110" fill="#f9f4df"/><g fill="#fefefe" stroke="#c2a952" stroke-width="1.6"><rect x="16" y="14" width="98" height="37" rx="8"/><rect x="126" y="14" width="98" height="37" rx="8"/><rect x="16" y="59" width="98" height="37" rx="8"/><rect x="126" y="59" width="98" height="37" rx="8"/></g><g fill="#79641d" font-size="12.5" font-weight="700"><text x="54" y="37">節能</text><text x="162" y="37">能源管理</text><text x="54" y="82">儲能</text><text x="162" y="82">再生能源</text></g><g stroke="#79641d" stroke-width="1.8" fill="none" stroke-linecap="round"><circle cx="35" cy="31" r="6"/><path d="M32 39h6"/><circle cx="144" cy="33" r="6"/><path d="M144 33l4-3"/><rect x="29" y="70" width="12" height="16" rx="2"/><path d="M33 75h4m-2-2v4"/><path d="M144 68v18m0-18-6 6m6-6 6 6"/></g></svg>`}
 ],
 askSrc:[["03.23 新聞稿","2558"],["03.31 聯合聲明","2561"],["12.15 新聞稿","2646"],["CREA 中文報告","https://www.wildatheart.org.tw/posts/2644"],["CREA Report (EN)","https://www.wildatheart.org.tw/en/posts/2645"]],
 tl:[
  {d:"2025/02",k:"背景",t:"協和四接在爭議聲中通過環評",pr:"2570",prl:"見聲明稿"},
  {d:"2025/09/23",k:"背景",big:1,t:"協和電廠被環境部公告為土壤污染整治場址，四接暫停開發",pr:"2558",prl:"見新聞稿"},
  {d:"2026/03/02",k:"法律行動",big:1,t:"撤銷四接環評起訴記者會",pr:"2551"},
  {d:"2026/03/16",k:"記者會",t:"四接土污記者會"},
  {d:"2026/03/23",k:"記者會",t:"協和電廠 先除役・後整治・拒絕核火・要四能 記者會",p:"台電以「應變必要措施計畫」申請先拆 1、2 號機，基隆市政府未開放公民參與。",pr:"2558"},
  {d:"2026/03/31",k:"新聞稿・聲明",big:1,t:"協和電廠淪廢棄物垃圾場？驚悚照片揭發廢棄物堆置及集塵灰污染！",p:"接獲台電吹哨者資料：4 部鍋爐正下方大量堆放未申報廢棄物，集塵灰直接落地積水。",pr:"2561"},
  {d:"2026/04/24",k:"法律行動",big:1,t:"搶救化石氣威脅的海洋保育區！基隆市民聲請四接停止執行",p:"王醒之、市議員陳冠羽等基隆市民，由蠻野陳憲政、蔡雅瀅律師協助，向臺北高等行政法院聲請停止執行。",pr:"2570"},
  {d:"2026/07/17",k:"開庭・判決",t:"四接停止執行案開庭"},
  {d:"2026/09/14",k:"開庭・判決",t:"四接本案訴訟開庭"},
  {d:"2026/12/15",k:"記者會",big:1,t:"一座燃氣電廠恐造成臺灣680人早逝，健康成本高達38億美元（新臺幣1,190億元）",p:"蠻野委託能源與清潔空氣研究中心（CREA）發表《該被淘汰了：臺灣協和電廠新建燃氣機組的健康與經濟成本》報告，推估 2032–2068 年間協和兩部新建燃氣機組將造成 680 人早逝與新臺幣 1,190 億元健康成本；我們要求將健康影響納入能源決策、即刻啟動新增燃氣政策環評，並停止擴張化石氣，以節能與再生能源取代協和四接。研究報告：<a href=\"https://www.wildatheart.org.tw/posts/2644\" target=\"_blank\" rel=\"noopener\">中文版</a>／<a href=\"https://www.wildatheart.org.tw/en/posts/2645\" target=\"_blank\" rel=\"noopener\">English</a>。",pr:"2646",inIssue:false}
 ],
 cta:"基隆值得更乾淨的能源",
 footer:`資料來源：台灣蠻野心足生態協會官網新聞稿、協會 2026 年工作成果統計、能源與清潔空氣研究中心（CREA）《該被淘汰了：臺灣協和電廠新建燃氣機組的健康與經濟成本》研究報告（<a href="https://www.wildatheart.org.tw/posts/2644" target="_blank" rel="noopener">中文版</a>／<a href="https://www.wildatheart.org.tw/en/posts/2645" target="_blank" rel="noopener">English</a>）。沒有附新聞稿的節點，是蠻野參與但官網未另發新聞稿的開庭、會議或活動。`
});
PJ.push({
 id:"mining",
 title:"礦業法修法・還我土地",
 h1:"部落的同意<br><em>不能只剩行政程序</em>",
 sub:"1973 年亞洲水泥進駐花蓮太魯閣族的土地。族人發起「反亞泥‧還我土地」運動，蠻野從創會之初就陪著族人走進法院，也一路推動《礦業法》修法。2023 年修法三讀，既有礦場必須補辦原住民族諮商同意；我們持續追蹤每一座礦場是否真的問過部落。",
 now:"監督既有礦場補辦諮商同意；2026.12.22 亞泥新城山礦場首次補辦環評審查",
 issues:[],
 facts:[
  {n:"1973",u:"年",l:"亞泥進駐太魯閣族土地設廠"},
  {n:"212",u:"筆",l:"被塗銷的原住民耕作權"},
  {n:"64",u:"礦",l:"修法後應補辦諮商同意的既有礦場"},
  {n:"24",u:"礦",l:"仍在辦理、尚未完成"}
 ],
 milestone:{
  k:"最新進度・2026.12.22",
  h:"採礦 50 年，亞泥新城山礦場首次補辦環評（第一次審查會）",
  p:"《礦業法》2023 年修法後大型礦場補辦環評第一案。12 月 22 日上午 09:30–10:00 舉行環評前記者會、10:00–12:00 召開第一次審查會。蠻野與地球公民基金會、反亞泥還我土地自救會共同要求：將三方會談的邊坡監測與土地返還承諾納入環評管制、釐清關礦後水土保持與安全監測主責，且土地返還不應以續租為前提。",
  links:[]
 },
 blocks:[{
  id:"acc-eia",
  nav:"亞泥首次環評",
  kicker:"重大指標個案",
  title:"採礦 50 年，亞泥新城山礦場補辦環評",
  lede:"亞泥新城山礦場 1974 年開採時《環評法》尚未立法，近年平均年產量將近 400 萬公噸。直到 2023 年《礦業法》修正通過後，才首次有法源必須補辦環評、接受環委審查與公民監督。本案為修法後大型礦場補辦環評首案，具有指標意義。",
  items:[
   {img:`<svg viewBox="0 0 160 80" role="img" aria-label="新城山礦場從 776 公尺開採至僅剩 135 公尺，挖掉超過一座台北 101 的高度 509 公尺"><rect width="160" height="80" fill="#f7e8df"/><line x1="12" y1="68" x2="148" y2="68" stroke="#c89e8a" stroke-width="1.2"/><path d="M18 68L48 14L82 68Z" fill="none" stroke="#d88a68" stroke-width="1.6" stroke-dasharray="3 2"/><path d="M18 68L25 56L75 56L82 68Z" fill="#a24c27"/><text x="49" y="12" font-size="8" font-weight="700" fill="#5c2713" text-anchor="middle">原高 776 m</text><text x="49" y="65" font-size="7.5" font-weight="700" fill="#fefefe" text-anchor="middle">僅剩 135 m</text><rect x="108" y="23" width="12" height="45" fill="#d88a68" rx="1"/><rect x="112" y="15" width="4" height="8" fill="#d88a68"/><text x="114" y="12" font-size="7.5" fill="#5c2713" text-anchor="middle">101 (509m)</text><text x="114" y="76" font-size="7" fill="#a24c27" font-weight="700" text-anchor="middle">挖掉逾一座 101</text></svg>`,
    h:"776 公尺挖剩 135 公尺，10 年內恐將開採殆盡",
    p:"新城山礦場目前大理石可採總量約 2,000 萬公噸，依近年年均近 400 萬公噸計算，將在 10 年內開採完畢。然而去年 6 月曾發生爆破飛石落入礦下玻士岸部落民宅，礦場上方仍具大規模崩塌潛勢；未來關礦後誰負責水土保持、地質安全與防災保全，亞泥與地礦中心必須明確交代。",
    s:[["「採礦 50 年，亞泥首次環評」聯合新聞稿（2026.12.22）",""]]},
   {img:`<svg viewBox="0 0 160 80" role="img" aria-label="本次環評僅列入無人機空拍與地動儀，遺漏 UAV-LiDAR、InSAR 與雙軸傾斜儀"><rect width="160" height="80" fill="#f7e8df"/><rect x="10" y="14" width="62" height="52" rx="6" fill="#fefefe" stroke="#d88a68" stroke-width="1.4"/><text x="41" y="28" font-size="7.5" font-weight="700" fill="#5c2713" text-anchor="middle">目前環評納入</text><text x="41" y="43" font-size="8" fill="#5c2713" text-anchor="middle">無人機空拍</text><text x="41" y="56" font-size="8" fill="#5c2713" text-anchor="middle">地動儀</text><rect x="82" y="14" width="68" height="52" rx="6" fill="#fefefe" stroke="#a24c27" stroke-width="1.6" stroke-dasharray="3 2"/><text x="116" y="28" font-size="7.5" font-weight="700" fill="#a24c27" text-anchor="middle">環評書件遺漏</text><text x="116" y="41" font-size="7.2" fill="#a24c27" font-weight="700" text-anchor="middle">UAV-LiDAR</text><text x="116" y="52" font-size="7.2" fill="#a24c27" font-weight="700" text-anchor="middle">InSAR</text><text x="116" y="63" font-size="7.2" fill="#a24c27" font-weight="700" text-anchor="middle">雙軸傾斜儀</text></svg>`,
    h:"關鍵邊坡監測未納入環評保護對策",
    p:"本次環評書件中，亞泥僅將「無人機空拍」與「地動儀」列為地質安全對策；三方會談邊坡監測小組決議的 UAV-LiDAR、InSAR 與雙軸傾斜儀均未納入。礦業風險不會隨關礦消失，不應依環評法施行細則第 37 條停止監測，監測結果也應完整公開並確實轉譯給部落族人。",
    s:[["「採礦 50 年，亞泥首次環評」聯合新聞稿（2026.12.22）",""]]},
   {img:`<svg viewBox="0 0 160 80" role="img" aria-label="土地返還不應以簽訂續租租約為前提，並應回復可耕種狀態"><rect width="160" height="80" fill="#f7e8df"/><rect x="12" y="22" width="52" height="36" rx="6" fill="#fefefe" stroke="#d88a68" stroke-width="1.4"/><text x="38" y="38" font-size="8" font-weight="700" fill="#5c2713" text-anchor="middle">返還</text><text x="38" y="50" font-size="8" font-weight="700" fill="#5c2713" text-anchor="middle">原保地</text><line x1="68" y1="40" x2="92" y2="40" stroke="#a24c27" stroke-width="2"/><path d="M76 34L84 46M84 34L76 46" stroke="#a24c27" stroke-width="2.2"/><rect x="96" y="22" width="52" height="36" rx="6" fill="#a24c27"/><text x="122" y="38" font-size="7.5" font-weight="700" fill="#fefefe" text-anchor="middle">拒絕綁定</text><text x="122" y="50" font-size="7.5" font-weight="700" fill="#fefefe" text-anchor="middle">續租合約</text><text x="80" y="72" font-size="7" fill="#5c2713" text-anchor="middle">關礦前 4 年協商轉型與再利用</text></svg>`,
    h:"土地返還不能綁定續租，更要回復可耕作",
    p:"2024 年原民會依「土地真相調查報告」擬訂「原住民保留地權利回復計畫」，卻要求族人先同意續租給亞泥才能領回權狀。我們主張返還不應以簽租約為前提，原本可耕種的土地須回復至可耕作狀態（非僅植生綠化），並於關礦前 4 年協商轉型計畫與提撥後續監測基金。",
    s:[["「採礦 50 年，亞泥首次環評」聯合新聞稿（2026.12.22）",""]]}
  ]
 }],
 home:{id:"now",nav:"補辦進度",kicker:"修法之後",title:"有提出，不等於已完成",lede:"2023 年《礦業法》修正後，位在原住民族土地上、過去沒有辦理諮商同意的既有礦場，都要補辦。",items:[
  {img:`<svg viewBox="0 0 160 80" role="img" aria-label="64 座應補辦的礦場中，24 座尚未完成"><rect width="160" height="80" fill="#f7e8df"/><text x="146" y="25" font-size="11" font-weight="700" fill="#a24c27" text-anchor="end">未完成 <tspan font-size="14">24</tspan></text><rect class="blink" x="92" y="33" width="54" height="14" rx="4" fill="#a24c27"/><rect x="14" y="33" width="82.5" height="14" rx="4" fill="#d88a68"/><rect x="92" y="33" width="4.5" height="14" fill="#d88a68"/><text x="80" y="66" font-size="10" fill="#5c2713" text-anchor="middle">應補辦 64 礦</text></svg>`,h:"64 礦應補辦，24 礦未完成",p:"這 24 礦都已提出申請，卻還沒走完程序。我們要求公開每一案走到哪一步、涉及哪些部落、為什麼還沒完成。",s:[["蠻野與經濟部地質調查及礦業管理中心會議（2026/9/3）"]]},
  {img:`<svg viewBox="0 0 160 80" role="img" aria-label="部落會議圍坐討論，礦場說明攤開在桌上"><rect width="160" height="80" fill="#f7e8df"/><path d="M0 80V54L28 30L52 46L70 34L96 52L126 28L160 50V80Z" fill="#d88a68"/><path d="M96 52L126 28L138 36L118 58Z" fill="#a24c27"/><ellipse cx="62" cy="64" rx="34" ry="8" fill="#fefefe" stroke="#a24c27" stroke-width="1.4"/><g fill="#a24c27"><circle cx="30" cy="52" r="6"/><circle cx="50" cy="48" r="6"/><circle cx="74" cy="48" r="6"/><circle cx="94" cy="52" r="6"/></g></svg>`,h:"部落要能真正知情",p:"礦場在哪、範圍多大、開採到哪裡，部落要先拿到看得懂的資訊，有時間討論，才能作成決定。",s:[["礦業法修法應落實原民保障","https://wildatheart.org.tw/posts/1922"]]},
  {img:`<svg viewBox="0 0 160 80" role="img" aria-label="礦場持續開挖，部落可以再次要求說明"><rect width="160" height="80" fill="#f7e8df"/><path d="M0 80V40L40 18L80 34L120 14L160 32V80Z" fill="#d88a68"/><path d="M60 80V52H68V44H76V36H90V80Z" fill="#a24c27"/><g fill="#fefefe" stroke="#a24c27" stroke-width="1.3"><path d="M106 22H146V40H124L118 47V40H106Z"/></g><text x="126" y="35" font-size="12" font-weight="700" fill="#a24c27" text-anchor="middle">?</text></svg>`,h:"同意不是一次就永久",p:"部落當年的同意，是依當時的資訊作成。礦場持續開發、出現新狀況時，部落應可要求業者說明、重新檢視。",s:[["蠻野與經濟部地質調查及礦業管理中心會議（2026/9/3）"]]}
 ]},
 stages:["還我土地","推動修法","修法三讀","監督補辦"],stage:3,
 askTitle:"礦業改革不能停在修法，亞泥補辦環評應成指標",
 asks:[
  "礦業權「設定」與「展限」都是新的開發階段，應依《原住民族基本法》第 21 條辦理諮商同意，不只限於用地核定。",
  "原民諮商應定期舉辦，落實部落的參與及利益共享；強化資訊公開，說明會提升為聽證會並具體回覆意見。",
  "礦業權展限期間上限應由 20 年縮短。",
  "亞泥補辦環評應納入採礦期間與關礦後的環境保護對策（含地下水脈、地表沖刷、水污染防治），並將三方會談邊坡監測（UAV-LiDAR、InSAR、雙軸傾斜儀）與土地返還承諾列為環評管制事項，關礦後不得逕依施行細則第 37 條停止監測，並設立環評監督小組。",
  "依《礦業法》第 65 條落實環境部與地礦中心聯合稽查，完整公開並轉譯監測成果給礦下族人，明確交代關礦後的水土保持義務與地質安全主責單位。",
  "土地返還不應以簽訂續租租約為前提；若族人不願出租應調整規劃排除相關土地，原可耕種土地應回復至可耕作狀態，並於關礦前 4 年共同協商礦場轉型與土地再利用計畫、提撥後續監測與轉型基金。"
 ],
 askSrc:[["礦業法修法應落實原民保障","1922"],["政府應完成包含民間訴求的礦業法修法及礦業改革","1921"]],
 tl:[
  {d:"1957",k:"背景",t:"華東工業取得新城山礦場礦權"},
  {d:"1973",k:"背景",t:"亞洲水泥到花蓮設廠",p:"亞泥取得原屬華東工業之礦權，向秀林鄉公所承租原住民保留地，過程涉欺騙族人、未經同意塗銷 212 筆耕作權。",pr:"847",prl:"見文章"},
  {d:"1974",k:"背景",t:"亞泥新城山礦場正式開始開採",p:"開採時《環境影響評估法》尚未立法。"},
  {d:"1977",k:"背景",t:"經濟部礦業局首次展延新城山礦權 20 年（至 1997 年到期）"},
  {d:"1994",k:"背景",big:1,t:"《環評法》立法與「反亞泥‧還我土地」運動",p:"《環境影響評估法》立法但既有礦場無須經環評審查；同年太魯閣族女性伊貢‧希凡（田春綢）與丈夫丸山忠夫發現可疑的拋棄同意文書，組織族人成立自救會。",pr:"847",prl:"見文章"},
  {d:"1997",k:"背景",t:"經濟部礦業局再次展延新城山礦權 20 年（至 2017 年到期）"},
  {d:"2004",k:"法律行動",t:"協助族人辦理土地所有權移轉登記",p:"蠻野與博仲法律事務所協助族人，同時研擬修改《礦業法》第 47 條「先行使用土地」規定。",pr:"1987",prl:"見文章"},
  {d:"2012/10/19",k:"開庭・判決",big:1,t:"原民會訴願決定：國家應協助族人取得土地所有權",pr:"847",prl:"見文章"},
  {d:"2013/10/03",k:"開庭・判決",t:"台北高等行政法院一審：亞泥沒有起訴資格，駁回",pr:"847",prl:"見文章"},
  {d:"2014/12",k:"開庭・判決",big:1,t:"終於還我土地：兩名第一代地主取得土地所有權",p:"2014 年 3 月最高行政法院判決原民會與族人勝訴確定；同年 12 月花蓮縣政府完成移轉登記。",pr:"1987",prl:"見文章"},
  {d:"2017/03",k:"背景",big:1,t:"經濟部火速通過亞泥新城山礦權展限 20 年（至 2037 年）",p:"立法院提出《礦業法》修法並要求暫停展限，礦務局仍在草案送出前放行。",pr:"1987",prl:"見文章"},
  {d:"2017/12/07",k:"新聞稿・聲明",t:"聯合聲明：政院假改革，真護航，政院版礦業法四大皆空",pr:"1395"},
  {d:"2018",k:"會議",big:1,t:"總統府原轉會主導三場「三方會談」（3/25、7/21、12/25）",p:"政府、部落與亞泥會談決議啟動「土地流失真相調查」及「居住安全地質調查」。"},
  {d:"2019",k:"法律行動",t:"自救會與地球公民基金會提起行政訴訟",p:"針對展限前未踐行《原基法》第 21 條諮商同意權，訴請撤銷礦業權展限處分。"},
  {d:"2019/09/11",k:"記者會",t:"「礦業法」非修不可 立法院這會期應列為最優先法案",pr:"1653"},
  {d:"2021/09",k:"開庭・判決",big:1,t:"最高行政法院判決亞泥敗訴確定：展限前未辦諮商同意，違法",p:"判決應撤銷採礦執照，但依當時《礦業法》規定該礦場仍可繼續經營。",pr:"1987",prl:"見文章"},
  {d:"2022/02/12",k:"背景",t:"玻士岸部落會議表決亞泥續採 183 公頃保留地",p:"294 票同意、45 票不同意。部分族人質疑程序瑕疵，提起訴訟。",pr:"https://news.ltn.com.tw/news/society/breakingnews/5636098",prl:"自由時報"},
  {d:"2022",k:"報告",t:"行政院核定「亞泥新城山礦場租用原住民族土地真相調查報告」",p:"認定土地租用過程有瑕疵、忽略傳統慣習，應回復原住民保留地權利。"},
  {d:"2022/12/12",k:"新聞稿・聲明",t:"政府應完成包含民間訴求的礦業法修法及礦業改革",pr:"1921",prl:"簡報"},
  {d:"2022/12/14",k:"新聞稿・聲明",t:"投書｜礦業法修法應落實原民保障",pr:"1922"},
  {d:"2023/05/26",k:"修法",big:1,t:"《礦業法》三讀：刪除霸王條款，既有礦場須補辦環評與諮商同意",p:"新礦業用地核定前須辦諮商同意，既有礦場須於 3 年內補辦環評；依附帶決議，修法前申請之展限期間不得逾 5 年（2029 年到期）。",pr:"https://www.cna.com.tw/news/aipl/202305265007.aspx",prl:"中央社"},
  {d:"2023",k:"報告",t:"「新城山礦場細部地質調查暨環境地質安全評估報告」出爐",p:"揭露已採礦完畢邊坡的地質情況，並擬定長期監測計畫與因應措施。"},
  {d:"2024",k:"背景",t:"原民會擬訂「原住民保留地權利回復計畫」",p:"依真相調查報告辦理權利回復，卻要求族人先同意續租給亞泥採礦才能取回權狀，引發不滿。"},
  {d:"2024/07/03",k:"背景",t:"經濟部核准亞泥礦業權展延",p:"部分族人已提起訴願，處理中。",pr:"https://news.ltn.com.tw/news/society/breakingnews/5636098",prl:"自由時報"},
  {d:"2025/04/16",k:"新聞稿・聲明",t:"「諮商取得原住民族部落同意參與辦法」修正草案預告",p:"亞泥案的諮商同意是推動修法的爭議案件之一。",pr:"2458"},
  {d:"2025/06",k:"事件",t:"亞泥爆破飛石落入礦下玻士岸部落民宅",p:"引發長期居住在礦下的族人安全與身心恐懼，凸顯安全預警與監測資訊公開轉譯的迫切性。"},
  {d:"2026/01/03",k:"會議",t:"喬朗礦權說明會（克尼布部落會議）"},
  {d:"2026/02/03",k:"審查",t:"亞泥新城山礦場啟動環評程序，召開地方說明會"},
  {d:"2026/02/04",k:"會議",t:"合盛礦業展延說明會"},
  {d:"2026/04/15",k:"開庭・判決",t:"亞泥案（玻士岸部落會議有效性）準備程序"},
  {d:"2026/04/28",k:"審查",t:"大發石礦補辦環評說明會（德卡倫部落）"},
  {d:"2026/05/07",k:"推廣",t:"亞泥案文物典藏與展覽（花蓮）"},
  {d:"2026/07/03",k:"會議",t:"115 年礦業法修法成果座談會"},
  {d:"2026/09/03",k:"會議",big:1,t:"與地礦中心、原民會開會：礦場展延諮商同意爭議",p:"地礦中心說明 64 礦應補辦，40 礦完成、24 礦辦理中。我們要求公開逐案進度，並釐清部落在礦場持續開發期間如何要求重新說明。"},
  {d:"2026/09/22",k:"會議",t:"華隆大理石礦場說明會（克尼布部落會議）"},
  {d:"2026/10/30",k:"開庭・判決",t:"亞泥案部落會議決議訴訟宣判：北高行駁回",p:"法院認為部落會議決議屬事實行為，應在經濟部展限處分的爭訟中一併審查諮商同意程序。",pr:"https://news.ltn.com.tw/news/society/breakingnews/5636098",prl:"自由時報",inIssue:false},
  {d:"2026/12/22",k:"記者會",big:1,t:"「採礦 50 年，亞泥首次環評」環評前記者會（09:30–10:00）",p:"蠻野與地球公民基金會、反亞泥還我土地自救會共同提出呼籲：將三方會談邊坡監測（UAV-LiDAR、InSAR、雙軸傾斜儀）與土地返還承諾納入環評管制，並拒絕以續租作為土地返還前提。",inIssue:false},
  {d:"2026/12/22",k:"審查",big:1,t:"亞泥新城山礦場補辦環評第一次審查會（10:00–12:00）",p:"2023 年《礦業法》修法後大型礦場補辦環評首案，開採超過 50 年來首次公開環境衝擊與保護對策，接受環評委員審查與公民監督。",inIssue:false}
 ],
 extraSrc:"中央社、自由時報報導，以及 2026.12.22「採礦 50 年，亞泥首次環評」聯合新聞稿與亞泥新城山礦場開發大事記",
 cta:"一起盯住還沒問過部落的礦場"
});
PJ.push({
 id:"nuclear",
 title:"非核家園・核電公投",
 h1:"台灣要核災風險，<br><em>還是非核家園？</em>",
 sub:"台灣的反核運動，從 1980 年核四計畫提出、核四廠還沒動工就已開始。蠻野長年以公益訴訟、記者會與投書投入：協助居民挑戰核二重新啟動、核一與核二的用過核燃料露天乾式貯存，一路走到 2025 年 5 月 17 日核三停機、台灣成為非核家園。一年後，立法院又發動八年來第四次核能公投，蠻野與擔任第 22 案反方辦事處的全國廢核行動平台並肩，持續回應核電謠言。公投通過後，行政院擬刪除《環境基本法》「逐步達成非核家園目標」，我們要求先提出政策評估，落實核安與核廢立法。",
 now:"12.11 反對草率修法，要求行政院撤回草案",
 issues:["2026-11"],
 facts:[
  {n:"4",u:"次",l:"八年來的核能公投"},
  {n:"743",u:"萬",l:"第 22 案同意票"},
  {n:"457",u:"萬",l:"第 22 案不同意票"},
  {n:"2.3",u:"g",l:"監察院調查的核四廠址十萬年地動加速度值"}
 ],
 stageTitle:"公投走到哪裡",
 stages:["公投成案","反方辦事處","投票","後續監督"],stage:3,
 askTitle:"公投之後，我們的共同訴求",
 asks:[
  "反對草率修法：公投通過不等於必須修法，行政院應撤回草案，先提出完整的核能政策評估。",
  "具體落實核安三原則：提出核安無虞、核廢有解、社會共識的定義、執行方式與可檢驗標準。",
  "完善核能法律與風險管理：制定高放射性廢棄物最終處置法律，完善核電安全、核損賠償與核災應變制度。",
  "強化資訊公開與民主參與：揭露核電計畫、預算、成本效益與風險評估，保障地方居民參與及監督。"
 ],
 askSrc:[["12.11 新聞稿｜核安三原則未落實 行政院勿草率修法","2643"],["記者會直播","https://www.facebook.com/share/v/1Drv166nSq/"]],
 extraSrc:"自由時報自由廣場投書、環境資訊中心公投結果報導、苦勞網〈台灣反核運動的歷史與策略〉、國家文化記憶庫、Newtalk 新聞",
 threatsKicker:"核災疏散範圍",
 threatsTitle:"核電廠若出事，我們有地方躲嗎？",
 threatsFig:`<svg viewBox="0 0 720 362" role="img" aria-label="北台灣地圖，以核二廠為中心畫出三個同心圓：8 公里是現行緊急應變計畫區，30 公里是福島核災的室內避難與勸告疏散範圍，涵蓋台北市與基隆市；80 公里是美國撤僑範圍，延伸到桃園、新竹與宜蘭；核一廠距核二廠約 12 公里，核四廠約 32 公里。核二廠 30 公里內近 600 萬人、80 公里內近 900 萬人；核三廠 30 公里內約 10 萬人、80 公里內約 350 萬人。">
  <defs><clipPath id="evm"><rect width="400" height="362" rx="12"/></clipPath></defs>
  <g clip-path="url(#evm)">
    <rect width="400" height="362" fill="#dce9ef"/>
    <g fill="#f6f1e3" stroke="#fefefe" stroke-width="1.2" stroke-linejoin="round">
      <path data-n="宜蘭" d="M240.7 394.8L237.3 394.9L234.0 392.6L226.8 391.6L223.1 389.8L221.0 389.9L220.4 388.2L218.1 388.9L215.3 385.9L211.7 385.8L207.6 380.5L205.5 381.5L205.1 386.9L201.4 391.1L200.8 394.8L191.1 392.6L190.4 390.7L187.5 388.8L186.4 389.3L183.1 387.6L176.9 388.5L174.0 386.1L169.2 384.3L165.9 381.8L165.0 379.2L163.8 379.7L162.7 377.2L151.6 379.1L149.6 381.3L147.8 380.9L145.8 375.6L143.6 374.6L139.7 375.4L137.2 373.3L137.2 364.2L134.8 362.3L136.5 358.4L139.3 355.7L141.5 351.5L144.2 350.9L147.4 347.9L147.9 345.0L150.3 344.8L151.9 341.6L154.5 339.9L153.4 337.3L152.9 333.1L155.0 329.8L156.9 328.8L154.8 324.0L157.1 321.0L160.6 320.3L162.2 315.7L166.0 308.9L165.1 307.3L167.9 303.2L172.6 303.1L175.5 303.2L180.0 300.4L182.8 300.6L185.7 299.4L187.3 294.9L193.6 292.8L195.7 290.6L197.5 291.2L199.1 288.9L199.5 284.1L197.9 282.3L199.9 277.8L198.9 274.1L202.7 272.4L206.4 272.0L206.5 268.6L211.1 268.4L211.4 267.3L214.5 268.0L216.5 266.3L218.2 267.2L220.9 266.7L220.8 264.5L230.7 256.7L233.4 257.5L237.8 256.3L239.7 254.0L241.1 254.2L242.9 251.9L242.6 248.0L249.5 243.6L251.0 244.6L254.1 244.1L259.2 238.9L256.0 234.5L256.4 231.4L257.7 229.9L260.9 229.1L263.4 229.8L267.3 229.1L270.6 226.3L279.3 223.8L280.2 222.8L284.6 223.0L285.3 224.1L283.2 224.2L276.1 227.6L274.5 231.1L268.6 235.0L266.6 237.3L266.5 240.8L262.1 244.5L255.1 253.0L252.4 263.4L251.2 271.4L250.9 276.8L251.2 281.6L252.8 287.8L255.2 292.8L255.5 301.6L256.8 309.1L260.1 317.1L262.3 320.5L260.6 320.9L262.0 326.1L263.5 325.9L262.9 329.4L263.9 338.5L263.0 340.2L256.5 342.2L255.7 345.2L256.0 347.9L257.6 348.3L258.7 351.5L254.4 355.6L251.5 357.3L251.8 358.5L249.7 361.8L247.0 364.3L245.2 368.6L244.3 373.0L243.8 379.7L240.0 389.8L240.7 394.8Z"/>
      <path data-n="龜山島" d="M284.8 261.4L279.5 261.0L281.1 258.0L283.1 258.3L284.8 261.4Z"/>
      <path data-n="台北" d="M191.0 166.1L194.2 170.0L196.5 170.0L196.6 174.6L195.1 177.2L197.7 178.2L199.5 183.1L201.3 184.8L199.4 190.9L199.9 191.8L204.0 193.2L206.5 195.3L207.1 197.7L204.2 203.4L205.5 204.5L204.3 207.5L205.6 209.6L212.1 212.7L215.5 212.2L215.3 213.8L208.0 213.2L205.9 215.4L201.4 214.9L199.9 216.0L199.5 218.7L200.9 222.2L200.5 225.6L203.1 226.3L205.0 228.1L199.7 229.8L194.6 228.2L191.5 228.8L189.6 224.8L185.9 221.7L184.4 217.3L181.9 214.9L179.7 214.2L175.7 217.4L174.7 216.2L174.4 210.6L178.0 207.4L178.9 201.6L177.9 198.5L174.7 195.0L169.4 193.8L167.3 191.9L167.8 188.6L173.3 181.4L174.4 181.1L177.9 175.5L181.9 176.5L182.3 174.1L187.2 171.6L187.3 170.3L191.0 166.1Z"/>
      <path data-n="桃園" d="M127.1 189.8L126.9 191.7L129.0 193.6L130.5 193.1L131.6 195.0L136.7 196.1L140.0 198.4L141.6 198.4L143.7 203.1L148.7 202.9L151.6 204.3L151.2 205.7L153.7 206.7L153.7 212.1L156.8 215.1L153.4 215.6L154.5 220.0L146.9 225.7L143.4 225.4L140.8 224.3L137.3 225.3L137.8 228.2L137.4 232.8L138.3 233.6L134.6 235.5L136.6 239.3L135.0 241.1L137.0 243.0L135.7 245.2L138.7 247.4L140.7 247.2L141.5 250.4L143.6 252.1L141.6 253.4L143.3 255.9L141.8 259.1L147.8 261.9L152.6 259.6L154.8 259.7L157.7 261.8L158.0 264.3L159.6 264.4L162.5 267.7L163.0 272.1L165.6 274.4L160.0 279.2L159.5 280.6L162.2 287.7L165.7 294.9L171.3 297.4L171.0 298.9L172.6 303.1L167.9 303.2L165.1 307.3L166.0 308.9L162.2 315.7L160.6 320.3L157.1 321.0L154.8 324.0L151.2 325.3L147.7 323.4L145.6 321.2L144.6 317.5L146.1 314.0L144.4 313.3L143.1 310.5L143.3 304.9L140.2 303.9L139.9 301.6L137.8 298.6L135.1 296.9L131.8 298.2L130.8 297.2L132.7 291.3L130.6 288.5L132.7 282.3L131.3 280.3L125.7 278.2L121.7 275.5L121.9 273.4L118.7 271.5L118.3 269.0L112.8 271.0L111.7 267.7L109.5 269.0L108.5 266.4L107.0 266.3L101.7 263.8L102.3 262.7L96.6 259.6L98.8 255.6L97.5 250.3L93.6 249.8L92.9 250.9L87.7 249.8L86.6 248.8L86.7 245.9L82.5 247.0L80.8 245.6L77.9 245.4L75.1 243.5L75.5 240.1L74.8 236.9L72.1 234.2L70.2 233.4L65.9 235.0L63.1 233.5L62.1 235.1L58.2 235.2L59.5 232.6L62.0 230.4L64.3 226.3L63.9 223.0L67.3 216.7L73.0 209.5L80.8 206.4L82.6 204.1L89.2 200.7L101.6 197.8L110.6 192.0L117.7 190.3L121.8 188.6L127.1 189.8Z"/>
      <path data-n="基隆" d="M247.5 185.1L247.9 187.8L246.3 190.6L244.4 191.1L240.5 189.1L239.1 191.1L236.6 192.1L237.9 199.8L239.5 199.8L241.2 201.9L238.1 205.2L237.3 204.6L233.7 206.4L231.1 206.3L226.5 202.4L223.5 202.5L220.9 201.4L211.8 193.8L210.5 187.2L207.3 185.6L206.7 184.1L208.4 183.0L211.9 182.8L214.0 180.9L218.4 180.0L221.7 177.3L225.7 175.0L225.3 177.7L229.4 177.6L234.7 179.8L238.3 178.0L241.0 180.9L242.7 181.2L247.5 185.1Z"/>
      <path data-n="新竹縣" d="M58.2 235.2L62.1 235.1L63.1 233.5L65.9 235.0L70.2 233.4L72.1 234.2L74.8 236.9L75.5 240.1L75.1 243.5L77.9 245.4L80.8 245.6L82.5 247.0L86.7 245.9L86.6 248.8L87.7 249.8L92.9 250.9L93.6 249.8L97.5 250.3L98.8 255.6L96.6 259.6L102.3 262.7L101.7 263.8L107.0 266.3L108.5 266.4L109.5 269.0L111.7 267.7L112.8 271.0L118.3 269.0L118.7 271.5L121.9 273.4L121.7 275.5L125.7 278.2L131.3 280.3L132.7 282.3L130.6 288.5L132.7 291.3L130.8 297.2L131.8 298.2L135.1 296.9L137.8 298.6L139.9 301.6L140.2 303.9L143.3 304.9L143.1 310.5L144.4 313.3L146.1 314.0L144.6 317.5L145.6 321.2L147.7 323.4L151.2 325.3L154.8 324.0L156.9 328.8L155.0 329.8L152.9 333.1L153.4 337.3L154.5 339.9L151.9 341.6L150.3 344.8L147.9 345.0L147.4 347.9L144.2 350.9L141.5 351.5L139.3 355.7L136.5 358.4L134.8 362.3L132.0 364.6L123.7 365.9L121.5 365.5L121.3 362.5L122.3 358.8L121.2 356.8L118.0 355.1L115.8 350.5L112.1 347.9L113.2 345.9L108.0 344.5L104.7 346.0L102.7 345.5L100.6 346.8L96.3 345.8L95.0 344.4L93.2 345.7L90.1 344.8L84.3 348.3L81.4 347.2L78.1 347.9L76.9 341.6L79.6 340.1L80.1 336.9L76.0 332.7L77.8 331.2L78.9 326.7L80.7 324.4L80.3 321.8L78.5 318.5L75.9 316.3L73.8 317.9L71.4 314.9L68.3 313.5L67.3 311.4L63.3 310.6L63.8 307.5L60.8 308.0L56.2 302.9L56.0 300.6L53.5 300.2L55.4 297.1L54.9 293.2L51.0 295.2L49.8 293.5L47.5 294.2L46.5 293.1L47.1 288.8L48.9 284.8L50.7 285.3L53.9 281.9L54.4 279.7L56.7 280.2L58.5 278.9L58.1 276.7L59.8 275.8L64.6 278.2L66.1 281.8L69.0 280.5L67.8 275.2L66.2 272.4L65.6 269.0L61.5 265.2L51.1 262.1L46.1 257.4L46.1 254.9L48.8 251.7L50.5 247.3L52.2 245.1L53.5 241.1L57.0 235.3L58.2 235.2Z"/>
      <path data-n="新北" d="M172.6 303.1L171.0 298.9L171.3 297.4L165.7 294.9L162.2 287.7L159.5 280.6L160.0 279.2L165.6 274.4L163.0 272.1L162.5 267.7L159.6 264.4L158.0 264.3L157.7 261.8L154.8 259.7L152.6 259.6L147.8 261.9L141.8 259.1L143.3 255.9L141.6 253.4L143.6 252.1L141.5 250.4L140.7 247.2L138.7 247.4L135.7 245.2L137.0 243.0L135.0 241.1L136.6 239.3L134.6 235.5L138.3 233.6L137.4 232.8L137.8 228.2L137.3 225.3L140.8 224.3L143.4 225.4L146.9 225.7L154.5 220.0L153.4 215.6L156.8 215.1L153.7 212.1L153.7 206.7L151.2 205.7L151.6 204.3L148.7 202.9L143.7 203.1L141.6 198.4L140.0 198.4L136.7 196.1L131.6 195.0L130.5 193.1L129.0 193.6L126.9 191.7L127.1 189.8L132.1 187.6L133.3 188.3L138.5 187.9L142.5 186.6L151.0 182.7L154.2 180.2L157.1 176.9L155.6 175.4L156.2 171.7L158.2 170.2L161.8 164.6L163.2 163.9L165.1 157.0L171.0 154.8L172.5 151.3L180.2 146.8L183.6 146.8L186.6 144.5L191.3 145.2L193.1 143.7L195.6 143.7L200.2 146.0L202.0 147.9L204.5 148.9L208.1 153.4L208.4 158.6L210.4 160.8L212.2 160.8L212.9 164.6L216.9 168.1L222.1 166.7L222.5 168.0L220.3 171.4L221.9 173.8L225.7 175.0L221.7 177.3L218.4 180.0L214.0 180.9L211.9 182.8L208.4 183.0L206.7 184.1L207.3 185.6L210.5 187.2L211.8 193.8L220.9 201.4L223.5 202.5L226.5 202.4L231.1 206.3L233.7 206.4L237.3 204.6L238.1 205.2L241.2 201.9L239.5 199.8L237.9 199.8L236.6 192.1L239.1 191.1L240.5 189.1L244.4 191.1L246.3 190.6L247.9 187.8L247.5 185.1L251.7 185.5L251.4 188.5L252.7 188.8L256.5 186.9L262.6 188.5L271.4 188.7L274.0 189.9L275.3 192.9L273.1 198.0L275.8 202.6L277.1 203.4L276.4 208.0L277.4 211.4L280.4 214.4L288.2 213.2L292.3 215.0L294.7 217.0L294.3 219.0L292.2 219.3L289.5 221.8L285.3 224.1L284.6 223.0L280.2 222.8L279.3 223.8L270.6 226.3L267.3 229.1L263.4 229.8L260.9 229.1L257.7 229.9L256.4 231.4L256.0 234.5L259.2 238.9L254.1 244.1L251.0 244.6L249.5 243.6L242.6 248.0L242.9 251.9L241.1 254.2L239.7 254.0L237.8 256.3L233.4 257.5L230.7 256.7L220.8 264.5L220.9 266.7L218.2 267.2L216.5 266.3L214.5 268.0L211.4 267.3L211.1 268.4L206.5 268.6L206.4 272.0L202.7 272.4L198.9 274.1L199.9 277.8L197.9 282.3L199.5 284.1L199.1 288.9L197.5 291.2L195.7 290.6L193.6 292.8L187.3 294.9L185.7 299.4L182.8 300.6L180.0 300.4L175.5 303.2L172.6 303.1Z"/>
      <path data-n="苗栗" d="M121.5 365.5L118.2 367.2L117.7 371.5L115.7 373.6L115.1 376.9L111.3 378.2L109.4 373.5L107.0 373.8L105.4 377.6L101.5 379.8L100.3 383.0L94.1 383.3L90.3 387.8L89.5 390.7L86.6 390.6L83.2 393.5L81.4 394.0L80.3 392.3L74.2 395.9L73.5 398.6L71.9 399.7L69.4 399.1L65.5 395.5L62.5 390.4L59.5 390.9L57.3 389.3L55.0 390.0L51.4 388.5L48.1 388.5L46.5 387.5L42.0 389.6L43.3 397.9L39.3 400.4L32.4 399.8L28.4 401.3L22.8 400.9L19.2 396.5L16.6 394.5L11.4 393.8L6.5 391.8L-1.0 385.3L-6.4 383.7L-9.7 381.3L-10.5 379.5L-13.3 377.0L-17.8 371.3L-20.1 370.4L-22.1 365.9L-26.4 362.5L-23.7 360.7L-15.8 351.4L-14.6 347.4L-11.1 341.5L-8.8 334.6L-6.7 330.0L-5.5 325.5L-2.0 319.8L0.5 318.9L5.6 318.3L6.2 311.8L10.5 306.3L18.9 304.3L21.7 304.1L22.9 301.3L28.7 296.3L30.2 290.3L33.3 287.4L36.2 288.3L39.6 286.0L42.0 291.1L46.5 293.1L47.5 294.2L49.8 293.5L51.0 295.2L54.9 293.2L55.4 297.1L53.5 300.2L56.0 300.6L56.2 302.9L60.8 308.0L63.8 307.5L63.3 310.6L67.3 311.4L68.3 313.5L71.4 314.9L73.8 317.9L75.9 316.3L78.5 318.5L80.3 321.8L80.7 324.4L78.9 326.7L77.8 331.2L76.0 332.7L80.1 336.9L79.6 340.1L76.9 341.6L78.1 347.9L81.4 347.2L84.3 348.3L90.1 344.8L93.2 345.7L95.0 344.4L96.3 345.8L100.6 346.8L102.7 345.5L104.7 346.0L108.0 344.5L113.2 345.9L112.1 347.9L115.8 350.5L118.0 355.1L121.2 356.8L122.3 358.8L121.3 362.5L121.5 365.5Z"/>
      <path data-n="新竹市" d="M46.1 257.4L51.1 262.1L61.5 265.2L65.6 269.0L66.2 272.4L67.8 275.2L69.0 280.5L66.1 281.8L64.6 278.2L59.8 275.8L58.1 276.7L58.5 278.9L56.7 280.2L54.4 279.7L53.9 281.9L50.7 285.3L48.9 284.8L47.1 288.8L46.5 293.1L42.0 291.1L39.6 286.0L36.2 288.3L33.3 287.4L38.2 280.9L36.6 278.6L36.5 273.8L39.1 266.4L43.7 259.4L46.1 257.4Z"/>
    </g>
    <circle cx="215" cy="168" r="184" fill="#c2a952" fill-opacity=".10" stroke="#a88f3a" stroke-width="2" stroke-dasharray="6 5"/>
    <circle cx="215" cy="168" r="69" fill="#c2a952" fill-opacity=".22" stroke="#a88f3a" stroke-width="2"/>
    <circle cx="215" cy="168" r="18.4" fill="#a24c27" fill-opacity=".30" stroke="#a24c27" stroke-width="1.8"/>
  </g>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" font-size="11" fill="#8a7a55" text-anchor="middle">
    <text x="190" y="205">台北市</text><text x="232" y="197">基隆市</text><text x="242" y="234">新北市</text>
    <text x="112" y="256">桃園市</text><text x="100" y="316">新竹縣</text><text x="226" y="330">宜蘭縣</text><text x="58" y="350">苗栗縣</text>
  </g>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" font-weight="700">
    <text x="28" y="100" font-size="15" fill="#79641d">80 km</text>
    <text x="28" y="117" font-size="12" fill="#79641d" font-weight="400">美國撤僑範圍</text>
    <text x="215" y="116" text-anchor="middle" font-size="15" fill="#572e10">30 km</text>
    <text x="215" y="132" text-anchor="middle" font-size="12" fill="#572e10" font-weight="400">福島避難範圍</text>
    <text x="240" y="168" font-size="13" fill="#a24c27">8 km</text>
    <g stroke="#fefefe" stroke-width="1.6"><circle cx="196.9" cy="146.7" r="5" fill="#79641d"/><circle cx="275.6" cy="210" r="5" fill="#79641d"/><circle cx="215" cy="168" r="6.5" fill="#a24c27"/></g>
    <text x="190" y="142" text-anchor="end" font-size="12.5" fill="#572e10">核一</text>
    <text x="226" y="155" font-size="12.5" fill="#572e10">核二</text>
    <text x="284" y="205" font-size="12.5" fill="#572e10">核四</text>
  </g>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif">
    <text x="432" y="34" font-size="15" font-weight="700" fill="#572e10">半徑內住了多少人</text>
    <g font-size="13" fill="#572e10">
      <text x="432" y="76" font-weight="700" fill="#79641d">30 km</text>
      <text x="432" y="102">核二廠</text><rect x="486" y="90" width="160" height="16" rx="4" fill="#c2a952"/><text x="652" y="103" font-weight="700">近 600 萬</text>
      <text x="432" y="130">核三廠</text><rect x="486" y="118" width="4" height="16" rx="2" fill="#c2a952"/><text x="498" y="131" font-weight="700">約 10 萬</text>
      <text x="432" y="182" font-weight="700" fill="#79641d">80 km</text>
      <text x="432" y="208">核二廠</text><rect x="486" y="196" width="210" height="16" rx="4" fill="#a88f3a"/>
      <text x="690" y="209" text-anchor="end" font-weight="700" fill="#fefefe">近 900 萬</text>
      <text x="432" y="262">核三廠</text><rect x="486" y="250" width="82" height="16" rx="4" fill="#a88f3a"/><text x="576" y="263" font-weight="700">約 350 萬</text>
    </g>
    <rect x="432" y="296" width="264" height="62" rx="10" fill="#f6f1e3"/>
    <text x="446" y="322" font-size="12.5" font-weight="700" fill="#a24c27">現行緊急應變計畫區只有 8 km</text>
    <text x="446" y="343" font-size="12" fill="#572e10">廢核平台要求擴大緊急應變區</text>
  </g>
</svg>`,
 threatsFigCap:"資料來源：蔡雅瀅〈核電廠若出事 我們有地方躲嗎？〉（2026.09.05 自由廣場）、全國廢核行動平台 12.11 新聞稿；8 公里緊急應變計畫區見國家文化記憶庫。地圖：g0v twgeojson（CC0）；核電廠位置依維基百科座標；同心圓依實際距離繪製。",
 threats:[
  ["8 公里：現行緊急應變計畫區","核災的緊急應變規劃目前只到 8 公里。廢核平台要求修訂《核子事故緊急應變法》，擴大緊急應變區範圍。"],
  ["30 公里：福島核災的避難範圍","福島核災的室內避難與勸告疏散範圍。核二廠半徑 30 公里內近 600 萬人，有辦法撤離安置嗎？"],
  ["80 公里：美國撤僑範圍","核二廠半徑 80 公里內近 900 萬人，人口較少的核三廠周邊也約有 350 萬人。"],
  ["污染會長期留下","福島核災 15 年後仍有新的輻射污染釋出。台灣國土約僅日本十分之一，政府也不可能蓋出容納所有人的核避難所。"]
 ],
 blocks:[
  {after:"threats",id:"after-vote",nav:"公投之後",kicker:"公投之後",title:"公投通過，不等於必須修法",lede:"行政院 12 月 10 日通過修正草案，擬刪除《環境基本法》第 23 條「逐步達成非核家園目標」，改把三原則寫進法條。12 月 11 日，全國廢核行動平台在立法院指出三個問題。",items:[
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="2018 年以核養綠公投是法律複決，主文指向電業法第 95 條第 1 項，通過後條文失效；2026 年第 22 案是重大政策公投，主文沒有指向任何條文，政府只需做必要處置，法律不變。">
  <rect width="320" height="180" fill="#fefefe"/>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" text-anchor="middle">
    <text x="82" y="26" font-size="13" font-weight="700" fill="#572e10">2018 以核養綠</text>
    <rect x="42" y="34" width="80" height="20" rx="10" fill="#e5dab6"/><text x="82" y="48" font-size="11.5" font-weight="700" fill="#79641d">法律複決</text>
    <rect x="16" y="64" width="132" height="44" rx="8" fill="#f6f1e3" stroke="#c2a952"/>
    <text x="82" y="82" font-size="11.5" fill="#572e10">主文指向《電業法》</text><text x="82" y="99" font-size="11.5" font-weight="700" fill="#572e10">第 95 條第 1 項</text>
    <path d="M82 114v18" stroke="#a88f3a" stroke-width="2"/><path d="M76 128l6 8 6-8z" fill="#a88f3a"/>
    <rect x="30" y="142" width="104" height="28" rx="8" fill="#a24c27"/><text x="82" y="161" font-size="12.5" font-weight="700" fill="#fefefe">條文失效</text>
    <text x="238" y="26" font-size="13" font-weight="700" fill="#572e10">2026 第 22 案</text>
    <rect x="198" y="34" width="80" height="20" rx="10" fill="#e5dab6"/><text x="238" y="48" font-size="11.5" font-weight="700" fill="#79641d">重大政策</text>
    <rect x="172" y="64" width="132" height="44" rx="8" fill="#f6f1e3" stroke="#c2a952" stroke-dasharray="4 3"/>
    <text x="238" y="82" font-size="11.5" fill="#572e10">主文沒有指向</text><text x="238" y="99" font-size="11.5" font-weight="700" fill="#572e10">任何法律條文</text>
    <path d="M238 114v18" stroke="#a88f3a" stroke-width="2"/><path d="M232 128l6 8 6-8z" fill="#a88f3a"/>
    <rect x="178" y="142" width="120" height="28" rx="8" fill="#79641d"/><text x="238" y="161" font-size="12.5" font-weight="700" fill="#fefefe">必要處置・法律不變</text>
  </g>
</svg>`,h:"兩種公投，效果不同",p:"2018 年「以核養綠」是法律複決，通過後《電業法》條文依法失效。第 22 案是重大政策公投，依《公民投票法》第 30 條，政府應在現行法律內做「必要處置」，沒有修法義務。行政院應撤回草案，先提出完整的核能政策評估。",s:[["12.11 新聞稿","https://www.wildatheart.org.tw/posts/2643"]]},
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="核安無虞、核廢有解、社會共識三項原則，定義、執行方式、檢驗標準都還是空白。">
  <rect width="320" height="180" fill="#fefefe"/>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif">
    <rect x="8" y="10" width="96" height="160" rx="10" fill="#f6f1e3"/>
    <rect x="112" y="10" width="96" height="160" rx="10" fill="#f6f1e3"/><rect x="216" y="10" width="96" height="160" rx="10" fill="#f6f1e3"/>
    <g text-anchor="middle" font-size="13.5" font-weight="700" fill="#79641d"><text x="56" y="36">核安無虞</text><text x="160" y="36">核廢有解</text><text x="264" y="36">社會共識</text></g>
    <g fill="none" stroke="#c2a952" stroke-width="1.5" stroke-dasharray="4 3">
      <rect x="18" y="50" width="76" height="32" rx="6"/><rect x="18" y="88" width="76" height="32" rx="6"/><rect x="18" y="126" width="76" height="32" rx="6"/>
      <rect x="122" y="50" width="76" height="32" rx="6"/><rect x="122" y="88" width="76" height="32" rx="6"/><rect x="122" y="126" width="76" height="32" rx="6"/>
      <rect x="226" y="50" width="76" height="32" rx="6"/><rect x="226" y="88" width="76" height="32" rx="6"/><rect x="226" y="126" width="76" height="32" rx="6"/>
    </g>
    <g font-size="11.5" fill="#572e10">
      <text x="26" y="70">定義</text><text x="26" y="108">執行方式</text><text x="26" y="146">檢驗標準</text>
      <text x="130" y="70">定義</text><text x="130" y="108">執行方式</text><text x="130" y="146">檢驗標準</text>
      <text x="234" y="70">定義</text><text x="234" y="108">執行方式</text><text x="234" y="146">檢驗標準</text>
    </g>
    <g font-size="15" font-weight="700" fill="#a24c27" text-anchor="end">
      <text x="88" y="71">?</text><text x="88" y="109">?</text><text x="88" y="147">?</text>
      <text x="192" y="71">?</text><text x="192" y="109">?</text><text x="192" y="147">?</text>
      <text x="296" y="71">?</text><text x="296" y="109">?</text><text x="296" y="147">?</text>
    </g>
  </g>
</svg>`,h:"三原則寫進法條，卻沒有標準",p:"「核安無虞、核廢有解、社會共識」仍缺具體定義、執行方式與可檢驗標準。暫時貯存不等於最終處置；若真要核廢有解，核電再運轉計畫就應附上核廢料清運計畫。",s:[["12.11 新聞稿","https://www.wildatheart.org.tw/posts/2643"]]},
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="立法院應制定高放射性廢棄物選址暨處置條例，並修訂核子反應器設施管制法、核子事故緊急應變法、核子損害賠償法。">
  <rect width="320" height="180" fill="#fefefe"/>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif">
    <g font-size="11" font-weight="700" text-anchor="middle">
      <rect x="8" y="12" width="40" height="20" rx="10" fill="#a24c27"/><text x="28" y="26" fill="#fefefe">制定</text>
      <rect x="8" y="56" width="40" height="20" rx="10" fill="#79641d"/><text x="28" y="70" fill="#fefefe">修訂</text>
      <rect x="8" y="100" width="40" height="20" rx="10" fill="#79641d"/><text x="28" y="114" fill="#fefefe">修訂</text>
      <rect x="8" y="144" width="40" height="20" rx="10" fill="#79641d"/><text x="28" y="158" fill="#fefefe">修訂</text>
    </g>
    <g font-size="12" font-weight="700" fill="#572e10">
      <text x="56" y="22">高放射性廢棄物選址暨處置條例</text>
      <text x="56" y="66">核子反應器設施管制法</text>
      <text x="56" y="110">核子事故緊急應變法</text>
      <text x="56" y="154">核子損害賠償法</text>
    </g>
    <g font-size="11" fill="#79641d">
      <text x="56" y="38">核廢料最終處置有法可循</text>
      <text x="56" y="82">新建、擴建、延役都排除高風險場址</text>
      <text x="56" y="126">擴大緊急應變區範圍</text>
      <text x="56" y="170">提高對核災受害者的保障</text>
    </g>
    <g stroke="#e5dab6"><path d="M8 46h304M8 90h304M8 134h304"/></g>
  </g>
</svg>`,h:"該補的四部法律",p:"核廢料不會因公投過關就消失。蠻野專職律師蔡雅瀅指出，立法院有義務制定高放條例，並修訂三部法律；政府也應優先檢視核電廠址的地質條件，以及核災撤離與安置能力。",s:[["12.11 新聞稿","https://www.wildatheart.org.tw/posts/2643"]]}
  ]},
  {after:"threats",id:"risk",nav:"核電風險",kicker:"核電的風險",title:"地狹多震的台灣，不適合核電",items:[
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="地質示意：核一、核二緊鄰山腳活動斷層，核二位於大屯火山群岩漿庫上方，核三有恆春活動斷層通過。">
  <rect width="320" height="180" fill="#fefefe"/>
  <path d="M0 78C40 70 70 84 110 76S190 66 230 78 290 72 320 76V180H0Z" fill="#efe6cf"/>
  <ellipse cx="128" cy="150" rx="58" ry="20" fill="#e3a06b" fill-opacity=".75"/>
  <path d="M64 70L92 180" stroke="#a24c27" stroke-width="2.5" stroke-dasharray="7 5"/>
  <path d="M258 66L246 180" stroke="#a24c27" stroke-width="2.5" stroke-dasharray="7 5"/>
  <g fill="#79641d"><path d="M28 76c2-10 3-20 0-32h18c-3 12-2 22 0 32z"/><path d="M118 74c2-10 3-20 0-32h18c-3 12-2 22 0 32z"/><path d="M252 76c2-10 3-20 0-32h18c-3 12-2 22 0 32z"/></g>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" font-weight="700" text-anchor="middle">
    <text x="37" y="32" font-size="12.5" fill="#572e10">核一</text><text x="127" y="30" font-size="12.5" fill="#572e10">核二</text><text x="261" y="32" font-size="12.5" fill="#572e10">核三</text>
    <text x="40" y="112" font-size="11" fill="#a24c27">山腳斷層</text>
    <text x="128" y="154" font-size="11" fill="#572e10">大屯火山群岩漿庫</text>
    <text x="214" y="122" font-size="11" fill="#a24c27">恆春斷層</text>
  </g>
</svg>`,h:"廠址就在斷層與岩漿庫旁",p:"核一、核二緊鄰山腳活動斷層，核二下方是大屯火山群的岩漿庫，核三有恆春活動斷層通過。戒嚴時代的核電選址，沒有充分考量這些風險。",s:[["投書｜復核公投的五個真相","https://www.wildatheart.org.tw/posts/2609"],["投書｜台灣「非核」1週年","https://www.wildatheart.org.tw/posts/2575"]]},
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="三次故障停機：1985 年核三 1 號機汽機葉片脫落起火停機 431 天，2012 年核二 1 號機錨定螺栓斷裂停機 95 天，2016 年核二 2 號機避雷器爆炸前後停機 749 天。">
  <rect width="320" height="180" fill="#fefefe"/>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif">
    <g font-size="11.5" fill="#572e10" font-weight="700"><text x="8" y="34">1985 核三 1 號機</text><text x="8" y="90">2012 核二 1 號機</text><text x="8" y="146">2016 核二 2 號機</text></g>
    <g font-size="10.5" fill="#79641d"><text x="8" y="50">汽機葉片脫落起火</text><text x="8" y="106">錨定螺栓斷裂</text><text x="8" y="162">避雷器爆炸、重啟後跳機</text></g>
    <rect x="132" y="22" width="104" height="18" rx="4" fill="#c2a952"/>
    <rect x="132" y="78" width="23" height="18" rx="4" fill="#c2a952"/>
    <rect x="132" y="134" width="180" height="18" rx="4" fill="#a24c27"/>
    <g font-size="12.5" font-weight="700" fill="#572e10"><text x="242" y="36">431 天</text><text x="161" y="92">95 天</text></g>
    <text x="304" y="148" text-anchor="end" font-size="12.5" font-weight="700" fill="#fefefe">749 天</text>
  </g>
</svg>`,h:"一出狀況，就停機很久",p:"核電設備一旦故障，常需漫長時間復原，不利穩定供電。",s:[["投書｜復核公投的五個真相","https://www.wildatheart.org.tw/posts/2609"]]},
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="2025 年台灣進口能源依存度 94.69%；核燃料也是進口能源，需提前 18 個月訂製。">
  <rect width="320" height="180" fill="#fefefe"/>
  <circle cx="84" cy="90" r="56" fill="none" stroke="#efe6cf" stroke-width="20"/>
  <circle cx="84" cy="90" r="56" fill="none" stroke="#79641d" stroke-width="20" stroke-dasharray="333.2 351.9" transform="rotate(-90 84 90)"/>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" text-anchor="middle">
    <text x="84" y="94" font-size="19" font-weight="700" fill="#572e10">94.69%</text>
    <text x="84" y="112" font-size="10.5" fill="#79641d">進口能源依存度</text>
    <rect x="178" y="40" width="116" height="100" rx="10" fill="#f6f1e3"/>
    <rect x="178" y="40" width="116" height="24" rx="10" fill="#c2a952"/><rect x="178" y="54" width="116" height="10" fill="#c2a952"/>
    <text x="236" y="57" font-size="11" font-weight="700" fill="#fefefe">核燃料訂製</text>
    <text x="236" y="106" font-size="30" font-weight="700" fill="#572e10">18</text>
    <text x="236" y="128" font-size="11.5" fill="#79641d">個月前就要下單</text>
  </g>
</svg>`,h:"核電也是進口能源",p:"2025 年我國進口能源依存度高達 94.69%。核燃料同樣仰賴進口，且需提前 18 個月訂製，並非隨時可取得。",s:[["投書｜台灣「非核」1週年","https://www.wildatheart.org.tw/posts/2575"]]}
  ]}
 ],
 tl:[
  {d:"1980/05",k:"背景",big:1,t:"核四計畫提出，廠址選在貢寮",pr:"1591",prl:"見投書"},
  {d:"1986/04",k:"背景",t:"車諾比核災；同年 7 月立法院凍結核四預算",pr:"1591",prl:"見投書"},
  {d:"1988",k:"背景",t:"環保聯盟展開民間反核串連，鹽寮反核自救會成立",p:"反核運動從此走上街頭，一次次上萬人的示威讓核四爭議浮上台面。",pr:"https://www.coolloud.org.tw/node/64150",prl:"報導"},
  {d:"1994/05",k:"背景",t:"貢寮鄉公投，96% 反對興建核四",p:"之後台北縣（1994）、台北市（1996）、宜蘭縣（1998）的地方公投也都反對核四。",pr:"1591",prl:"見投書"},
  {d:"1999/03",k:"背景",t:"核四動工",p:"1998 年立法院曾通過廢止核四計畫，行政院覆議成功後核四復活。",pr:"1591",prl:"見投書"},
  {d:"2000/10",k:"背景",t:"行政院宣布核四停建，2001 年 1 月立法院決議復工",pr:"1591",prl:"見投書"},
  {d:"2011/03",k:"背景",big:1,t:"福島核災，台灣反核運動再起",pr:"1591",prl:"見投書"},
  {d:"2012",k:"開庭・判決",big:1,t:"協助 25 位原告提起撤銷核二 1 號機重新啟動的行政爭訟",p:"核二 1 號機大修時發生錨定螺栓斷裂、爐心側板龜裂，仍在爭議中重啟。蠻野專職律師邀集 9 位義務律師協助居民提告；訴訟雖未成功，判決認定原告資格不限於 8 公里緊急應變計畫區，為之後的案件跨過門檻。蠻野也協助居民就核一乾貯熱測試、核二乾貯建照與環評變更等提起行政爭訟，其中核二乾貯環評變更案居民勝訴確定。",pr:"https://tcmb.culture.tw/zh-tw/detail?indexCode=Culture_Object&id=2186498",prl:"國家文化記憶庫"},
  {d:"2014/04",k:"背景",t:"行政院宣布核四封存",pr:"1591",prl:"見投書"},
  {d:"2014/05/19",k:"開庭・判決",t:"核一廠居民訴請撤銷乾式貯存熱測試處分",p:"台灣第一起居民針對核廢料貯存設施提起的訴訟，蠻野與北海岸反核行動聯盟等團體陪同遞狀。",pr:"https://newtalk.tw/news/view/2014-05-19/47417",prl:"報導"},
  {d:"2015/08/24",k:"記者會",t:"核一、二提前除役、反對核廢露天貯存記者會",pr:"1115",prl:"發言稿"},
  {d:"2019/04/11",k:"新聞稿・聲明",t:"投書｜揮別核四糾葛，廢核再生！",pr:"1591"},
  {d:"2025/05/17",k:"背景",big:1,t:"核三 2 號機屆期停機，台灣零核電",pr:"2578",prl:"見新聞稿",inIssue:false},
  {d:"2026/01/22",k:"記者會",t:"核四記者會，並向監察院陳情"},
  {d:"2026/03/26",k:"記者會",t:"反對核電重啟：核廢要放哪？政府請回答！",pr:"2559"},
  {d:"2026/04/13",k:"新聞稿・聲明",t:"地狹多震的台灣 環境不適「核」",pr:"2568"},
  {d:"2026/04/26",k:"新聞稿・聲明",t:"投書｜車諾比核災40周年 請守護非核台灣",pr:"2572"},
  {d:"2026/04/27",k:"新聞稿・聲明",t:"台灣蠻野心足生態協會就「核三廠運轉執照換發案」之聲明",pr:"2571"},
  {d:"2026/04/29",k:"記者會",t:"核三延役應環評記者會"},
  {d:"2026/05/17",k:"記者會",t:"零核電滿週年！全台22縣市代表齊聚 呼籲「拒絕重啟、面對核廢」",pr:"2578"},
  {d:"2026/05/18",k:"新聞稿・聲明",t:"投書｜台灣「非核」1週年 盼化地質風險為資源",pr:"2575"},
  {d:"2026/06/29",k:"新聞稿・聲明",t:"拆核四碼頭，還我黃金沙灘！",pr:"2602"},
  {d:"2026/07/19",k:"新聞稿・聲明",t:"投書｜復核公投的五個真相",pr:"2609"},
  {d:"2026/09/05",k:"新聞稿・聲明",t:"投書｜核電廠若出事 我們有地方躲嗎？",pr:"2617"},
  {d:"2026/09/23",k:"記者會",big:1,t:"廢核平台成立公投反方辦事處 電視辯論破解核電謠言",p:"目標在 9 月 30 日前募得 1,200 份連署書，推派代表站上電視辯論台。",pr:"2623"},
  {d:"2026/11/08",k:"新聞稿・聲明",t:"投書｜拒領公投票 反助攻核電過關",pr:"2631"},
  {d:"2026/11/11",k:"記者會",big:1,t:"別讓核電謠言誤導公投！反對核電重啟 投下不同意票",p:"反方辦事處公布反方公投理由書，逐一破解核電謠言。",pr:"2632"},
  {d:"2026/11/20",k:"記者會",t:"大台北五百萬人的水源區 將受核四大氣擴散輻射汙染",pr:"2634"},
  {d:"2026/11/26",k:"記者會",t:"台灣要核災風險，還是非核家園？",p:"公民團體在凱道聯合呼籲：1128 核能公投，請投下不同意票。",pr:"2636"},
  {d:"2026/11/28",k:"投票結果",big:1,t:"第 22 案「廢除非核家園」公投通過",p:"同意 743 萬 4,677 票、不同意 456 萬 7,768 票，同意票超過四分之一門檻。",pr:"https://www.e-info.org.tw/node/244130",prl:"報導"},
  {d:"2026/12/10",k:"背景",t:"行政院通過《環境基本法》《氣候變遷因應法》修正草案，擬刪除「逐步達成非核家園目標」",p:"並將「核安無虞、核廢有解、社會共識」三原則寫入法條，送立法院審議。",inIssue:false},
  {d:"2026/12/11",k:"記者會",big:1,t:"核安三原則未落實　行政院勿草率修法",p:"全國廢核行動平台在立法院召開記者會。蠻野專職律師蔡雅瀅指出，核廢料不會因公投過關就消失：立法院應制定《高放射性廢棄物選址暨處置條例》，政府應優先檢視核電廠址地質與核災撤離能力。",pr:"2643",inIssue:false}
 ],
 cta:"核安與核廢，我們會繼續盯著"
});
PJ.push({
 id:"onshore-wind",
 title:"陸域風機・能源轉型不犧牲地方",
 h1:"先有安全，<br><em>再談能源</em>",
 sub:"台灣推動陸域風力發電二十多年，至今沒有民宅安全距離、居民健康影響評估與事故救災制度。從新北石門、苗栗苑裡到彰化、雲林海線，居民長期承受噪音、低頻振動、眩影與公安風險。我們支持再生能源，但反對以犧牲地方為前提的開發方式。",
 now:"持續監督石門、彰化等風機環評",
 issues:["2026-10"],tracks:false,
 facts:[
  {n:"17",u:"隻",l:"20 多年來毀損的陸域風機（其中 15 隻是台電的）"},
  {n:"4",u:"次",l:"已知的陸域風機起火事故"},
  {n:"200",u:"公尺",l:"新設風機高度，將近舊風機的三倍"},
  {n:"3",u:"度",l:"彰化風機案在環評前一天臨時取消"}
 ],
 stageTitle:"我們推動的制度",
 stages:["揭露問題","居民串聯","環評監督","制度改革"],stage:2,
 askTitle:"在制度完善前，停止新設陸域風機",
 asks:[
  "立即停止新設陸域風機的審查及開發，直到整體法制與配套健全。",
  "訂定全國一致的民宅禁限建安全距離。",
  "建立居民健康影響評估及長期健康監測制度。",
  "建立陸域風機事故應變與救災制度，不能放任起火風機「自行燒完」。",
  "禁止在生態敏感區、地質敏感區及高衝突區域設置陸域風機。",
  "限制環評展延次數與期限；會議公告後原則上不得再展延，並公開展延理由。"
 ],
 askSrc:[["06.05 新聞稿","2585"],["06.10 聲明","2589"]],
 blocks:[
  {id:"shimen",nav:"石門尖鹿里",kicker:"石門區",title:"被風機包圍的尖鹿里",lede:"石門區在全台最北端，人口不到一萬人，是台灣第一座核電廠的所在地，也是本島第一座陸域風機的設置地點。",items:[
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="時間軸：2003 年台電在尖鹿里設置本島第一座陸域風機，共 6 座約 4MW，當年不需環評；2015 年蘇迪勒颱風毀損其中 2 座；2026 年 5 月 6 日，台電石門風力發電更新計畫通過環評初審；5 月 27 日，台泥石門綠能風機召開第三次初審。">
  <rect width="320" height="180" fill="#fefefe"/>
  <line x1="30" y1="62" x2="30" y2="162" stroke="#e5dab6" stroke-width="3"/>
  <g fill="#79641d"><circle cx="30" cy="30" r="7"/></g><g fill="#a24c27"><circle cx="30" cy="70" r="7"/><circle cx="30" cy="110" r="7"/><circle cx="30" cy="150" r="7"/></g>
  <line x1="30" y1="37" x2="30" y2="63" stroke="#e5dab6" stroke-width="3"/>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" font-weight="700">
    <g font-size="12.5" fill="#572e10"><text x="46" y="35">2003</text><text x="46" y="75">2015</text><text x="46" y="115">2026.05.06</text><text x="46" y="155">2026.05.27</text></g>
    <g font-size="11" fill="#79641d"><text x="124" y="35">本島第一座陸域風機 6 座</text></g>
    <g font-size="11" fill="#a24c27"><text x="124" y="75">蘇迪勒颱風毀損 2 座</text><text x="124" y="115">台電更新案過環評初審</text><text x="124" y="155">台泥風機案第三次初審</text></g>
    <text x="124" y="50" font-size="10" fill="#8a7a6a">當年不需環評、不需地方同意</text>
  </g>
</svg>`,h:"風機在這裡二十多年",p:"2003 年，台電在石門區尖鹿里設置本島第一座陸域風機，共 6 座約 4MW。當年風機不需環評，也不需取得地方同意。2015 年蘇迪勒颱風毀損其中 2 座，風機的安全性受到質疑。",s:[["05.26 文章","https://www.wildatheart.org.tw/posts/2579"]]},
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="示意圖：舊風機高約 70 公尺，新風機高約 200 公尺，將近三倍。">
  <rect width="320" height="180" fill="#fefefe"/>
  <g stroke="#c2a952" stroke-width="1" stroke-dasharray="3 3"><line x1="20" y1="114" x2="300" y2="114"/><line x1="20" y1="24" x2="300" y2="24"/></g>
  <line x1="14" y1="164" x2="306" y2="164" stroke="#572e10" stroke-width="1.5"/>
  <g stroke="#8a7a6a" stroke-width="3" stroke-linecap="round"><line x1="80" y1="164" x2="80" y2="128"/><path d="M80 128V110M80 128L95 136M80 128L65 136" stroke-width="2.5"/></g>
  <g stroke="#79641d" stroke-width="4" stroke-linecap="round"><line x1="220" y1="164" x2="220" y2="64"/><path d="M220 64V24M220 64L255 84M220 64L185 84" stroke-width="3"/></g>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" font-weight="700" text-anchor="middle">
    <text x="80" y="104" font-size="15" fill="#572e10">70 m</text><text x="80" y="178" font-size="11" fill="#572e10">舊風機</text>
    <text x="268" y="44" font-size="17" fill="#a24c27">200 m</text><text x="220" y="178" font-size="11" fill="#572e10">新風機</text>
    <text x="150" y="60" font-size="12" fill="#a24c27">將近 3 倍</text>
  </g>
</svg>`,h:"新風機更大更高",p:"台電「石門風力發電更新計畫」規劃新建 3 座風機，共約 15MW，高度從 70 公尺增加到約 200 公尺，將近原本的三倍。儘管地方反對，仍在 2026 年 5 月 6 日通過環評初審。新風機 500 公尺內有八戶住宅，居民受到的影響，不會因人數少而減輕。",s:[["05.26 文章","https://www.wildatheart.org.tw/posts/2579"]]},
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="地圖：台電新風機 3 座、台泥新風機 2 座，500 公尺範圍大多落在尖鹿里內；石門國小、石門國中位於尖鹿里西側，核一廠在東南。依台電、台泥環說書地圖重繪。">
  <defs><clipPath id="owLand"><path d="M-19.2 79.4L15.0 82.1L25.4 78.8L46.7 79.7L49.9 77.6L56.3 77.3L54.2 74.5L53.9 71.3L58.5 69.6L62.8 69.5L64.6 55.6L61.6 49.2L67.6 48.2L72.4 42.6L77.4 37.2L83.2 35.4L88.4 34.2L93.9 32.4L116.6 28.0L120.2 28.9L138.0 26.2L146.6 27.7L213.2 69.6L214.7 73.7L219.3 77.0L228.5 81.5L243.2 83.1L248.8 81.5L256.0 81.2L272.7 86.8L279.3 85.5L281.1 89.2L290.9 94.7L297.8 94.6L299.4 99.0L309.2 104.2L319.6 111.2L337.9 123.9L337.9 332.0L-19.2 332.0Z"/></clipPath></defs>
  <rect width="320" height="180" fill="#fefefe"/>
  <g clip-path="url(#owLand)">
    <rect width="320" height="180" fill="#f1ebd8"/>
    <path d="M186.0 182L186.0 162.2L186.3 147.9L189.0 141.3L188.1 135.0L185.4 127.5L188.8 118.6L192.6 112.6L191.2 97.1L190.8 92.2L194.9 81.2L204.0 57.6L186.3 45.2L178.8 39.6L169.2 34.8L160.3 30.6L145.3 21.3L138.8 21.1L126.4 18.8L105.3 25.3L81.7 24.4L61.6 46.2L57.2 44.5L59.2 48.6L61.5 51.9L56.9 55.8L51.8 60.4L55.1 62.4L53.6 65.3L51.5 65.9L52.4 73.3L54.5 80.3L57.8 86.1L61.6 86.8L62.8 89.8L62.8 94.0L64.6 97.8L58.6 100.6L62.2 104.5L62.2 107.8L65.8 112.4L68.8 112.6L70.7 115.5L70.0 118.0L75.0 124.0L78.4 123.9L79.9 127.7L80.2 131.1L82.3 134.4L85.6 142.5L88.4 151.6L86.8 162.2L86.8 182Z" fill="#e5dab6" stroke="#c2a952" stroke-width="1.2" stroke-dasharray="4 3"/>
  </g>
  <path d="M-19.2 79.4L15.0 82.1L25.4 78.8L46.7 79.7L49.9 77.6L56.3 77.3L54.2 74.5L53.9 71.3L58.5 69.6L62.8 69.5L64.6 55.6L61.6 49.2L67.6 48.2L72.4 42.6L77.4 37.2L83.2 35.4L88.4 34.2L93.9 32.4L116.6 28.0L120.2 28.9L138.0 26.2L146.6 27.7L213.2 69.6L214.7 73.7L219.3 77.0L228.5 81.5L243.2 83.1L248.8 81.5L256.0 81.2L272.7 86.8L279.3 85.5L281.1 89.2L290.9 94.7L297.8 94.6L299.4 99.0L309.2 104.2L319.6 111.2L337.9 123.9" fill="none" stroke="#c2a952" stroke-width="1.5"/>
  <g fill="#a24c27" fill-opacity=".1" stroke="#a24c27" stroke-width="1" stroke-dasharray="3 2"><circle cx="185.4" cy="76.1" r="38.4"/><circle cx="185.1" cy="99.0" r="38.4"/><circle cx="183.8" cy="114.3" r="38.4"/></g>
  <g fill="#d88a68" fill-opacity=".12" stroke="#d88a68" stroke-width="1" stroke-dasharray="3 2"><circle cx="120.8" cy="61.0" r="38.4"/><circle cx="110.1" cy="79.1" r="38.4"/></g>
  <g fill="#8a7a6a"><circle cx="169.2" cy="55.6" r="2"/><circle cx="183.6" cy="64.7" r="2"/><circle cx="179.4" cy="86.3" r="2"/></g>
  <g fill="#a24c27" stroke="#fefefe" stroke-width="1.5"><circle cx="185.4" cy="76.1" r="4.5"/><circle cx="185.1" cy="99.0" r="4.5"/><circle cx="183.8" cy="114.3" r="4.5"/></g>
  <g fill="#d88a68" stroke="#fefefe" stroke-width="1.5"><circle cx="120.8" cy="61.0" r="4.5"/><circle cx="110.1" cy="79.1" r="4.5"/></g>
  <g fill="#572e10"><circle cx="61.5" cy="75.1" r="2.8"/><circle cx="38.3" cy="84.3" r="2.8"/><rect x="240.3" y="143.2" width="7" height="7"/></g>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" font-weight="700">
    <g font-size="9" fill="#572e10" stroke="#fefefe" stroke-width="2.5" paint-order="stroke"><text x="57" y="68" text-anchor="end">石門國小</text><text x="34" y="96">石門國中</text><text x="252" y="150">核一廠</text></g>
    <text x="120" y="142" font-size="12" fill="#79641d" text-anchor="middle">尖鹿里</text>
    <g font-size="9">
      <circle cx="240" cy="12" r="4" fill="#a24c27"/><text x="248" y="15" fill="#a24c27">台電新風機 3 座</text>
      <circle cx="240" cy="26" r="4" fill="#d88a68"/><text x="248" y="29" fill="#a24c27">台泥新風機 2 座</text>
      <circle cx="240" cy="40" r="4" fill="none" stroke="#a24c27" stroke-dasharray="2 1.5"/><text x="248" y="43" fill="#8a7a6a">風機 500 公尺範圍</text>
      <circle cx="240" cy="54" r="2" fill="#8a7a6a"/><text x="248" y="57" fill="#8a7a6a">舊風機</text>
    </g>
    <text x="312" y="174" font-size="7" font-weight="400" fill="#8a7a6a" text-anchor="end">依台電、台泥環說書地圖重繪</text>
    <g fill="#572e10"><rect x="10" y="168" width="38.4" height="3"/><text x="52" y="172" font-size="8.5">500 m</text></g>
  </g>
</svg>`,h:"5 座風機，圍著一個里",p:"台電更新案通過環評後，台泥主導的「石門綠能石門區風力發電開發計畫」也在審查中，共 2 座約 8.6MW。兩案合計，5 座近 200 公尺高的風機不是分散在石門全區，而是同時包圍人口不到 1,500 人的尖鹿里。",s:[["05.26 文章","https://www.wildatheart.org.tw/posts/2579"]]}
  ]},
  {id:"noise",nav:"噪音模擬",kicker:"噪音模擬",title:"環說書說「無影響」，與研究不符",items:[
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="台電與台泥的環境影響說明書都評定新風機的噪音屬於無影響或可忽略影響，台泥環說書寫噪音增量介於 0.0 到 0.2 分貝。">
  <rect width="320" height="180" fill="#fefefe"/>
  <rect x="14" y="16" width="292" height="62" rx="10" fill="#f8f6ed" stroke="#e5dab6"/>
  <rect x="14" y="92" width="292" height="62" rx="10" fill="#f8f6ed" stroke="#e5dab6"/>
  <g fill="#a24c27"><rect x="128" y="44" width="164" height="24" rx="12"/><rect x="128" y="120" width="164" height="24" rx="12"/></g>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" font-weight="700">
    <g font-size="12.5" fill="#572e10"><text x="28" y="38">台電環說書</text><text x="28" y="114">台泥環說書</text></g>
    <text x="28" y="62" font-size="11" fill="#79641d">低頻噪音模擬</text>
    <text x="28" y="138" font-size="11" fill="#79641d">增量 0.0–0.2 dB(A)</text>
    <g font-size="11.5" fill="#fefefe" text-anchor="middle"><text x="210" y="60">無影響或可忽略影響</text><text x="210" y="136">無影響或可忽略影響</text></g>
    <text x="160" y="172" font-size="11" text-anchor="middle" fill="#572e10">噪音增量都不到 1 分貝</text>
  </g>
</svg>`,h:"開發單位：噪音增量不到一分貝",p:"台電與台泥都在環境影響說明書中評定新風機的噪音屬「無影響或可忽略影響」；台泥環說書寫噪音增量介於 0.0～0.2 dB(A)。",s:[["05.26 文章","https://www.wildatheart.org.tw/posts/2579"]]},
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="中研院環境變遷研究中心 2021 年的研究指出，風機低頻噪音會導致頭痛、耳鳴、睡眠障礙，並可能增加癲癇、心血管疾病的風險。">
  <rect width="320" height="180" fill="#fefefe"/>
  <path d="M22 90q12-30 24 0t24 0 24 0 24 0" fill="none" stroke="#c2a952" stroke-width="3"/>
  <text x="70" y="128" font-family="'Noto Sans TC','PingFang TC',sans-serif" font-size="11" font-weight="700" text-anchor="middle" fill="#79641d">低頻噪音</text>
  <path d="M128 90h22" stroke="#79641d" stroke-width="2"/><path d="M148 85l7 5-7 5z" fill="#79641d"/>
  <g fill="#f1ebd8" stroke="#a24c27"><rect x="166" y="22" width="66" height="28" rx="14"/><rect x="240" y="22" width="66" height="28" rx="14"/><rect x="166" y="60" width="140" height="28" rx="14"/></g>
  <g fill="#fefefe" stroke="#a24c27" stroke-dasharray="4 3"><rect x="166" y="104" width="66" height="28" rx="14"/><rect x="240" y="104" width="66" height="28" rx="14"/></g>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" font-weight="700" text-anchor="middle">
    <g font-size="11.5" fill="#a24c27"><text x="199" y="40">頭痛</text><text x="273" y="40">耳鳴</text><text x="236" y="78">睡眠障礙</text><text x="199" y="122">癲癇</text><text x="273" y="122">心血管</text></g>
    <text x="236" y="150" font-size="10" fill="#8a7a6a">虛線：可能增加風險</text>
    <text x="160" y="172" font-size="10.5" fill="#572e10">中研院環境變遷研究中心 2021 年研究</text>
  </g>
</svg>`,h:"研究：低頻噪音影響健康",p:"文章引述中研院環境變遷研究中心 2021 年的研究：風機的低頻噪音會導致頭痛、耳鳴、睡眠障礙等健康問題，並可能增加癲癇、心血管疾病的風險。",s:[["05.26 文章","https://www.wildatheart.org.tw/posts/2579"]]},
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="風機噪音的問題在於長時間的低頻噪音，不只是音量；套用模擬交通、工業區噪音的方法，無法反映實際情形。">
  <rect width="320" height="180" fill="#fefefe"/>
  <rect x="14" y="20" width="136" height="120" rx="10" fill="#f8f6ed" stroke="#e5dab6"/>
  <rect x="170" y="20" width="136" height="120" rx="10" fill="#79641d"/>
  <g fill="#c2a952"><rect x="34" y="84" width="14" height="36"/><rect x="56" y="60" width="14" height="60"/><rect x="78" y="96" width="14" height="24"/><rect x="100" y="70" width="14" height="50"/></g>
  <path d="M186 96q10-18 20 0t20 0 20 0 20 0 20 0" fill="none" stroke="#e5dab6" stroke-width="3"/>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" font-weight="700" text-anchor="middle">
    <text x="82" y="44" font-size="12" fill="#572e10">現行模擬：看音量</text>
    <text x="238" y="44" font-size="12" fill="#fefefe">風機問題：低頻、長時間</text>
    <text x="82" y="134" font-size="10" fill="#8a7a6a">套用交通、工業區方法</text>
    <text x="238" y="130" font-size="10.5" fill="#e5dab6">日夜持續</text>
    <text x="160" y="166" font-size="12" fill="#a24c27">評估方式需要檢討</text>
  </g>
</svg>`,h:"評估方式本身有缺陷",p:"風機的問題在於長時間、持續的低頻噪音，而不只是音量。沿用模擬交通、工業區噪音的方法，過去訂定的噪音管制規範也不一定適合，模擬結果才會與研究不符。",s:[["05.26 文章","https://www.wildatheart.org.tw/posts/2579"]]}
  ]},
  {id:"power",nav:"發電給誰",kicker:"發電給誰",title:"發的電，遠超過在地需要",items:[
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="長條圖：台電新風機預估年發電 5,200 萬度，台泥新風機 2,260 萬度；石門區年用電 1,300 萬度，尖鹿里年用電 243 萬度。">
  <rect width="320" height="180" fill="#fefefe"/>
  <g fill="#79641d"><rect x="86" y="18" width="160" height="24" rx="4"/></g>
  <g fill="#c2a952"><rect x="86" y="54" width="70" height="24" rx="4"/></g>
  <g fill="#8a7a6a"><rect x="86" y="102" width="40" height="24" rx="4"/><rect x="86" y="138" width="7.5" height="24" rx="2"/></g>
  <line x1="14" y1="90" x2="306" y2="90" stroke="#e5dab6" stroke-dasharray="4 3"/>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" font-weight="700">
    <g font-size="11" fill="#572e10"><text x="14" y="35">台電新風機</text><text x="14" y="71">台泥新風機</text><text x="14" y="119">石門區用電</text><text x="14" y="155">尖鹿里用電</text></g>
    <g font-size="12"><text x="254" y="35" fill="#79641d">5,200 萬度</text><text x="164" y="71" fill="#79641d">2,260 萬度</text><text x="134" y="119" fill="#572e10">1,300 萬度</text><text x="101" y="155" fill="#572e10">243 萬度</text></g>
  </g>
</svg>`,h:"一年發電量 vs. 一年用電量",p:"台電預估新風機年發電 5,200 萬度，台泥預估 2,260 萬度；尖鹿里年用電量只有 243 萬度，整個石門區也只有 1,300 萬度。風機總發電量遠超過在地需求，建設不是為了地方。",s:[["05.26 文章","https://www.wildatheart.org.tw/posts/2579"]]},
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="犧牲區示意：環境破壞集中由弱勢地區的少數人承擔，開發的利益則流向外部。">
  <rect width="320" height="180" fill="#fefefe"/>
  <ellipse cx="96" cy="100" rx="78" ry="54" fill="#f1ebd8" stroke="#a24c27" stroke-width="1.5" stroke-dasharray="5 4"/>
  <g stroke="#79641d" stroke-width="3" stroke-linecap="round"><path d="M70 130V82M70 82V62M70 82L86 92M70 82L54 92"/><path d="M122 130V90M122 90V72M122 90L136 98M122 90L108 98"/></g>
  <path d="M184 100H262" stroke="#79641d" stroke-width="3"/><path d="M260 92l12 8-12 8z" fill="#79641d"/>
  <path d="M222 74l-8 14h8l-6 12 14-17h-8l6-9z" fill="#a24c27"/>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" font-weight="700" text-anchor="middle">
    <text x="96" y="36" font-size="13" fill="#a24c27">犧牲區 sacrifice zone</text>
    <text x="96" y="148" font-size="10.5" fill="#572e10">少數人承擔環境破壞</text>
    <text x="290" y="96" font-size="11" fill="#572e10">利益</text><text x="290" y="112" font-size="11" fill="#572e10">外流</text>
    <text x="228" y="134" font-size="10.5" fill="#79641d">沒有補償</text>
  </g>
</svg>`,h:"能源換了，開發方式沒換",p:"「犧牲區」指造成環境破壞的開發，在權力主宰下設在弱勢地區，讓少數人承受破壞，利益卻流向外部。選址不當、沒有總量管制的再生能源，也會造成新的犧牲區：我們改變了能源，卻沒有改變以犧牲為前提的開發方式。",s:[["05.26 文章","https://www.wildatheart.org.tw/posts/2579"]]}
  ]},
  {id:"shimen-deck",nav:"懶人包",kicker:"懶人包",deckRatio:"1/1",title:"是發展？還是犧牲？——被風機包圍的石門區",lede:"地圖資料來源：台電、台泥環說書。封面圖片來源：北海岸及觀音山國家風景區管理處。",deck:[
   ["onshore-wind/1.jpg","是發展？還是犧牲？被迫接受陸域風機 20 多年，面對更多風機的石門區。05.06 台電石門更新風機環評通過，05.27 台泥石門綠能風機環評三審。"],
   ["onshore-wind/2.jpg","石門區與風機的歷史。石門區尖鹿里地圖，標示市鎮中心、石門國小、石門國中、核一廠、台電舊風機（每座 0.66MW）、2015 年已毀壞的風機，以及風機 500 公尺範圍。"],
   ["onshore-wind/3.jpg","風機更新、新建案加重威脅。石門區尖鹿里地圖，標示台電新風機 3 座共 15MW、台泥新風機 2 座共 8.6MW，以及風機 500 公尺範圍；台電將保留一台舊風機做紀念用，不拆除。"],
   ["onshore-wind/4.jpg","台電與台泥環說書都評定風機噪音屬「無影響或可忽略影響」。與科學和事實悖離的噪音模擬。"],
   ["onshore-wind/5.jpg","承擔環境問題的犧牲區（sacrifice zone）。國家「發展」下，地方的犧牲。"],
   ["onshore-wind/6.jpg","台電新風機預估年發電 5,200 萬度、台泥 2,260 萬度；石門區年用電 1,300 萬度、尖鹿里 243 萬度。"]
  ]}
 ],
 tl:[
  {d:"2003",k:"背景",t:"台電在石門區尖鹿里設置本島第一座陸域風機",p:"當年風機不需環評，也不需取得地方同意。",pr:"2579",prl:"見文章"},
  {d:"2015",k:"背景",t:"蘇迪勒颱風毀損石門 2 座風機",p:"台電 2003 年設置的 6 座風機中，有 2 座毀損，風機安全性受到質疑。",pr:"2579",prl:"見文章"},
  {d:"2026/05/06",k:"審查",t:"台電「石門風力發電更新計畫」通過環評初審",p:"新設三座風機，高度從 70 公尺增加到約 200 公尺。",pr:"2579",prl:"見文章"},
  {d:"2026/05/26",k:"新聞稿・聲明",t:"是發展？還是犧牲？——被風機包圍的石門區",p:"台泥「石門綠能」風機案 05.27 第三次初審前發表。尖鹿里不到 1,500 人，將被 5 座近 200 公尺的風機包圍。",pr:"2579"},
  {d:"2026/06/04",k:"新聞稿・聲明",t:"先有安全，再談能源——台電風機第三度起火，應儘速檢討災害處理機制",pr:"2584"},
  {d:"2026/06/05",k:"記者會",big:1,t:"全台陸域風機受影響居民串聯 要求全面停止新設陸域風機",p:"新北石門、苗栗苑裡、彰化芳苑、雲林麥寮與四湖等地居民齊聚立法院。",pr:"2585"},
  {d:"2026/06/10",k:"新聞稿・聲明",t:"聲明｜環評可以想開就開，想延就延嗎？",p:"「彰化福漢風力發電廠計畫」在環評前一天臨時取消，已是彰化風機案第三度如此。",pr:"2589"},
  {d:"2026/07/30",k:"審查",t:"福漢風機環評"},
  {d:"2026/08/05",k:"審查",t:"大鵬風機、石門風機環評"},
  {d:"2026/10/02",k:"審查",t:"石門綠能風機環評書面意見"},
  {d:"2026/10/19",k:"推廣",t:"《我們的島》採訪：石門風機"}
 ],
 cta:"能源轉型不該有犧牲區"
});
PJ.push({
 id:"qiaotou",
 title:"守護森林與都市林",
 h1:"留下森林，<br><em>守住城市的韌性</em>",
 sub:"森林能降溫、滯洪、留住野生動物，是面對極端氣候最直接的自然解方。從高雄橋頭糖廠的百頃森林，到台北陽明山的保變住山坡地，蠻野在各地的都市計畫與徵收會議上發言，要求政府先守住既有的森林綠地。",
 now:"橋頭案都委會修正後通過、持續監督；住 6-6 爭取回復保護區",
 issues:[],
 facts:[
  {n:"10",u:"萬棵",l:"橋頭新市鎮三期將砍伐的樹"},
  {n:"17,989",u:"宅",l:"橋頭周邊四區的空屋"},
  {n:"19",u:"處",l:"北市府擬回復保護區的保變住地區"},
  {n:"53.82",u:"公頃",l:"住 6-6 位於雙溪上游的山坡地"}
 ],
 casesKicker:"個別案件",
 blocks:[{id:"trees",kicker:"懶人包",title:"樹和我們之間",lede:"你可能不知道的小秘密：《少即是多：棄成長如何拯救世界》第六章節錄導讀。",deck:[["degrowth/1.jpg","樹和我們之間：你可能不知道的小秘密"],["degrowth/2.jpg","我們與樹比想像中更親近"],["degrowth/3.jpg","漫步森林改變心情：日本研究，森林漫步者的負面情緒明顯降低"],["degrowth/4.jpg","樹讓我們更像人類：接觸自然可能促進合作、關懷與慷慨"],["degrowth/5.jpg","波蘭研究：冬季樹林中停留 15 分鐘，情緒仍明顯改善"],["degrowth/6.jpg","樹木與我們的健康息息相關：心血管、壓力反應、免疫功能"],["degrowth/7.jpg","量化幸福感：一個街廓多 10 棵樹，效益相當於多賺 1 萬美元或感覺年輕 7 歲"],["degrowth/8.jpg","與樹共生的人：樹與我們是長久以來相互依存的生命"]]}],
 casesTitle:"各地的森林，各有各的難題",
 casesLede:"都市林是全國性的議題，但每個案件的爭點不同。",
 cases:[
  {id:"qt",n:"橋頭糖廠百頃森林",place:"高雄・新市鎮第三期",now:"都委會 07.21 修正後通過，持續監督",
   p:"新市鎮三期要在糖廠旁開 60 米道路與住商用地，砍約十萬棵樹。這裡有螢火蟲、環頸雉等 8 種保育類動物，也有日治防空洞與五分車軌道。除了森林，本案還有程序與法律上的爭議。",
   asks:[
    "森林綠地剔除區段徵收，154 公頃泛公有地劃為公園，作都市林示範園區。",
    "本案不符「迅行變更」要件，應回到定期通盤檢討。",
    "台糖獨董擔任審查委員未利益迴避，相關會議應重開。",
    "1-1 道路改走替代路線，避開防空洞、興糖國小與典寶溪支流。",
    "會議紀錄應完整記載民眾發言，公民參與不應只限地主。"
   ],
   terms:[
    ["公益性與必要性","土地徵收條例第 3-2 條要求徵收前必須評估的兩件事。周邊仍有可住 20 萬人的閒置建地，我們認為兩者都不成立。"],
    ["區段徵收","政府把整區土地徵收後重新規劃，再發還部分給地主。本案的財務自償，被拿來當作不保留森林的理由。"],
    ["迅行變更","都市計畫法第 27 條的快速程序，限於配合中央重大設施。本案以一條道路之名，帶進 219 公頃的變更。"],
    ["利益迴避","審查委員與案件有利害關係時應自行迴避。台糖持有本案過半土地，台糖獨董卻擔任審查委員與主席。"],
    ["天然滯洪","林地與農地能吸收雨水。1996 年環評已示警開發「可能致下游產生洪泛災害」。"]
   ],
   src:[["07.21 新聞稿","2610"],["05.22 新聞稿","2580"],["05.27 新聞稿","2581"],["06.08 聲明","2587"]]},
  {id:"ym",n:"陽明山保變住・住 6-6",place:"台北・士林",deckTitle:"懶人包：陽明山坡地，不該再冒險開發",deck:[["yms/7.jpg","成為鍵盤超人，一起支持陽明山保變住回復保護區：議題簡介暨意見表達懶人包"],["yms/8.jpg","止開發，守護陽明山坡地：讓住 6-6 回復保護區，確保山坡地安全、維持生態豐富的自然環境、強化台北的氣候韌性"],["yms/9.jpg","陽明山坡地，不該再冒險開發：北市府預計將 19 處保變住回復保護區，住 6-6 也應一併回復"],["yms/10.jpg","什麼是「保變住」？原本屬於保護區的土地，後來被變更為附條件住宅區"],["yms/11.jpg","保變住地區開發流程示意"],["yms/12.jpg","住 6-6 不應成為例外：1993 年都委會決議未依限開發應回復保護區"],["yms/13.jpg","為什麼住 6-6 應回復保護區？人口負成長、極端氣候、棲地破碎、交通壅塞、污水處理廠承諾未兌現"],["yms/14.jpg","我們的主張：支持回復保護區，守住陽明山坡地安全"]],now:"北市府擬將 19 處回復保護區，住 6-6 因環評訴訟中擬維持原計畫",
   p:"1979 年北市府為了人口成長，把陽明山 25 處、465.5 公頃保護區劃為「保變住地區」。住 6-6 是第一件開發案，2001 年起在地媽媽們組成草山生態文史聯盟監督，蠻野協助打環評訴訟，2014 年勝訴確定。如今人口已負成長，北市府擬將 19 處回復保護區，面積最大的住 6-6 卻不在其中。",
   asks:[
    "支持 19 處保變住地區回復為保護區。",
    "住 6-6 未依限完成開發，應依 1993 年都委會決議回復保護區。",
    "陽明山是火山地質、坡地災害頻傳，不應再冒險開發山坡地。",
    "住 6-6 緊鄰陽明山國家公園，回復保護區可避免棲地破碎化。"
   ],
   terms:[
    ["保變住","原本是保護區、後來劃為可依特定程序申請開發的地區。完成整體開發前，空地原則上不能直接蓋房子。"],
    ["回復保護區","把尚未開發的保變住地區改回保護區，是本次通盤檢討的重點。"],
    ["通盤檢討","都市計畫定期的全面檢查，須先調查災害潛勢、人口與住宅供需、交通與公共設施容受力。"],
    ["氣候韌性","面對強降雨與坡地災害的承受能力。圓山落石事件顯示，人為水保設施無法取代避免開發。"]
   ],
   src:[["06.24 發言單","2596"],["07.05 投書","2604"],["06.29 行動攻略","2600"],["媽媽們的漫長奮戰","846"],["勝訴確定","905"]]}
 ],
 cta:"都市林是城市的韌性",
 tl:[
  {d:"1979",c:"ym",k:"背景",t:"北市府將陽明山 25 處、465.5 公頃保護區劃為「保變住地區」",p:"當時預期都市人口成長、住宅需求大增。",pr:"2604",prl:"見投書"},
  {d:"1993/03/22",c:"ym",k:"背景",t:"內政部都委會第 359 次會議：未依限完成開發者，應檢討恢復為保護區",pr:"https://www.nlma.gov.tw/filesys/file/chinese/committee/cpc/record/359record.pdf",prl:"會議紀錄"},
  {d:"1994",c:"qt",k:"背景",t:"高雄新市鎮特定區計畫公告（民國 83 年）",p:"過去 30 年未急著開發。",pr:"2612",prl:"見發言單"},
  {d:"2001/03",c:"ym",k:"背景",big:1,t:"社區媽媽發現住 6-6 山坡地開挖，組成「草山生態文史聯盟」",p:"蒐集資料、參與環評會議、發起連署、帶人上山勘查，並向監察院陳情。",pr:"846",prl:"見文章"},
  {d:"2002/04",c:"ym",k:"背景",t:"監察院糾正台北市政府",pr:"846",prl:"見文章"},
  {d:"2003/07",c:"ym",k:"背景",t:"「草山水道系統」審議通過為市定古蹟",pr:"846",prl:"見文章"},
  {d:"2013/09",c:"ym",k:"開庭・判決",t:"台北高等行政法院判決居民勝訴",p:"一審曾認為山下居民無權提告；最高行政法院肯認居民有權起訴，發回更審。",pr:"846",prl:"見文章"},
  {d:"2014/02/25",c:"ym",k:"開庭・判決",big:1,t:"最高行政法院駁回北市府上訴：住 6-6 撤銷環評案，居民勝訴確定",p:"土石方由 25 萬暴增到 58.6 萬立方公尺，北市府只用「變更內容對照表」放行。法院指出超挖就是違法，超挖的成果也不得使用。",pr:"905",prl:"見文章"},
  {d:"2020/10",c:"ym",k:"審查",t:"北市環評委員會決議：住 6-6 土方量與污水處理須重辦環評",p:"開發單位不服，訴願、行政訴訟接連敗訴後，2024 年 1 月上訴最高行政法院。",pr:"https://udn.com/news/story/7314/9665175",prl:"聯合報"},
  {d:"2024/01/19",c:"ym",k:"新聞稿・聲明",t:"實踐氣候轉型正義，讓草山山坡地保護區由住宅區回復成為保護區",pr:"2193"},
  {d:"2026/05/17",c:"qt",k:"記者會",t:"別讓橋頭糖廠「國家級都市林」，成為「螢火蟲之墓」！",p:"24 小時內排了現勘和兩次專案小組會議，分在三地。",pr:"2574"},
  {d:"2026/05/18",c:"qt",k:"審查",t:"都委會專案小組第 4 次會議發言單｜留下橋頭森林，守住城市韌性",pr:"2576",prl:"發言單"},
  {d:"2026/05/22",c:"qt",k:"記者會",t:"抗議違法徵收 154 頃公有地變建地，毀橋頭糖廠百頃森林生態滯洪文史",pr:"2580"},
  {d:"2026/05/27",c:"qt",k:"記者會",big:1,t:"台糖橋頭糖廠百頃森林變建地案，審查委員驚爆身兼地主台糖董事",pr:"2581"},
  {d:"2026/06/01",c:"qt",k:"新聞稿・聲明",t:"投書｜推動都市林 先護橋頭糖廠森林",pr:"2583",prl:"投書"},
  {d:"2026/06/05",c:"qt",k:"記者會",t:"響應世界環境日：呼籲搶救橋頭糖廠百頃森林，守護台糖全台萬頃平地造林",pr:"2586"},
  {d:"2026/06/08",c:"qt",k:"新聞稿・聲明",t:"抗議內政部國土署就「高雄新市鎮第三期發展區」區段徵收會議紀錄不實",p:"4 位質疑公益性、必要性的民眾發言與書面資料，都沒有列入會議紀錄。",pr:"2587"},
  {d:"2026/06/15",c:"qt",k:"記者會",t:"【台糖股東會前夕】為毀橋頭糖廠百頃森林炒地皮！",pr:"2591"},
  {d:"2026/06/22",c:"qt",k:"記者會",t:"圖利罪公開預警信：提醒台糖吳明昌董仔，不要成為下一個吳乃仁",pr:"2593"},
  {d:"2026/06/24",c:"qt",k:"記者會",t:"抗議「內政布」黑箱會議反民主、不公益、恐將圖利",p:"內政部原本限制非地主不得參加，經抗議後才讓團體進場發言。",pr:"2595"},
  {d:"2026/06/24",c:"qt",k:"審查",big:1,t:"內政部土地徵收審議小組第 326 次會議",p:"蔡雅瀅律師逐條指出區段徵收欠缺必要性與公益性。",pr:"2606",prl:"發言單"},
  {d:"2026/06/24",c:"ym",k:"審查",big:1,t:"臺北市都市計畫通盤檢討公展說明會發言單",p:"肯定 19 處回復保護區，並列出住 6-6 也應回復的六項理由。",pr:"2596",prl:"發言單"},
  {d:"2026/06/29",c:"ym",k:"推廣",t:"成為鍵盤超人，一起支持陽明山保變住回復保護區",p:"教民眾在 07.27 公展截止前，向北市府陳情表達意見。",pr:"2600",prl:"行動攻略"},
  {d:"2026/07/05",c:"ym",k:"新聞稿・聲明",t:"投書｜圓山落石對「保變住」的啟示",p:"落石受害地住 27 也是保變住地區；人為水保設施無法取代避免開發。",pr:"2604",prl:"投書"},
  {d:"2026/07/21",c:"qt",k:"記者會",big:1,t:"搶救橋頭糖廠百頃森林提雙贏解套方案",p:"提出 3 大解套方案；本案涉及 3 項違法，已以檢舉或告發形式行動。",pr:"2610"},
  {d:"2026/07/21",c:"qt",k:"審查",big:1,t:"內政部都委會第 1104 次會議：高雄新市鎮第三期修正後通過",p:"媒體與民眾被擋在會議室外。",pr:"2612",prl:"發言單"}
 ]
});
PJ.push({
 id:"reef",
 title:"守護藻礁・反三接",
 h1:"大潭藻礁<br><em>正被淤泥掩埋</em>",
 sub:"中油第三化石氣接收站（三接）蓋在桃園大潭藻礁海域。G2 外海暫置的 18 座沉箱擾動海流，淤泥覆蓋一級保育類柴山多杯孔珊瑚。三接的海岸利用許可已被法院撤銷確定，我們接著聲請停止執行南防波堤。",
 now:"海岸利用許可撤銷確定；南防波堤聲請停止執行中",
 issues:["2026-10","2026-11"],
 facts:[
  {n:"18",u:"座",l:"G2 外海暫置、擾動海流的沉箱"},
  {n:"95.4",u:"公頃",l:"被判決撤銷確定的三接海岸利用許可"},
  {n:"157",u:"場",l:"搶救大潭藻礁記者會（至 11.23）"},
  {n:"一",u:"級",l:"柴山多杯孔珊瑚的保育等級"}
 ],
 home:{
  id:"what",nav:"藻礁是什麼",kicker:"藻礁是什麼",
  title:"藻蓋房子、珊瑚定居、微藻供能",
  lede:"在桃園風浪強、水質混濁的海岸，三種生物分工維繫出獨特的潮間帶生態系。",
  items:[
   {h:"地形建築師：殼狀珊瑚藻",p:"會在細胞壁沉積碳酸鈣的紅藻，約 10–20 年才長 1 公分，數千年堆出厚約 4 公尺、布滿孔隙與潮池的礁體。大潭藻礁記錄到 22 種殼狀珊瑚藻。",s:[["環境資訊中心","https://www.e-info.org.tw/node/232997"]]},
   {h:"礁體定居者：柴山多杯孔珊瑚",p:"台灣原生石珊瑚，一級保育類。附著在藻礁上，生長在混濁度高、浪大的潮間帶，會伸出觸手捕捉浮游生物。",s:[["海保署","https://www.oca.gov.tw/ch/home.jsp?id=522&parentpath=0,298,386&mcustomize=ocamaritime_view.jsp&dataserno=202202250012"]]},
   {h:"能量供應者：共生藻",p:"住在珊瑚組織裡的單細胞微藻，靠光合作用提供珊瑚主要的養分。環境變差時共生藻離開，珊瑚白化；環境若沒有好轉，珊瑚會在一段時間內死亡。",s:[["我們的島","https://ourisland.pts.org.tw/content/11844"]]}
  ]
 },
 stages:["倡議","審查","訴訟","判決"],stage:3,
 askTitle:"停建南防波堤，撤除沉箱",
 asks:[
  "停建三接南防波堤。",
  "立即撤除 G2 外海 18 座暫置沉箱。",
  "公開藻礁與珊瑚的監測資料。",
  "劃設大潭藻礁野生動物保護區。",
  "經濟部公開道歉，並召開協調會。"
 ],
 askSrc:[["11.23 新聞稿","2635"],["11.10 新聞稿","2630"]],
 tl:[
  {d:"2025/05/05",k:"開庭・判決",t:"三接海岸利用許可案發回更審記者會",p:"最高行政法院把海岸利用許可部分發回台北高等行政法院。",pr:"2463"},
  {d:"2026/01/15",k:"記者會",t:"【三接霸凌 藻礁哀鳴】記者會",p:"搶救大潭藻礁第 152 場記者會。三接港灣工程改變海流，漂砂沉降在藻礁上方，退潮時已可見大片堆積。",pr:"2518"},
  {d:"2026/03/17",k:"開庭・判決",t:"三接外推案開庭"},
  {d:"2026/06/16",k:"開庭・判決",t:"三接外推案開庭"},
  {d:"2026/06/29",k:"記者會",t:"犧牲藻礁後 再犧牲白海豚？",p:"中油通霄至大潭第二條海底輸氣管線環評審查前召開記者會。",pr:"2601"},
  {d:"2026/07/07",k:"開庭・判決",t:"三接海岸利用許可開庭"},
  {d:"2026/08/20",k:"開庭・判決",big:1,t:"中油三接 95.4 公頃海岸利用許可違法 最高行政法院判決撤銷內政部處分確定",p:"最高行政法院 114 年度上字第 331 號判決：內政部海審會審查時，除「最小需用原則」外，其他要件都沒有審查，屬於違法。",pr:"2613",prl:"聲明"},
  {d:"2026/09/01",k:"開庭・判決",t:"三接外推案（觀塘工業港變更案）開庭"},
  {d:"2026/09/03",k:"記者會",t:"三接海岸利用許可判決撤銷確定記者會",pr:"2616"},
  {d:"2026/10/06",k:"法律行動",big:1,t:"聲請停止執行三接「南防波堤」記者會",p:"三接沒有南防波堤也已運轉超過一年半，不符合海岸管理法「最小需用」原則。",pr:"2625"},
  {d:"2026/10/19",k:"記者會",t:"通霄海域七條海管！化整為零 不做政策環評？",p:"戳破中油、經濟部昔日「三接無替代方案」的說法。",pr:"2629"},
  {d:"2026/10/20",k:"開庭・判決",t:"三接區港海岸利用許可開庭"},
  {d:"2026/10/29",k:"現勘・行動",t:"大潭藻礁現勘：淤泥就在眼前",p:"環境管理署會同中油與民間團體現勘，G2 淤泥堆積，柴山多杯孔珊瑚被泥覆蓋。"},
  {d:"2026/11/10",k:"記者會",big:1,t:"請經濟部吃淤泥大餐",p:"把淤泥端到經濟部門口，要求道歉、召開協調會、遷移 18 座暫置沉箱。經濟部承諾一週內回應。",pr:"2630"},
  {d:"2026/11/23",k:"記者會",big:1,t:"大潭藻礁淤泥堆積 要求政府面對生態危機",p:"經濟部未依承諾回覆。搶救大潭藻礁第 157 場記者會轉向總統府。",pr:"2635"}
 ],
 cta:"讓藻礁的求救被聽見"
});
PJ.push({
 id:"shalun",
 title:"南科沙崙園區・拒水電怪獸",
 h1:"別讓水電怪獸<br><em>吞掉沙崙的生態平衡</em>",
 sub:"南科四期沙崙園區為台積電量身打造，用電 2.7 GW、每天用水 31.2 萬噸，相當於既有台南園區用電增加 113%、台南市用水增加 33%。選址在鳳梨田等農地交織的草鴞生態熱區，草鴞只是這片棲地上的一員；區外補償地 99% 是密閉人工林，補不回原本的生態平衡。我們要求另覓替代場址。",
 now:"二階環評範疇界定中",
 issues:["2026-10"],tracks:false,
 facts:[
  {n:"2.7",u:"GW",l:"用電需求，台南園區用電增加 113%"},
  {n:"31.2",u:"萬噸/天",l:"用水需求，台南市用水增加 33%"},
  {n:"99",u:"%",l:"區外生態補償地是密閉人工林"},
  {n:"507",u:"公頃",l:"呼籲全區保留的沙崙農場面積"}
 ],
 stages:["倡議","一階環評","二階範疇界定","審查結論"],stage:2,
 blocks:[{id:"deck",kicker:"懶人包",title:"台灣有限的土地，難以承受之重",lede:"從超出環境負荷的用電、用水需求，到農地流失，看科學園區過度擴張的問題。",deck:[["shalun/1.jpg","南科沙崙：台灣有限的土地難以承受之重。南科沙崙園區不只影響生態，從超出環境負荷的用電、用水需求，和農地流失，來看科學園區過度擴張之問題"],["shalun/2.jpg","南科和沙崙園區簡介：台南園區 1–3 期 1,128 公頃，沙崙園區第 4 期 507 公頃，另有高雄、橋頭、楠梓、嘉義、屏東園區，南科正大量擴建中"],["shalun/3.jpg","用電要多少？沙崙園區 2.7 GW，相當於既有台南園區用電增加 113%；電力預計來自擴建中的高雄興達電廠，空污轉嫁高雄"],["shalun/4.jpg","綠電口號背後的衝擊：2.7 GW 需求換算至少 21.6 GW 光電、約 2.2 萬公頃土地，台南加高雄現有光電僅 4.6 GW"],["shalun/5.jpg","用水要多少？沙崙園區預估每日 31.2 萬 CMD，相當於既有台南園區增加 120%、台南市用水增加 33%；嘉南地區 2021、2023 年曾因缺水停灌"],["shalun/6.jpg","南科早已是水電大用戶：三個科學園區中，南科用水、用電都是第一名，且幾乎都來自台南園區"],["shalun/7.jpg","持續賤賣國土的台糖：自 2020 年起台糖已釋出至少 1,947 公頃土地給園區開發，許多位在草鴞棲地，累積影響不容忽視"],["shalun/8.jpg","垂涎土地的台南市政府：2026/4/7 國土審議時，台南市政府曾企圖將額外 400 多公頃農地變更為城鄉發展地區，後因爭議臨時撤回"],["shalun/9.jpg","是的，我們反對南科沙崙：水電需求超出環境負荷，有限的土地難以滿足過大的綠電需求，也引發後續更多農地開發；我們質疑其必要性、合理性、不可替代性"]]}],
 askTitle:"水電撐不住，生態也賠不起",
 asks:[
  "南科管理局另覓替代場址，提出比沙崙農場環境影響更小的替代方案，優先使用褐地。",
  "依環評法實質討論評估項目與調查方法；開發單位在範疇界定前就自行調查，應在會後依結論重新調查。",
  "落實國際 AR3T「迴避優先」原則，不能以滯洪池、公共綠地或域外人工林取代實質棲地。",
  "公開供水、供電承載力評估，成立「水資源供應協作平台」，讓利害關係人實質參與。",
  "生態數據不能動手腳：鳳梨田的生態功能不該在生物多樣性淨無損失（NNL）計算中算成零。"
 ],
 askSrc:[["05.27 新聞稿","2582"],["09.18 新聞稿","2622"]],
 tl:[
  {d:"2026/04/20",k:"推廣",t:"邀您連署 搶救沙崙草鴞"},
  {d:"2026/05/21",k:"推廣",t:"南科沙崙案 即將環評！"},
  {d:"2026/05/27",k:"記者會",big:1,t:"假生態 真毀滅！護沙崙草鴞 拒水電怪獸",p:"環評大會審查前，要求退回沙崙案、駁回大甲溪光明計畫；沙崙案是南部史上用水、用電需求最大的開發案。",pr:"2582"},
  {d:"2026/08/07",k:"現勘・行動",t:"沙崙現勘"},
  {d:"2026/09/18",k:"記者會",big:1,t:"南科沙崙園區案選址不當 滅農地毀生態",p:"環境部召開二階環評範疇界定會議；團體指出開發單位從 2025 年 6 月就先行調查，也未依法提出可行替代方案。",pr:"2622"},
  {d:"2026/10/01",k:"審查",t:"南科沙崙範疇界定會議"},
  {d:"2026/10/12",k:"審查",t:"南科沙崙範疇界定會議・現場紀錄"},
  {d:"2026/10/30",k:"推廣",t:"南科沙崙懶人包"}
 ],
 cta:"今日草鴞，明日人類"
});
PJ.push({
 id:"taichung-power",
 title:"監督中火擴建",
 h1:"擋下<em>全球最大</em><br>火力發電廠",
 sub:"台電計畫在台中火力發電廠加蓋燃氣一期、二期機組，光燃氣就有 8,100MW，足以讓中火成為全球最大的火力發電廠，6 座燃煤機組還會留著備用。地方居民提起行政訴訟，2026 年 10 月 8 日，臺北高等行政法院判決撤銷燃氣二期的環評結論。",
 now:"勝訴，燃氣二期環評結論被撤銷。關注環境部、台電是否上訴",win:1,
 issues:["2026-10","2026-11"],
 facts:[
  {n:"8,100",u:"MW",l:"燃氣一期加二期的總裝置容量"},
  {n:"6",u:"座",l:"燃氣計畫後仍留作備用的燃煤機組"},
  {n:"82",u:"倍",l:"甲烷 20 年內的暖化潛勢（相對二氧化碳）"},
  {n:"≈2",u:"成",l:"燃氣計畫完成後溫室氣體排放僅減少的幅度"}
 ],
 stages:["倡議","審查","訴訟","判決"],stage:4,
 askTitle:"我們呼籲環境部及台電",
 asks:[
  "放棄上訴，直接進入二階環評。",
  "考量地方環境承載力，燃氣二期裝置容量降到 2,600MW。",
  "參考燃氣一期環評承諾，訂出燃煤備用機組的啟動標準，燃煤與燃氣機組都要有落日計畫。",
  "甲烷逸漏納入溫室氣體評估，建立 MRV（監測、報告與查證）及 LDAR（洩漏偵測與修復）機制。",
  "評估全廠火力機組採用 CCUS（碳捕捉、利用與封存）的可行性，並適時採用。",
  "依法評估營運期間的空污，適用最新空品標準，提出環境保護對策。"
 ],
 askSrc:[["10.08 新聞稿","2626"]],
 extraSrc:"環境權保障基金會案件說明、公民行動影音紀錄資料庫 2025.07.11 新聞稿",
 threatsKicker:"環評的問題",
 threatsTitle:"全球最大火力發電廠，環評出了哪些問題？",
 threatsFig:`<svg viewBox="0 0 720 250" role="img" aria-label="長條圖：中火現有燃油加燃煤裝置容量 5,780MW；台電燃氣計畫一期 2,600MW、二期 5,500MW，合計 8,100MW，光燃氣就足以成為全球最大火力發電廠；燃氣完成後仍有 6 座燃煤機組留作備用。">
  <rect width="720" height="250" fill="#fefefe"/>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif">
    <text x="20" y="30" font-size="14" font-weight="700" fill="#572e10">中火現有燃油＋燃煤</text>
    <rect x="20" y="40" width="371" height="40" rx="6" fill="#8a7a6a"/>
    <text x="404" y="67" font-size="18" font-weight="700" fill="#572e10">5,780 MW</text>
    <text x="20" y="118" font-size="14" font-weight="700" fill="#572e10">台電燃氣計畫</text>
    <rect x="20" y="128" width="167" height="40" rx="6" fill="#c2a952"/>
    <rect x="189" y="128" width="353" height="40" rx="6" fill="#79641d"/>
    <g text-anchor="middle" font-size="13" font-weight="700"><text x="103" y="153" fill="#572e10">一期 2,600</text><text x="365" y="153" fill="#fefefe">二期 5,500</text></g>
    <text x="554" y="152" font-size="18" font-weight="700" fill="#a24c27">8,100 MW</text>
    <text x="554" y="172" font-size="12" font-weight="700" fill="#a24c27">全球最大火力發電廠</text>
    <text x="20" y="222" font-size="13" font-weight="700" fill="#572e10">完工後仍留作備用的燃煤機組</text>
    <g fill="#8a7a6a"><path d="M214 228v-24l6-6h8v30z"/><path d="M240 228v-24l6-6h8v30z"/><path d="M266 228v-24l6-6h8v30z"/><path d="M292 228v-24l6-6h8v30z"/><path d="M318 228v-24l6-6h8v30z"/><path d="M344 228v-24l6-6h8v30z"/></g>
    <text x="366" y="223" font-size="15" font-weight="700" fill="#572e10">× 6 座</text>
  </g>
</svg>`,
 threatsFigCap:"資料來源：蠻野 2026.10.08 新聞稿、環境權保障基金會案件說明。長條依裝置容量等比例繪製。",
 threats:[
  ["只走最快速的審查","全球最大的火力發電廠，卻被認定對環境無重大影響之虞，只開一次專案小組、一次環評大會，沒有表決也沒有共識決就通過。"],
  ["空污：標準用錯、營運期沒評","台電提供較寬鬆的舊空品標準；施工期間超標卻沒進二階環評；營運期間的空污也沒有依法評估。"],
  ["溫室氣體：可以排到 2050 年後","完工後排放仍有 21,160Kt，只比 2022 年少約 2 成；6 座燃氣與 6 座備用燃煤機組都沒有落日計畫。"],
  ["甲烷逸漏：完全沒評估","化石氣主要成分是甲烷，運輸、裝卸、儲存都會逸漏，增加溫室氣體，也可能造成爆炸、火災。"]
 ],
 blocks:[
  {after:"threats",id:"review",nav:"審查程序",kicker:"審查程序",title:"一期審得嚴，二期草草通過",lede:"同一座電廠的兩期燃氣計畫，審查密度差很多。",items:[
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="燃氣一期一階環評至少開了 4 次專案小組、1 次環評大會，並為燃煤備用機組訂出嚴格的啟動條件；燃氣二期只開 1 次專案小組、1 次環評大會，沒有任何啟動條件。">
  <rect width="320" height="180" fill="#fefefe"/>
  <line x1="160" y1="12" x2="160" y2="136" stroke="#e5dab6" stroke-width="2"/>
  <g fill="#c2a952"><rect x="22" y="38" width="26" height="26" rx="4"/><rect x="54" y="38" width="26" height="26" rx="4"/><rect x="86" y="38" width="26" height="26" rx="4"/><rect x="118" y="38" width="26" height="26" rx="4"/><rect x="227" y="38" width="26" height="26" rx="4"/></g>
  <g fill="#79641d"><rect x="60" y="88" width="40" height="26" rx="4"/><rect x="220" y="88" width="40" height="26" rx="4"/></g>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" text-anchor="middle">
    <text x="80" y="26" font-size="13" font-weight="700" fill="#572e10">燃氣一期</text><text x="240" y="26" font-size="13" font-weight="700" fill="#572e10">燃氣二期</text>
    <g font-size="11" fill="#572e10"><text x="80" y="80">專案小組 ≥4 次</text><text x="240" y="80">專案小組 1 次</text><text x="80" y="130">環評大會 1 次</text><text x="240" y="130">環評大會 1 次</text></g>
    <rect x="14" y="144" width="132" height="26" rx="13" fill="#79641d"/><text x="80" y="161" font-size="11" font-weight="700" fill="#fefefe">備用燃煤：嚴格啟動條件</text>
    <rect x="174" y="144" width="132" height="26" rx="13" fill="#fefefe" stroke="#a24c27" stroke-width="1.5"/><text x="240" y="161" font-size="11" font-weight="700" fill="#a24c27">備用燃煤：沒有啟動條件</text>
  </g>
</svg>`,h:"會議次數差很多",p:"燃氣一期在一階環評至少開了 4 次專案小組、1 次環評大會，並為燃煤備用機組訂出嚴格的啟動條件；燃氣二期只開 1 次專案小組、1 次環評大會，沒有任何啟動條件。",s:[["環境權保障基金會案件說明","https://erf.org.tw/legal-action/%E5%8F%B0%E4%B8%AD%E9%9B%BB%E5%BB%A0%E7%AC%AC%E4%BA%8C%E6%9C%9F%E6%96%B0%E5%BB%BA%E7%87%83%E6%B0%A3%E6%A9%9F%E7%B5%84/"]]},
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="環評大會沒有舉手投票，也沒有共識決，主席就逕行宣布通過。">
  <rect width="320" height="180" fill="#fefefe"/>
  <path d="M160 44V56H80V66M160 56H240V66M80 106V120H240V106M160 120V132" fill="none" stroke="#c2a952" stroke-width="2"/>
  <path d="M154 130l6 8 6-8z" fill="#a24c27"/>
  <rect x="100" y="14" width="120" height="30" rx="8" fill="#f1ebd8" stroke="#c2a952"/>
  <rect x="20" y="66" width="120" height="40" rx="8" fill="#fefefe" stroke="#e5dab6" stroke-width="2"/>
  <rect x="180" y="66" width="120" height="40" rx="8" fill="#fefefe" stroke="#e5dab6" stroke-width="2"/>
  <rect x="70" y="142" width="180" height="30" rx="8" fill="#a24c27"/>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" text-anchor="middle" font-weight="700">
    <text x="160" y="34" font-size="13" fill="#572e10">環評大會</text>
    <text x="80" y="84" font-size="12.5" fill="#572e10">舉手投票</text><text x="80" y="100" font-size="11" fill="#a24c27">✕ 沒有</text>
    <text x="240" y="84" font-size="12.5" fill="#572e10">共識決</text><text x="240" y="100" font-size="11" fill="#a24c27">✕ 沒有</text>
    <text x="160" y="162" font-size="13" fill="#fefefe">主席逕行宣布通過</text>
  </g>
</svg>`,h:"沒有表決，主席就宣布通過",p:"環評大會沒有舉手投票，也沒有詢問有無異議的共識決程序，主席就逕自宣布通過環評審查。",s:[["10.08 新聞稿","https://www.wildatheart.org.tw/posts/2626"],["環境權保障基金會案件說明","https://erf.org.tw/legal-action/%E5%8F%B0%E4%B8%AD%E9%9B%BB%E5%BB%A0%E7%AC%AC%E4%BA%8C%E6%9C%9F%E6%96%B0%E5%BB%BA%E7%87%83%E6%B0%A3%E6%A9%9F%E7%B5%84/"]]},
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="化石氣儲槽安全、燃煤減量規劃、空污及溫室氣體減量等事項，只要求會後補件納入定稿，沒有再開會實質討論。">
  <rect width="320" height="180" fill="#fefefe"/>
  <g fill="#f1ebd8" stroke="#c2a952"><rect x="14" y="18" width="130" height="40" rx="6"/><rect x="14" y="66" width="130" height="40" rx="6"/><rect x="14" y="114" width="130" height="40" rx="6"/></g>
  <path d="M146 38L196 82M146 86H196M146 134L196 92" fill="none" stroke="#c2a952" stroke-width="2"/>
  <rect x="198" y="58" width="108" height="56" rx="8" fill="#79641d"/>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" text-anchor="middle" font-weight="700">
    <g font-size="11.5" fill="#572e10"><text x="79" y="42">化石氣儲槽安全</text><text x="79" y="90">燃煤減量規劃</text><text x="79" y="138">空污・溫室氣體減量</text></g>
    <text x="252" y="83" font-size="13" fill="#fefefe">會後補件</text><text x="252" y="102" font-size="11" fill="#f1ebd8">納入定稿</text>
    <text x="252" y="142" font-size="11.5" fill="#a24c27">沒有再開會討論</text>
  </g>
</svg>`,h:"重要事項，留到會後補件",p:"化石氣儲槽安全、燃煤減量、空污及溫室氣體減量等重要事項，只要求台電補充納入定稿，沒有再就補正資料開會實質討論；參照最高行政法院 102 年度判字第 120 號判決，程序有瑕疵。",s:[["公民行動影音紀錄資料庫","https://www.civilmedia.tw/archives/133950"],["環境權保障基金會案件說明","https://erf.org.tw/legal-action/%E5%8F%B0%E4%B8%AD%E9%9B%BB%E5%BB%A0%E7%AC%AC%E4%BA%8C%E6%9C%9F%E6%96%B0%E5%BB%BA%E7%87%83%E6%B0%A3%E6%A9%9F%E7%B5%84/"]]}
  ]},
  {after:"threats",id:"air",nav:"空污",kicker:"空氣污染",title:"空污評估，標準用錯、期間漏評",items:[
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="2024 年 9 月 30 日《空氣品質標準》修正為較嚴的新標準；10 月 30 日環評大會審議時，台電提供的仍是較寬鬆的舊標準。">
  <rect width="320" height="180" fill="#fefefe"/>
  <line x1="24" y1="84" x2="296" y2="84" stroke="#c2a952" stroke-width="3"/>
  <circle cx="80" cy="84" r="8" fill="#79641d"/><circle cx="240" cy="84" r="8" fill="#a24c27"/>
  <rect x="20" y="104" width="120" height="34" rx="8" fill="#79641d"/>
  <rect x="180" y="104" width="120" height="34" rx="8" fill="#fefefe" stroke="#a24c27" stroke-width="1.5"/>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" text-anchor="middle" font-weight="700">
    <text x="80" y="36" font-size="12.5" fill="#572e10">2024.09.30</text><text x="80" y="58" font-size="12" fill="#79641d">空品標準修正</text>
    <text x="240" y="36" font-size="12.5" fill="#572e10">2024.10.30</text><text x="240" y="58" font-size="12" fill="#a24c27">環評大會</text>
    <text x="80" y="126" font-size="12" fill="#fefefe">新標準（較嚴）</text>
    <text x="240" y="126" font-size="12" fill="#a24c27">仍用舊標準</text>
    <text x="160" y="166" font-size="11.5" fill="#572e10">台電提供較寬鬆的舊標準送審</text>
  </g>
</svg>`,h:"標準修正了，送審仍用舊的",p:"《空氣品質標準》在 2024 年 9 月 30 日修正，10 月 30 日環評大會審議時，台電提供的仍是較寬鬆的舊標準，適用法規錯誤。",s:[["公民行動影音紀錄資料庫","https://www.civilmedia.tw/archives/133950"],["10.08 新聞稿","https://www.wildatheart.org.tw/posts/2626"]]},
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="施工期間無論用舊標準或新標準都超標，卻沒有進入二階環評；營運期間的空污則沒有依法評估。">
  <rect width="320" height="180" fill="#fefefe"/>
  <rect x="14" y="14" width="140" height="26" rx="13" fill="#e5dab6"/><rect x="166" y="14" width="140" height="26" rx="13" fill="#e5dab6"/>
  <g fill="#a24c27"><rect x="24" y="68" width="88" height="14" rx="3"/><rect x="24" y="114" width="88" height="14" rx="3"/></g>
  <g stroke="#572e10" stroke-width="2"><line x1="86" y1="62" x2="86" y2="88"/><line x1="72" y1="108" x2="72" y2="134"/></g>
  <rect x="176" y="54" width="120" height="76" rx="8" fill="#fefefe" stroke="#a24c27" stroke-width="1.5" stroke-dasharray="5 4"/>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" font-weight="700">
    <g text-anchor="middle" font-size="12.5" fill="#79641d"><text x="84" y="32">施工期間</text><text x="236" y="32">營運期間</text></g>
    <g font-size="11" fill="#572e10"><text x="24" y="60">舊標準</text><text x="24" y="106">新標準</text></g>
    <g font-size="11" fill="#a24c27"><text x="118" y="80">超標</text><text x="118" y="126">超標</text></g>
    <text x="236" y="98" font-size="16" text-anchor="middle" fill="#a24c27">沒有評估</text>
    <text x="84" y="162" font-size="12" text-anchor="middle" fill="#a24c27">沒進二階環評</text>
    <text x="236" y="162" font-size="12" text-anchor="middle" fill="#572e10">燃煤轉備用≠免評估</text>
  </g>
</svg>`,h:"施工期超標，營運期沒評",p:"無論用舊標準或新標準，施工期間都超標，卻沒有依法進入二階環評。台電主張算入燃煤減量後整體排放減少，但本案開發的是燃氣機組，燃煤轉備用只是減緩措施，營運期間的空污仍應依法評估。",s:[["環境權保障基金會案件說明","https://erf.org.tw/legal-action/%E5%8F%B0%E4%B8%AD%E9%9B%BB%E5%BB%A0%E7%AC%AC%E4%BA%8C%E6%9C%9F%E6%96%B0%E5%BB%BA%E7%87%83%E6%B0%A3%E6%A9%9F%E7%B5%84/"]]},
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="示意圖：台中、彰化、南投同屬中部空品區，中火的空污會擴散，環評時空污量可相互抵換，三地居民都是法律上的利害關係人。">
  <rect width="320" height="180" fill="#fefefe"/>
  <rect x="14" y="24" width="292" height="144" rx="18" fill="#f8f6ed" stroke="#c2a952" stroke-dasharray="5 4"/>
  <circle cx="124" cy="90" r="30" fill="#e5dab6"/><circle cx="96" cy="140" r="22" fill="#e5dab6"/><circle cx="204" cy="134" r="24" fill="#e5dab6"/>
  <path d="M60 70Q80 62 96 70M60 84Q72 110 84 122M62 76Q140 70 184 114" fill="none" stroke="#a24c27" stroke-width="1.5" stroke-dasharray="4 3"/>
  <path d="M40 92V66l6-6h8v32z" fill="#79641d"/>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" text-anchor="middle" font-weight="700">
    <text x="160" y="46" font-size="13" fill="#79641d">中部空品區</text>
    <text x="48" y="108" font-size="11" fill="#572e10">中火</text>
    <g font-size="12" fill="#572e10"><text x="124" y="95">台中</text><text x="96" y="145">彰化</text><text x="204" y="139">南投</text></g>
    <text x="256" y="78" font-size="13" fill="#572e10">原告 10 位</text><text x="256" y="96" font-size="11" fill="#79641d">住在中彰投</text>
  </g>
</svg>`,h:"空污不分縣界",p:"原告是住在台中、彰化、南投的 10 位居民。部分原告住處離中火超過 10 公里，但空污會擴散，中彰投同屬「中部空品區」，環評時空污量可相互抵換，居民都是法律上的利害關係人。",s:[["公民行動影音紀錄資料庫","https://www.civilmedia.tw/archives/133950"]]}
  ]},
  {after:"threats",id:"climate",nav:"淨零與甲烷",kicker:"氣候",title:"蓋到 2037 年，排到 2050 年後",items:[
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="長條圖：中火 2022 年溫室氣體排放 26,548Kt；燃氣計畫 2037 年完工後仍允許排放 21,160Kt，約只減 2 成；2050 年淨零目標為零，但計畫允許繼續排放到 2050 年後。">
  <rect width="320" height="180" fill="#fefefe"/>
  <rect x="40" y="40" width="60" height="110" fill="#8a7a6a"/>
  <rect x="130" y="62" width="60" height="88" fill="#c2a952"/>
  <rect x="230" y="62" width="60" height="88" fill="none" stroke="#a24c27" stroke-width="1.5" stroke-dasharray="5 4"/>
  <line x1="24" y1="150" x2="304" y2="150" stroke="#572e10" stroke-width="1.5"/>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" text-anchor="middle" font-weight="700">
    <text x="70" y="32" font-size="12" fill="#572e10">26,548 Kt</text>
    <text x="160" y="54" font-size="12" fill="#572e10">21,160 Kt</text>
    <text x="160" y="34" font-size="11" fill="#a24c27">約 −2 成</text>
    <text x="260" y="34" font-size="11" fill="#79641d">淨零目標：0</text>
    <text x="260" y="54" font-size="12" fill="#a24c27">仍可排放</text>
    <text x="260" y="114" font-size="24" fill="#a24c27">?</text>
    <g font-size="11.5" fill="#572e10"><text x="70" y="168">2022</text><text x="160" y="168">2037 完工後</text><text x="260" y="168">2050 之後</text></g>
  </g>
</svg>`,h:"只減 2 成，還能一直排",p:"依環境部數據，中火 2022 年溫室氣體排放 26,548Kt；燃氣計畫 2037 年完工後仍允許排放 21,160Kt，減量有限，而且可以繼續排到 2050 年後。碳捕捉、混氫燃燒的說明都只有寥寥數字。",s:[["環境權保障基金會案件說明","https://erf.org.tw/legal-action/%E5%8F%B0%E4%B8%AD%E9%9B%BB%E5%BB%A0%E7%AC%AC%E4%BA%8C%E6%9C%9F%E6%96%B0%E5%BB%BA%E7%87%83%E6%B0%A3%E6%A9%9F%E7%B5%84/"],["10.08 新聞稿","https://www.wildatheart.org.tw/posts/2626"]]},
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="《氣候變遷因應法》第 4 條訂 2050 年淨零排放、第 5 條要求逐步降低化石燃料依賴；中火的 6 座燃氣機組與 6 座備用燃煤機組卻都沒有落日計畫。">
  <rect width="320" height="180" fill="#fefefe"/>
  <rect x="14" y="20" width="136" height="140" rx="10" fill="#79641d"/>
  <rect x="170" y="20" width="136" height="140" rx="10" fill="#fefefe" stroke="#a24c27" stroke-width="1.5"/>
  <g fill="#c2a952"><circle cx="196" cy="64" r="6"/><circle cx="213" cy="64" r="6"/><circle cx="230" cy="64" r="6"/><circle cx="247" cy="64" r="6"/><circle cx="264" cy="64" r="6"/><circle cx="281" cy="64" r="6"/></g>
  <g fill="#8a7a6a"><rect x="190" y="94" width="12" height="12" rx="2"/><rect x="207" y="94" width="12" height="12" rx="2"/><rect x="224" y="94" width="12" height="12" rx="2"/><rect x="241" y="94" width="12" height="12" rx="2"/><rect x="258" y="94" width="12" height="12" rx="2"/><rect x="275" y="94" width="12" height="12" rx="2"/></g>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" text-anchor="middle" font-weight="700">
    <text x="82" y="44" font-size="12.5" fill="#fefefe">氣候變遷因應法</text>
    <g font-size="11" fill="#e5dab6"><text x="82" y="74">第 4 條</text><text x="82" y="122">第 5 條</text></g>
    <text x="82" y="92" font-size="12" fill="#fefefe">2050 淨零排放</text>
    <text x="82" y="140" font-size="10.5" fill="#fefefe">逐步降低化石燃料依賴</text>
    <text x="160" y="98" font-size="24" fill="#a24c27">≠</text>
    <text x="238" y="44" font-size="12.5" fill="#572e10">中火燃氣計畫</text>
    <g font-size="10.5" fill="#572e10"><text x="238" y="86">燃氣 6 座</text><text x="238" y="122">備用燃煤 6 座</text></g>
    <text x="238" y="146" font-size="12" fill="#a24c27">都沒有落日計畫</text>
  </g>
</svg>`,h:"與《氣候變遷因應法》衝突",p:"《氣候變遷因應法》第 4 條訂下 2050 年淨零排放，第 5 條要求擬定逐步降低化石燃料依賴的中長期策略。本案新設的燃氣機組與轉備用的燃煤機組，卻都沒有落日計畫。",s:[["公民行動影音紀錄資料庫","https://www.civilmedia.tw/archives/133950"],["10.08 新聞稿","https://www.wildatheart.org.tw/posts/2626"]]},
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="甲烷 20 年內的暖化潛勢約為二氧化碳的 82 倍；化石氣在運輸、裝卸、儲存的每個環節都可能逸漏。">
  <rect width="320" height="180" fill="#fefefe"/>
  <rect x="56" y="28" width="3" height="16" fill="#8a7a6a"/>
  <rect x="56" y="58" width="246" height="16" rx="3" fill="#a24c27"/>
  <g fill="#f1ebd8" stroke="#c2a952"><rect x="14" y="108" width="80" height="34" rx="8"/><rect x="120" y="108" width="80" height="34" rx="8"/><rect x="226" y="108" width="80" height="34" rx="8"/></g>
  <path d="M96 125h18M202 125h18" stroke="#79641d" stroke-width="2"/><path d="M112 120l6 5-6 5zM218 120l6 5-6 5z" fill="#79641d"/>
  <g fill="#a24c27"><path d="M54 150c-4 6-6 9-6 12a6 6 0 0 0 12 0c0-3-2-6-6-12z"/><path d="M160 150c-4 6-6 9-6 12a6 6 0 0 0 12 0c0-3-2-6-6-12z"/><path d="M266 150c-4 6-6 9-6 12a6 6 0 0 0 12 0c0-3-2-6-6-12z"/></g>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" font-weight="700">
    <g font-size="11.5" fill="#572e10"><text x="14" y="41">CO₂</text><text x="14" y="71">甲烷</text><text x="66" y="41">1</text></g>
    <text x="296" y="71" font-size="11.5" text-anchor="end" fill="#fefefe">82 倍（20 年）</text>
    <text x="160" y="98" font-size="11" text-anchor="middle" fill="#572e10">每個環節都可能逸漏</text>
    <g font-size="12" text-anchor="middle" fill="#572e10"><text x="54" y="130">運輸</text><text x="160" y="130">裝卸</text><text x="266" y="130">儲存</text></g>
  </g>
</svg>`,h:"甲烷逸漏，沒有評估",p:"甲烷 20 年內的暖化潛勢約為二氧化碳的 82 倍。2025 年 3 月，GHGSAT 衛星偵測到國內多處化石氣設施嚴重逸漏；同年 9 月，興達燃氣機組試運轉時因化石氣洩漏發生爆炸、火災。台電卻沒有評估甲烷逸漏的影響。",s:[["環境權保障基金會案件說明","https://erf.org.tw/legal-action/%E5%8F%B0%E4%B8%AD%E9%9B%BB%E5%BB%A0%E7%AC%AC%E4%BA%8C%E6%9C%9F%E6%96%B0%E5%BB%BA%E7%87%83%E6%B0%A3%E6%A9%9F%E7%B5%84/"],["10.08 新聞稿","https://www.wildatheart.org.tw/posts/2626"]]}
  ]},
  {after:"threats",id:"way-out",nav:"出路",kicker:"出路",title:"以節能與再生能源取代化石燃料",items:[
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="中火二期、協和四接、台電五接、三接二期等尚未完工的化石能源設施，應全面檢討，改以節能及再生能源取代。">
  <rect width="320" height="180" fill="#fefefe"/>
  <rect x="14" y="20" width="120" height="28" rx="14" fill="#79641d"/>
  <g fill="#f1ebd8" stroke="#c2a952"><rect x="14" y="58" width="120" height="28" rx="14"/><rect x="14" y="96" width="120" height="28" rx="14"/><rect x="14" y="134" width="120" height="28" rx="14"/></g>
  <path d="M142 92H184" stroke="#79641d" stroke-width="3"/><path d="M182 84l10 8-10 8z" fill="#79641d"/>
  <rect x="198" y="40" width="108" height="104" rx="12" fill="#79641d"/>
  <circle cx="252" cy="72" r="12" fill="#e5dab6"/>
  <g stroke="#e5dab6" stroke-width="2"><path d="M252 52v-6M252 98v-6M232 72h-6M278 72h-6"/></g>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" text-anchor="middle" font-weight="700">
    <text x="74" y="39" font-size="12" fill="#fefefe">中火二期</text>
    <g font-size="12" fill="#572e10"><text x="74" y="77">協和四接</text><text x="74" y="115">台電五接</text><text x="74" y="153">三接二期</text></g>
    <text x="164" y="80" font-size="11" fill="#79641d">全面檢討</text>
    <text x="252" y="114" font-size="13" fill="#fefefe">節能</text><text x="252" y="133" font-size="13" fill="#fefefe">再生能源</text>
  </g>
</svg>`,h:"尚未完工的，應該全面檢討",p:"《氣候變遷因應法》第 5 條第 3 項第 2 款要求擬定逐步降低化石燃料依賴的中長期策略。中火二期等尚未完工的化石能源設施，應全面檢討，改以低碳、低污染的節能及再生能源取代，避免橋接能源成為空污與碳排的枷鎖。",s:[["12.15 新聞稿","https://www.wildatheart.org.tw/posts/2646"]]},
   {img:`<svg viewBox="0 0 320 180" role="img" aria-label="地熱可以 24 小時發電，不是間歇性能源，不需以橋接為由讓化石燃料延命。">
  <rect width="320" height="180" fill="#fefefe"/>
  <circle cx="84" cy="90" r="54" fill="#f8f6ed" stroke="#79641d" stroke-width="4"/>
  <g stroke="#c2a952" stroke-width="2"><path d="M84 40v8M84 132v8M34 90h8M126 90h8"/></g>
  <rect x="148" y="112" width="166" height="30" rx="15" fill="#fefefe" stroke="#a24c27" stroke-width="1.5"/>
  <g font-family="'Noto Sans TC','PingFang TC',sans-serif" text-anchor="middle" font-weight="700">
    <text x="84" y="98" font-size="30" fill="#79641d">24</text><text x="84" y="118" font-size="11" fill="#572e10">小時</text>
    <text x="236" y="62" font-size="17" fill="#572e10">地熱</text>
    <text x="236" y="86" font-size="11.5" fill="#79641d">不是間歇性能源</text>
    <text x="231" y="132" font-size="10.5" fill="#a24c27">✕ 以「橋接」讓化石燃料延命</text>
  </g>
</svg>`,h:"中火除役，以再生能源替代",p:"2023 年，當時的總統參選人提出中火應陸續除役、積極用再生能源取代。蠻野投書主張，同樣的標準也應適用其他化石燃料電廠：地熱可以 24 小時發電，不需以「橋接」為藉口，讓化石燃料延命。",s:[["投書｜中火除役以再生能源替代，協和也應轉再生","https://www.wildatheart.org.tw/posts/2098"]]}
  ]}
 ],
 tl:[
  {d:"2018",k:"背景",t:"台電推行以氣代煤，提出中火燃氣一期、二期計畫",p:"一期 2,600MW、二期 5,500MW；中火現有燃油及燃煤總裝置容量 5,780MW。",pr:"2626",prl:"見新聞稿"},
  {d:"2024/10/30",k:"審查",big:1,t:"燃氣二期在環評大會通過一階環評",p:"只開了一次專案小組、一次環評大會；大會沒有表決也沒有共識決，主席就宣布通過，審議時用的還是修正前的舊空品標準。",pr:"2626",prl:"見新聞稿"},
  {d:"2025/07/11",k:"背景",big:1,t:"中彰投 10 位居民對環境部提起行政訴訟",p:"訴願遭駁回後，居民委由環境權保障基金會與蠻野的專職律師，向臺北高等行政法院請求撤銷燃氣二期環評結論。"},
  {d:"2026/03/04",k:"開庭・判決",t:"開庭"},
  {d:"2026/03/18",k:"審查",t:"台中電廠第二期新建燃氣機組計畫影響說明會"},
  {d:"2026/05/06",k:"開庭・判決",t:"開庭"},
  {d:"2026/08/06",k:"開庭・判決",t:"言詞辯論庭",p:"指出環評大會沒有表決也沒有共識決，主席就逕行通過；台電用較寬鬆的空品標準送審，也沒有評估營運期間的空污。"},
  {d:"2026/10/08",k:"開庭・判決",big:1,t:"地方居民成功撤銷全球最大火力發電廠環評許可",p:"臺北高等行政法院判決撤銷中火燃氣二期的環評結論。",pr:"2626"},
  {d:"2026/12/15",k:"新聞稿・聲明",t:"呼籲全面檢討中火二期等尚未完工的化石能源設施",p:"依《氣候變遷因應法》逐步降低化石燃料依賴，改以節能及再生能源取代。",pr:"2646",prl:"見新聞稿"}
 ],
 cta:"讓這場勝訴被更多人看見"
});
PJ.push({
 id:"tcc-hoping",
 title:"台泥和平廠代燒垃圾（德卡倫案）",
 h1:"部落要的是<br><em>真正的諮商同意</em>",
 sub:"台泥和平廠以「氣化爐」搭配水泥窯，代燒花蓮每天至少 150 公噸的生活垃圾，卻只做了較寬鬆的環境差異分析（環差）。和平廠與宜蘭德卡倫部落（澳花村）只有一橋之隔，部落六年多來從抗爭、環差、一審、二審調解走到更一審，訴求始終沒變。",
 now:"撤銷環差訴訟更一審進行中",
 issues:["2026-10","2026-11"],
 facts:[
  {n:"150",u:"公噸/天",l:"代燒的花蓮生活垃圾"},
  {n:"1",u:"橋之隔",l:"和平廠與德卡倫部落的距離"},
  {n:"6",u:"年多",l:"部落等待真正的諮商同意"},
  {n:"9",u:"個",l:"11.18 共同連署的團體"}
 ],
 milestone:{
  k:"重要判決・2025.06",
  h:"最高行政法院 112 年度上字第 487 號判決：傳統領域不區分公、私有土地",
  p:"最高行政法院明確指出，原住民族於傳統領域之既有管轄權與《原基法》第 21 條諮商同意權，不應以土地屬於公有或私有加以切割；廢棄原審判決並發回台北高等行政法院更一審審理。然而原民會至今仍未修正《劃設辦法》，德卡倫與克尼布部落持續在司法與政策現場要求實質檢視。",
  links:[
   ["最高行政法院 112 年度上字第 487 號行政判決（PDF）","https://laws.gov.taipei/law/Judge/JudgeExport/F,112,%E4%B8%8A,487,001?type=7"],
   ["最高行政法院判決報導（中央社）","https://www.cna.com.tw/news/asoc/202506250392.aspx"],
   ["更一審開庭記者會（蠻野）","https://www.wildatheart.org.tw/posts/2633"],
   ["諮商同意辦法修法建言（蠻野）","https://www.wildatheart.org.tw/posts/2458"],
   ["台泥和平廠爭議報導（公視新聞）","https://news.pts.org.tw/article/836336"]
  ]
 },
 home:{
  id:"fpic",
  nav:"什麼是諮商同意",
  kicker:"制度解說",
  title:"什麼是原住民族「諮商同意權（FPIC）」？",
  lede:"源自聯合國《原住民族權利宣言》與我國《原住民族基本法》第 21 條：政府或私人在原住民族土地或部落周邊一定範圍內，從事土地開發、資源利用、生態保育或學術研究，應諮商並取得部落同意或參與，原住民並得分享相關利益。部落同意，由部落會議議決。",
  items:[
   {
    img:`<svg viewBox="0 0 160 80" role="img" aria-label="在開發動工與處分前，先由部落圍坐閱覽完整資訊並自主討論"><rect width="160" height="80" fill="#f7e8df"/><line x1="16" y1="22" x2="144" y2="22" stroke="#d88a68" stroke-width="2" stroke-dasharray="3 3"/><circle cx="34" cy="22" r="5" fill="#a24c27"/><text x="34" y="13" font-size="8" font-weight="700" fill="#a24c27" text-anchor="middle">充分知情</text><circle cx="80" cy="22" r="5" fill="#a24c27"/><text x="80" y="13" font-size="8" font-weight="700" fill="#a24c27" text-anchor="middle">事前討論</text><circle cx="126" cy="22" r="5" fill="#d88a68"/><text x="126" y="13" font-size="8" font-weight="700" fill="#5c2713" text-anchor="middle">開發審查</text><ellipse cx="80" cy="63" rx="42" ry="8" fill="#fefefe" stroke="#a24c27" stroke-width="1.3"/><rect x="64" y="57" width="32" height="10" rx="2" fill="#f7e8df" stroke="#a24c27" stroke-width="1"/><g fill="#a24c27"><circle cx="44" cy="49" r="5.5"/><circle cx="66" cy="45" r="5.5"/><circle cx="94" cy="45" r="5.5"/><circle cx="116" cy="49" r="5.5"/></g></svg>`,
    h:"自由、事前且知情（Free, Prior, Informed）",
    p:"《原住民族權利宣言》第 32 條要求，國家在批准影響原住民族土地與資源的開發前，應透過原住民族自己的代表機構誠意協商，取得自由知情同意。重點不只是何時開會，而是整個過程是否真正自由、事前、知情：申請人的計畫內容、利益分享與共同參與管理的方式，都應先交給部落。",
    s:[
     ["蠻野〈台灣諮商同意的現況與展望〉簡報（2025.01）",""],
     ["〈部落會議、社區規程與原住民族參與空間〉講座簡報（2026.04.17）",""],
     ["蠻野諮商同意辦法修法建言","https://www.wildatheart.org.tw/posts/2458"]
    ]
   },
   {
    img:`<svg viewBox="0 0 160 80" role="img" aria-label="山脈與沖積扇相連的傳統領域不應依公有或私有地界切割"><rect width="160" height="80" fill="#f7e8df"/><path d="M0 80V44L34 20L66 42L98 22L134 40L160 30V80Z" fill="#d88a68"/><path d="M12 66C48 54 112 54 148 66" fill="none" stroke="#fefefe" stroke-width="2"/><line x1="80" y1="26" x2="80" y2="74" stroke="#a24c27" stroke-width="1.5" stroke-dasharray="3 3"/><circle cx="80" cy="50" r="10" fill="#fefefe" stroke="#a24c27" stroke-width="1.6"/><path d="M75 45L85 55M85 45L75 55" stroke="#a24c27" stroke-width="1.8"/><text x="44" y="74" font-size="8.5" font-weight="700" fill="#5c2713" text-anchor="middle">私有地</text><text x="116" y="74" font-size="8.5" font-weight="700" fill="#5c2713" text-anchor="middle">公有地</text></svg>`,
    h:"傳統領域不區分公、私有土地",
    p:"2017 年的《劃設辦法》把傳統領域限定為公有土地，排除私有地。最高行政法院 112 年度上字第 487 號判決認定，這項限制違反法律保留原則，也逾越了《原住民族基本法》第 21 條第 4 項的授權範圍。傳統領域早於現代的土地登記制度，形成時本來就沒有公私之分。",
    s:[
     ["最高行政法院 112 年度上字第 487 號判決（PDF）","https://laws.gov.taipei/law/Judge/JudgeExport/F,112,%E4%B8%8A,487,001?type=7"],
     ["中央社・112 上 487 號判決報導","https://www.cna.com.tw/news/asoc/202506250392.aspx"],
     ["〈台泥和平廠代燒垃圾與諮商同意行使範圍〉地理論壇簡報（2026.04.18）",""]
    ]
   },
   {
    img:`<svg viewBox="0 0 160 80" role="img" aria-label="水泥窯與氣化爐代燒生活垃圾帶來新增污染類型，應重新辦理環評與諮商"><rect width="160" height="80" fill="#f7e8df"/><rect x="17" y="34" width="22" height="36" rx="2" fill="#d88a68"/><rect x="45" y="26" width="20" height="44" rx="2" fill="#a24c27"/><path d="M49 20C51 14 59 14 61 20" fill="none" stroke="#a24c27" stroke-width="1.5"/><path d="M75 48H91" stroke="#a24c27" stroke-width="2"/><path d="M86 43L93 48L86 53" fill="none" stroke="#a24c27" stroke-width="1.8"/><text x="123" y="28" font-size="8.5" font-weight="700" fill="#5c2713" text-anchor="middle">重辦環評</text><rect x="103" y="36" width="40" height="34" rx="5" fill="#fefefe" stroke="#a24c27" stroke-width="1.5"/><text x="123" y="56" font-size="7.5" font-weight="700" fill="#a24c27" text-anchor="middle">新污染</text></svg>`,
    h:"變更性質與風險時，應重辦環評與諮商",
    p:"已核定的開發計畫要變更時，只有產業類別不變、污染總量不超過原核定量，才能用環境差異分析代替重新環評。台泥和平廠新設的再生資源利用中心，以氣化爐搭配水泥窯處理垃圾，屬於廢棄物再利用，與原本的水泥產業不同；基地位在沿海地區自然環境保護計畫的一般保護區、面積超過 1 公頃，和平廠區加上新設中心累計更達 56.3 公頃，都已達應實施環評的標準。",
    s:[
     ["〈台泥和平廠代燒垃圾與諮商同意行使範圍〉地理論壇簡報（2026.04.18）",""],
     ["蠻野・要求重辦環評起訴新聞稿","https://www.wildatheart.org.tw/posts/1822"],
     ["公視新聞・台泥和平廠爭議報導","https://news.pts.org.tw/article/836336"]
    ]
   },
   {
    img:`<svg viewBox="0 0 160 80" role="img" aria-label="部落主體與對等協商的天平與守護之眼"><rect width="160" height="80" fill="#f7e8df"/><polygon points="80,14 114,34 80,54 46,34" fill="#fefefe" stroke="#a24c27" stroke-width="1.8"/><polygon points="80,22 98,34 80,46 62,34" fill="#d88a68"/><circle cx="80" cy="34" r="5" fill="#a24c27"/><line x1="28" y1="66" x2="132" y2="66" stroke="#a24c27" stroke-width="1.6"/><circle cx="36" cy="66" r="3" fill="#a24c27"/><circle cx="80" cy="66" r="3" fill="#a24c27"/><circle cx="124" cy="66" r="3" fill="#a24c27"/></svg>`,
    h:"由部落主導議事，可以附條件同意",
    p:"鄉公所的角色是協助開會，議事應由部落依章程主導：何時開會、程序、申請案的性質、需要哪些資訊、議程與表決方式，都由部落決定。同意也不必一次全給，可以限定期限、分項同意、限制轉讓，或要求周邊地主同意。以礦業為例，相關公告草案讓部落與礦業權者共同訂定同意的效期，期滿前須重新進行諮商同意程序。",
    s:[
     ["〈部落會議、社區規程與原住民族參與空間〉講座簡報（2026.04.17）",""],
     ["蠻野・更一審開庭記者會訴求","https://www.wildatheart.org.tw/posts/2633"]
    ]
   },
   {
    img:`<svg viewBox="0 0 160 80" role="img" aria-label="德卡倫部落會議議決同意事項：部落全體家戶代表過半數出席，出席者過半數贊成才通過；說明會前，部落會議先確認申請資訊是否充足"><rect width="160" height="80" fill="#f7e8df"/><g font-size="7.5" fill="#5c2713"><text x="10" y="16">家戶代表出席</text><text x="10" y="40">出席者贊成</text></g><rect x="66" y="9" width="84" height="9" rx="4.5" fill="#fefefe" stroke="#d88a68"/><rect x="66" y="9" width="48" height="9" rx="4.5" fill="#a24c27"/><rect x="66" y="33" width="84" height="9" rx="4.5" fill="#fefefe" stroke="#d88a68"/><rect x="66" y="33" width="48" height="9" rx="4.5" fill="#a24c27"/><path d="M108 6V46" stroke="#5c2713" stroke-width="1" stroke-dasharray="2 2"/><text x="108" y="54" font-size="7" font-weight="700" fill="#5c2713" text-anchor="middle">過半數</text><rect x="10" y="60" width="140" height="14" rx="7" fill="#a24c27"/><text x="80" y="70" font-size="7.5" font-weight="700" fill="#fefefe" text-anchor="middle">德卡倫：先確認申請資訊是否充足</text></svg>`,
    h:"部落會議怎麼決定",
    p:"以德卡倫部落會議為例：同意事項須由部落全體原住民家戶代表過半數出席、出席者過半數贊成才通過，原則上不記名投票。一般流程是申請人經鄉公所把資訊轉給部落會議，部落會議在 15 天前通知、召開說明會，再表決；德卡倫多了一道步驟，先開會確認申請人提供的資訊是否充足，不足就退回補件。",
    s:[["蠻野〈台灣諮商同意的現況與展望〉簡報（2025.01）",""]]
   },
   {
    img:`<svg viewBox="0 0 160 80" role="img" aria-label="全國 737 個部落、550 個已成立的部落會議，原民會只有一位承辦人"><rect width="160" height="80" fill="#f7e8df"/><g text-anchor="middle"><text x="30" y="40" font-size="20" font-weight="700" fill="#a24c27">737</text><text x="30" y="54" font-size="7.5" fill="#5c2713">部落</text><text x="80" y="40" font-size="20" font-weight="700" fill="#a24c27">550</text><text x="80" y="54" font-size="7.5" fill="#5c2713">部落會議</text><text x="130" y="40" font-size="20" font-weight="700" fill="#5c2713">1</text><text x="130" y="54" font-size="7.5" fill="#5c2713">位承辦人</text></g><path d="M54 30V52M104 30V52" stroke="#d88a68" stroke-width="1"/><text x="80" y="72" font-size="7" fill="#5c2713" text-anchor="middle">原民會綜合規劃處</text></svg>`,
    h:"制度的缺口與修法方向",
    p:"實務上，部落會議章程常直接套用原民會範本，會議也多半只為第 21 條的同意事項召開；全國 737 個部落、550 個已成立的部落會議，原民會只由一位承辦人負責。修法方向包括：刪除第 21 條的「公有」二字、部落周邊範圍可參考環評的 10 公里標準，以及在鄉公所派駐受過訓練的專人，協助並記錄部落會議。",
    s:[["蠻野〈台灣諮商同意的現況與展望〉簡報（2025.01）",""]]
   }
  ]
 },
 stages:["發現代燒","環差通過","提起訴訟","更一審"],stage:3,
 askTitle:"重新環評，落實諮商同意",
 asks:[
  "傳統領域不應排除私有土地。原民會應儘速修正《原住民族土地或部落範圍土地劃設辦法》，落實最高行政法院判決意旨。",
  "反對以環評規模或開發規模設定諮商同意門檻。諮商同意是原住民族的集體權利，不應由開發量體決定。",
  "台泥和平廠代燒垃圾案應依法重新辦理環評，完整檢視氣化爐、廢棄物處理及水泥窯協同處理的實際開發性質。",
  "落實真正的諮商同意：事前提供充分、可理解的資訊，讓部落有時間、有空間自主討論。"
 ],
 askSrc:[["11.18 新聞稿","2633"]],
 tl:[
  {d:"2020",k:"背景",t:"部落發現台泥和平廠代燒垃圾",p:"台泥與花蓮縣環保局簽訂 BOO 契約，新設「DAKA 再生資源利用中心」，以既有兩座水泥窯加上新建一座氣化爐處理花蓮生活垃圾。",pr:"1822",prl:"見新聞稿"},
  {d:"2020/09/20",k:"背景",big:1,t:"台泥和平廠通過環差審查",p:"花蓮縣環保局環評委員會只以環境差異分析審查。台泥已歷經 3 次變更、4 次環差，部落族人卻沒有管道了解。",pr:"1822",prl:"見新聞稿"},
  {d:"2021/09/24",k:"開庭・判決",big:1,t:"針對台灣水泥和平廠設置氣化爐，澳花德卡倫部落提出行政訴訟，要求重辦環評",p:"德卡倫部落、蠻野、地球公民基金會等團體提告，首次開庭召開記者會。",pr:"1822"},
  {d:"2025/04/16",k:"新聞稿・聲明",t:"「諮商取得原住民族部落同意參與辦法」修正草案預告",p:"德卡倫案是推動修法的爭議案件之一。",pr:"2458"},
  {d:"2025/06",k:"開庭・判決",big:1,t:"最高行政法院判決：傳統領域不區分公有或私有土地",p:"112 年度上字第 487 號判決認為，原住民族在傳統領域上應有既有管轄權，不區分公、私有土地。原民會至今仍未修法。",pr:"2633",prl:"見新聞稿"},
  {d:"2026/01/21",k:"開庭・判決",t:"空污許可案準備程序（族人出席）"},
  {d:"2026/03/02",k:"開庭・判決",t:"空污許可案準備程序"},
  {d:"2026/04/17",k:"現勘・行動",t:"CET 澳花議題兩天一夜田野訪談團"},
  {d:"2026/05/06",k:"開庭・判決",t:"空污許可案準備程序"},
  {d:"2026/09/23",k:"開庭・判決",t:"空污許可案準備庭"},
  {d:"2026/10/29",k:"開庭・判決",t:"空污許可案言詞辯論"},
  {d:"2026/11/07",k:"現勘・行動",t:"蠻野澳花議題走讀（兩日）"},
  {d:"2026/11/18",k:"記者會",big:1,t:"台泥和平廠代燒垃圾案 更一審開庭記者會",p:"克尼布、德卡倫部落族人與民間團體在台北高等行政法院前召開記者會，9 個團體共同連署。",pr:"2633"},
  {d:"2026/11",k:"推廣",t:"政大 podcast 採訪：台泥諮商同意議題"}
 ],
 blocks:[{id:"walk",nav:"走讀澳花",kicker:"走讀",title:"走進德卡倫與澳花",lede:"從 4 月與海外留學機構 CET Taiwan 合辦的兩天一夜田野訪談，到 11 月蠻野自主帶領的議題走讀，我們搭火車來到和平與澳花，看見部落歷史、工業現場與循環實踐。",layout:"walk",more:{t:"看完整走讀紀實與全圖",u:"aohua-walk.html"},walks:[
  {d:"2026.04.17–18",t:"CET 澳花議題兩天一夜田野訪談團",items:[
   {f:"04-7768.jpg",c:"德卡倫部落的傳領與歷史"},
   {f:"04-7779.jpg",c:"水泥窯"},
   {f:"04-7805.jpg",c:"台泥即時監測系統看板"},
   {f:"2604-4.jpg",c:"緊鄰和平電廠與台泥廠的礫石灘"},
   {f:"04-7786.jpg",c:"諮商同意與 112 上 487 號判決脈絡"},
   {f:"04-7927.jpg",c:"狩獵自主管理與射箭體驗"},
   {f:"04-7952.jpg",c:"藤編體驗與部落歷史介紹"},
   {f:"04-7954.jpg",c:"澳花國小老樟樹與校園景觀"}]},
  {d:"2026.11.07–08",t:"蠻野澳花議題走讀",items:[
   {f:"11-1007.jpg",c:"和平工業區現場講解"},
   {f:"11-1064.jpg",c:"和平村和中吾谷子部落黑水虻循環據點"},
   {f:"11-1097.jpg",c:"部落殺豬與傳統分享文化"},
   {f:"11-1104.jpg",c:"傳統香蕉飯體驗"},
   {f:"11-1225.jpg",c:"和平車站地下穿越道"},
   {f:"11-1227.jpg",c:"和平車站月台"},
   {f:"11-1229.jpg",c:"遠眺和平車站本體與工業運輸動線"},
   {f:"11-1230.jpg",c:"台泥運礦專用鐵道與貨運列車"}]}
 ]}],
 extraSrc:"中央社、公視新聞，以及 2025–2026 年諮商同意研究與講座簡報",
 cta:"讓部落的聲音被聽見"
});
PJ.push({
 id:"wetland",
 title:"彰化海岸國際級濕地",
 h1:"劃設彰化海岸<br><em>國際級重要濕地</em>",
 sub:"彰化海岸是全台面積最大、最完整的泥質潮間帶，2009 年就被評選為全國第一名的國際級濕地，卻因國光石化等開發案延宕至今，仍沒有法定身分。如今又成為離岸風電、潮間帶光電覬覦的開發地。",
 now:"等待中央公告劃設",
 issues:["2026-02"],
 facts:[
  {n:"1.2",u:"萬公頃",l:"從彰濱工業區延伸到濁水溪口的潮間帶"},
  {n:"2009",u:"年",l:"被評選為全國第一名的國際級濕地"},
  {n:"10",u:"年",l:"濕地法實施至今，彰化海岸仍未劃設"},
  {n:"58",u:"%",l:"1950 年代到 2010 年台灣泥灘地減少比例"}
 ],
 stages:["評選","地方共識","中央審查","公告劃設"],stage:2,
 askTitle:"劃設國際級重要濕地，設立專責管理處",
 asks:[
  "彰化縣政府支持並提送彰化海岸劃設國際級重要濕地。",
  "中央各部會不再互踢皮球，公開劃設審查的具體時程與決策節點。",
  "成立專責的國家濕地管理處，維護從福興、芳苑、大城到濁水溪口潮間帶的完整性。",
  "不讓風光電開發持續踐踏彰化海岸濕地。"
 ],
 askSrc:[["02.02 新聞稿（公民行動影音紀錄資料庫轉載）","https://www.civilmedia.tw/archives/137569"]],
 extraSrc:"彰化縣環境保護聯盟 02.02 新聞稿",
 tl:[
  {d:"2009",k:"背景",big:1,t:"彰化海岸被評選為「國際級彰化海岸濕地」",p:"當時 76 處國家濕地中評鑑排名第一。"},
  {d:"2011",k:"背景",t:"國光石化撤案"},
  {d:"2023/09",k:"背景",t:"彰化海岸濕地發展方向座談會",p:"農、漁民從反對者轉為支持者，地方取得劃設共識。"},
  {d:"2026/01/13",k:"現勘・行動",t:"彰化濕地劃設現勘（與第四河川局）"},
  {d:"2026/02/02",k:"記者會",big:1,t:"濕地法十年！彰化海岸濕地劃設國際級重要濕地 設立專責管理處",p:"國際濕地日，與彰化縣環境保護聯盟等團體到彰化縣政府遞交請願書。",pr:"https://www.civilmedia.tw/archives/137569",prl:"新聞稿"}
 ],
 cta:"讓開發的詛咒到此為止"
});
/* 關鍵用語小圖：沿用頁面上方定義的犬、貓、穿山甲、人等圖形 */
const TI={
 hot:`<svg viewBox="0 0 160 80" role="img" aria-label="穿山甲生活的淺山被圈成生態熱區"><rect width="160" height="80" fill="#ece7f2"/><path d="M0 80V52L30 34L52 50L84 26L116 48L160 36V80Z" fill="#c9bcd9"/><g fill="none" stroke="#5b4a72" stroke-width="1.6" stroke-dasharray="4 3"><ellipse cx="80" cy="56" rx="62" ry="20"/></g><ellipse cx="80" cy="56" rx="40" ry="12" fill="#a594bf" opacity=".55"/><use href="#pgl" x="56" y="40" width="48" height="24"/></svg>`,
 tnr:`<svg viewBox="0 0 160 80" role="img" aria-label="遊蕩犬捕捉、絕育後送往收容處，不再放回森林"><rect width="160" height="80" fill="#ece7f2"/><rect y="66" width="160" height="14" fill="#c9bcd9"/><g fill="#a594bf"><circle cx="22" cy="34" r="14"/><rect x="19" y="44" width="6" height="22" fill="#5b4a72"/></g><use href="#dgs" x="44" y="40" width="44" height="25"/><g fill="#a594bf"><rect x="114" y="40" width="34" height="26"/><path d="M108 42L131 26L154 42Z"/></g><path d="M124 66V52H138V66" fill="#ece7f2"/><path d="M90 54H108M102 48L110 54L102 60" stroke="#5b4a72" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M60 36Q46 18 30 22" stroke="#5b4a72" stroke-width="1.8" fill="none" stroke-dasharray="3 3"/><path d="M40 16l8 8M48 16l-8 8" stroke="#5b4a72" stroke-width="2.6" stroke-linecap="round"/></svg>`,
 trap:`<svg viewBox="0 0 160 80" role="img" aria-label="會自己移動的遊蕩犬，像捕獸夾一樣追逐石虎"><rect width="160" height="80" fill="#ece7f2"/><rect y="66" width="160" height="14" fill="#c9bcd9"/><use href="#dgr" x="10" y="30" width="66" height="37"/><path d="M28 22L34 14L40 22L46 14L52 22L58 14L64 22" stroke="#5b4a72" stroke-width="2.4" fill="none" stroke-linejoin="round"/><path d="M26 24H66" stroke="#5b4a72" stroke-width="2.4" stroke-linecap="round"/><g stroke="#a594bf" stroke-width="2" stroke-linecap="round"><path d="M80 44H90M78 52H92"/></g><use href="#lpc" x="96" y="40" width="54" height="27"/></svg>`,
 owner:`<svg viewBox="0 0 160 80" role="img" aria-label="固定拿碗餵食的人，就是這群狗的飼主"><rect width="160" height="80" fill="#ece7f2"/><rect y="68" width="160" height="12" fill="#c9bcd9"/><use href="#hus" x="40" y="10" width="26" height="58"/><path d="M66 60H84Q83 66 75 66Q67 66 66 60Z" fill="#5b4a72"/><g transform="translate(220 0) scale(-1 1)"><use href="#dgs" x="88" y="40" width="44" height="25"/></g><g transform="translate(270 0) scale(-1 1)"><use href="#dgs" x="118" y="46" width="34" height="19"/></g><rect x="10" y="14" width="30" height="16" rx="8" fill="#5b4a72"/><text x="25" y="25.5" font-size="9" fill="#fefefe" text-anchor="middle">飼主</text></svg>`,
 feedok:`<svg viewBox="0 0 160 80" role="img" aria-label="責任餵食的三個條件：避開生態敏感區、避開易衝突地點、全數絕育"><rect width="160" height="80" fill="#ece7f2"/><path d="M14 48H40Q38 58 27 58Q16 58 14 48Z" fill="#5b4a72"/><g fill="#a594bf"><circle cx="20" cy="46" r="2.4"/><circle cx="27" cy="44" r="2.4"/><circle cx="34" cy="46" r="2.4"/></g><g font-size="10" fill="#5b4a72"><text x="70" y="24">不在生態敏感區</text><text x="70" y="44">不在易衝突地點</text><text x="70" y="64">全數絕育</text></g><g fill="none" stroke="#5b4a72" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M54 21l4 4 6-8M54 41l4 4 6-8M54 61l4 4 6-8"/></g></svg>`,
 quasi:`<svg viewBox="0 0 160 80" role="img" aria-label="管理遊蕩動物的團體，以虛線從人群連到牠們照顧的犬和貓，一起負責"><rect width="160" height="80" fill="#ece7f2"/><rect y="68" width="160" height="12" fill="#c9bcd9"/><use href="#hus" x="10" y="19" width="22" height="49.5"/><use href="#hus" x="28" y="10.2" width="26" height="58.5"/><use href="#hus" x="50" y="23.5" width="20" height="45"/><g fill="none" stroke="#5b4a72" stroke-width="1.6" stroke-dasharray="3 3" stroke-linecap="round"><path d="M48 16.5Q80 12 92 44"/><path d="M48 16.5Q112 14 132 54"/></g><g transform="translate(184 0) scale(-1 1)"><use href="#dgs" x="72" y="42" width="40" height="23"/></g><g transform="translate(268 0) scale(-1 1)"><use href="#ctb" x="116" y="52" width="36" height="18"/></g><path d="M138 8L150 12V22Q150 30 138 34Q126 30 126 22V12Z" fill="#a594bf" stroke="#5b4a72" stroke-width="1.4"/><path d="M133 21l4 4 7-8" stroke="#fefefe" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
 vet:`<svg viewBox="0 0 160 80" role="img" aria-label="獸醫拿著評估表，評估重病、傷殘的動物"><rect width="160" height="80" fill="#ece7f2"/><rect y="62" width="160" height="18" fill="#c9bcd9"/><rect x="50" y="56" width="90" height="6" rx="2" fill="#a594bf"/><use href="#dgl" x="56" y="30" width="72" height="29"/><use href="#hus" x="12" y="6" width="26" height="58"/><rect x="36" y="20" width="16" height="21" rx="2" fill="#fefefe" stroke="#5b4a72" stroke-width="1.6"/><rect x="40" y="18" width="8" height="4" rx="1" fill="#5b4a72"/><g stroke="#a594bf" stroke-width="1.4" stroke-linecap="round"><path d="M39 27H49M39 31H49M39 35H45"/></g><path d="M140 14v14M133 21h14" stroke="#5b4a72" stroke-width="4" stroke-linecap="round"/></svg>`,
 edge:`<svg viewBox="0 0 160 80" role="img" aria-label="設施切進森林後，邊緣地帶出現外來種與干擾"><rect width="160" height="80" fill="#ece7f2"/><g fill="#a594bf"><circle cx="14" cy="30" r="14"/><circle cx="36" cy="24" r="16"/><circle cx="124" cy="24" r="16"/><circle cx="146" cy="30" r="14"/><circle cx="20" cy="54" r="14"/><circle cx="140" cy="54" r="14"/></g><rect x="54" y="0" width="52" height="80" fill="#c9bcd9" opacity=".7"/><g fill="#5b4a72"><rect x="64" y="36" width="32" height="26"/><path d="M60 38L80 24L100 38Z"/></g><rect x="76" y="48" width="8" height="14" fill="#ece7f2"/><g fill="#5b4a72"><circle cx="54" cy="18" r="2"/><circle cx="50" cy="40" r="2"/><circle cx="55" cy="66" r="2"/><circle cx="106" cy="16" r="2"/><circle cx="110" cy="44" r="2"/><circle cx="105" cy="68" r="2"/></g><path d="M44 30H52M44 30l3-3M44 30l3 3M116 50H108M116 50l-3-3M116 50l-3 3" stroke="#5b4a72" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`,
 alien:`<svg viewBox="0 0 160 80" role="img" aria-label="家犬的家在人身邊，不在野外"><rect width="160" height="80" fill="#ece7f2"/><rect y="66" width="160" height="14" fill="#c9bcd9"/><g fill="#a594bf"><rect x="16" y="36" width="54" height="30"/><path d="M8 38L43 14L78 38Z"/></g><rect x="38" y="48" width="12" height="18" fill="#ece7f2"/><use href="#dgs" x="58" y="45" width="38" height="21"/><g fill="#c9bcd9"><circle cx="138" cy="34" r="16"/><rect x="135" y="44" width="6" height="22" fill="#a594bf"/></g></svg>`,
 onehealth:`<svg viewBox="0 0 160 80" role="img" aria-label="One Health：人、台灣原生動物（台灣藍鵲、穿山甲、食蟹獴）與森林三個圓彼此重疊，重疊越多顏色越深"><defs><mask id="ohm"><rect width="160" height="80" fill="#fff"/><g fill="#000" stroke="#000" stroke-width="2.4"><circle cx="80" cy="10" r="3.4"/><path d="M72.8 22Q72.8 14.4 80 14.4Q87.2 14.4 87.2 22Z"/></g></mask></defs><rect width="160" height="80" fill="#ece7f2"/><g fill="#a594bf" fill-opacity=".42"><circle cx="80" cy="26" r="24"/><circle cx="64" cy="54" r="24"/><circle cx="96" cy="54" r="24"/></g><g fill="#5b4a72"><g mask="url(#ohm)"><circle cx="71.5" cy="12.6" r="2.7"/><path d="M66.6 22.4Q66.6 16.8 71.5 16.8Q76.4 16.8 76.4 22.4Z"/><circle cx="88.5" cy="12.6" r="2.7"/><path d="M83.6 22.4Q83.6 16.8 88.5 16.8Q93.4 16.8 93.4 22.4Z"/></g><circle cx="80" cy="10" r="3.4"/><path d="M72.8 22Q72.8 14.4 80 14.4Q87.2 14.4 87.2 22Z"/><circle cx="46.2" cy="39.8" r="2.1"/><path d="M44.4 38.9L42 40.2L44.4 41.1Z"/><path d="M45.2 41Q45.6 44 49 45.3Q51.8 46.3 53.6 45.2L63 49.4Q64 49.9 63 50.1L52.4 46.1L53.4 44.8Q53.8 42.4 52.4 40.8Q50 38.2 46.8 38.2Z"/><path d="M53.2 43.6L61.6 47.8L60.9 48.5L52.8 45.2Z"/><path d="M48.6 45.4V47.8M50.6 45.9V47.8" stroke="#5b4a72" stroke-width=".6" stroke-linecap="round"/><path d="M44.6 48H56" stroke="#5b4a72" stroke-width=".9" stroke-linecap="round"/><path d="M51 66.6Q52.2 65.9 53 66.4L53.4 66Q56 65.2 61 66.4Q64.6 67.3 67.6 70.4Q69.2 72.4 66.8 72.4Q63.8 71.8 61.6 70.6L61.2 73.4H60L59.8 71.2Q55.4 71.8 52.8 71.4L52.6 73.4H51.4L51.2 70.8Q49 70.3 47.4 69.4Q48.8 67.6 51 66.6Z"/></g><path fill="#5b4a72" d="M42.6 60.8Q47.6 59.2 51.4 56.8Q54 52.4 58 52.6Q61.2 53 62.6 56L65 58.2Q63 58.8 61.4 58.6L60.8 60.4H59.6V59.2Q56 59.8 53.6 59.2L53.4 60.4H52.2V58.8Q48.4 60.6 42.6 61.6Z"/><g fill="#5b4a72"><path d="M100 52L95.4 59H97.6L94.4 64.6H97.4L94 70.4H99.2V74H100.8V70.4H106L102.6 64.6H105.6L102.4 59H104.6Z"/><path d="M109 57L105.6 62.4H107.4L105 67H107.4L105 71.4H108.4V74H109.6V71.4H113L110.6 67H113L110.6 62.4H112.4Z"/><rect x="93" y="73.6" width="20" height="1.2" rx=".6"/></g></svg>`,
 consensus:`<svg viewBox="0 0 160 80" role="img" aria-label="圍桌討論，各方意見被考量"><rect width="160" height="80" fill="#ece7f2"/><g transform="translate(0 7)"><ellipse cx="80" cy="54" rx="44" ry="12" fill="#a594bf"/><g fill="#8a76a6"><circle cx="40" cy="40" r="7"/><circle cx="80" cy="30" r="7"/><circle cx="120" cy="40" r="7"/></g><g fill="#fefefe" stroke="#5b4a72" stroke-width="1.2"><path d="M22 10H48V24H34L30 29V24H22Z"/><path d="M68 2H94V16H86L82 21V16H68Z"/><path d="M112 10H138V24H130L126 29V24H112Z"/></g><g stroke="#a594bf" stroke-width="1.6" stroke-linecap="round"><path d="M27 15H43M27 19H38M73 7H89M73 11H84M117 15H133M117 19H128"/></g></g></svg>`
}; /* TI end */
PJ.push({
 id:"wildlife",
 title:"野生動物・遊蕩犬貓管理",
 h1:"讓犬貓回家，<br><em>讓野生動物安心生活</em>",
 sub:"野生動物不只住在深山。穿山甲在淺山、白鼻心在城市、草鴞在農田、鳳頭蒼鷹在公園和校園、小鳥在行道樹上，牠們的生活和我們高度重疊，也都可能成為遊蕩犬貓的獵物。保育與動物福利並不對立：犬貓應回到有人照顧、有人負責的體系。",
 now:"持續推動生態熱區禁餵、餵食者負責與收容制度正常化",
 issues:[],
 facts:[
  {n:"8",u:"成",l:"已知死因的追蹤幼年穿山甲，死於犬隻攻擊"},
  {n:"4",u:"成",l:"已知死亡的追蹤石虎，死於或高度疑似死於犬攻擊"},
  {n:"16<i class=\"u\">萬</i>",u:"隻",l:"長期遊蕩在野外的犬隻"},
  {n:"2,500<sup>+</sup>",u:"件/年",l:"撞擊動物造成人員受傷的交通事故"}
 ],
 home:{
  kicker:"牠們在哪裡",
  title:"野生動物與遊蕩犬貓，生活在同一片土地",
  lede:"林務局委託屏科大分析全台 183 個長期監測樣點，77.6% 拍到狗（<a href=\"https://www.twreporter.org/a/6-years-after-no-kill-policy-adopted-conflict-with-wildlife\" target=\"_blank\" rel=\"noopener\">報導者</a>）。交疊的地方無法一一列舉，以下是研究與新聞記錄到的八個例子。",
  items:[
   {h:"淺山｜苗栗、台中：石虎",p:"每一台拍到石虎的自動相機，也都拍到狗。台中石虎棲地 2020–2022 年，遊蕩犬出現頻率比前期增加近一倍，遊蕩貓增加超過十倍。",s:[["報導者","https://www.twreporter.org/a/6-years-after-no-kill-policy-adopted-conflict-with-wildlife"],["06.25 新聞稿","https://wildatheart.org.tw/posts/2599"]],
    img:`<svg style="position:absolute;width:0;height:0" aria-hidden="true"><defs><symbol id="dgr" viewBox="0 0 100 56"><path fill="#5b4a72" d="M22 24C38 18 56 18 68 21L76 12L77 2L81 9L83 3L86 11L95 15Q99 17 96 20L86 22L80 27L72 36Q60 40 48 34Q38 34 30 36Q20 34 22 24Z"/><path fill="none" stroke="#5b4a72" stroke-linecap="round" stroke-linejoin="round" stroke-width="5" d="M70 32L82 42L90 44M66 34L74 46L78 52M30 32L18 42L8 44M34 34L30 46L24 52"/><path fill="none" stroke="#5b4a72" stroke-linecap="round" stroke-width="4" d="M23 24Q8 18 14 4"/><circle cx="86" cy="14.5" r="1.6" fill="#ece7f2"/></symbol><symbol id="dgs" viewBox="0 0 100 56"><path fill="#5b4a72" d="M22 24C38 18 56 18 68 21L76 12L77 2L81 9L83 3L86 11L95 15Q99 17 96 20L86 22L80 27L72 36Q60 40 48 34Q38 34 30 36Q20 34 22 24Z"/><path fill="none" stroke="#5b4a72" stroke-linecap="round" stroke-linejoin="round" stroke-width="5" d="M70 33L71 54M64 35L63 54M30 33L26 44L28 54M36 34L33 44L35 54"/><path fill="none" stroke="#5b4a72" stroke-linecap="round" stroke-width="4" d="M23 24Q8 18 14 4"/><circle cx="86" cy="14.5" r="1.6" fill="#ece7f2"/></symbol><symbol id="dgl" viewBox="0 0 100 40"><path fill="#5b4a72" d="M18 30C30 22 56 22 68 24L76 14L77 4L81 11L83 5L86 13L95 17Q99 19 96 22L86 24L80 30L74 36H20Q14 34 18 30Z"/><path fill="none" stroke="#5b4a72" stroke-linecap="round" stroke-width="5" d="M72 35L92 37M30 35L44 37"/><path fill="none" stroke="#5b4a72" stroke-linecap="round" stroke-width="4" d="M19 31Q6 32 3 36"/><path d="M84 15.5q2 1.5 4 0" stroke="#ece7f2" stroke-width="1.4" fill="none"/></symbol><symbol id="ctb" viewBox="0 0 112 56"><path fill="#5b4a72" d="M20 34C30 24 52 22 64 26L72 22L73 12L78 18L82 12L84 20Q92 24 89 30L82 33L74 36Q60 42 44 38Q30 40 22 40Q16 38 20 34Z"/><path fill="none" stroke="#5b4a72" stroke-linecap="round" stroke-linejoin="round" stroke-width="4.5" d="M74 34L86 44L90 46M68 36L74 48L78 50M28 38L20 46L30 50M36 38L32 48L42 50"/><path fill="none" stroke="#5b4a72" stroke-linecap="round" stroke-width="3.5" d="M21 35Q2 34 6 18Q8 10 14 12"/><circle cx="81" cy="23" r="1.5" fill="#ece7f2"/><path d="M89 32.5L82.5 35.5L83.5 38.5L90 35.5Z" fill="#8a76a6" stroke="#5b4a72" stroke-width=".6"/><ellipse cx="96.5" cy="33.5" rx="8" ry="4.6" fill="#a594bf" stroke="#5b4a72" stroke-width=".8"/><path d="M90 33Q96 28.5 102.5 31.5Q99 35.5 91 35Z" fill="#8a76a6"/><path d="M93 32.5l4-1M94 34l4-1" stroke="#5b4a72" stroke-width=".5"/><circle cx="104.5" cy="32" r="3.3" fill="#a594bf" stroke="#5b4a72" stroke-width=".8"/><circle cx="105.4" cy="31.2" r=".7" fill="#5b4a72"/><path d="M107.5 31.4L111 32.6L107.5 33.6Z" fill="#5b4a72"/><path d="M95 38L94 41.5M98.5 38L99 41.5" stroke="#5b4a72" stroke-width=".8" stroke-linecap="round"/><g fill="#a594bf"><path d="M100 18q3-4 7-3q-3 4-7 3Z"/><path d="M91 9q2-3 5-2q-2 3-5 2Z"/></g></symbol><symbol id="pgl" viewBox="0 0 100 50"><clipPath id="pgc"><path d="M8 40Q14 30 30 24C40 10 66 8 78 22Q86 28 96 38L92 40Q84 38 78 40L70 42Q50 44 34 38Q20 40 8 40Z"/></clipPath><path fill="#8a76a6" d="M8 40Q14 30 30 24C40 10 66 8 78 22Q86 28 96 38L92 40Q84 38 78 40L70 42Q50 44 34 38Q20 40 8 40Z"/><path clip-path="url(#pgc)" fill="none" stroke="#5b4a72" stroke-width="1.1" stroke-linecap="round" d="M6 9q-4 3 0 6M12 9q-4 3 0 6M18 9q-4 3 0 6M24 9q-4 3 0 6M30 9q-4 3 0 6M36 9q-4 3 0 6M42 9q-4 3 0 6M48 9q-4 3 0 6M54 9q-4 3 0 6M60 9q-4 3 0 6M66 9q-4 3 0 6M72 9q-4 3 0 6M78 9q-4 3 0 6M9 14q-4 3 0 6M15 14q-4 3 0 6M21 14q-4 3 0 6M27 14q-4 3 0 6M33 14q-4 3 0 6M39 14q-4 3 0 6M45 14q-4 3 0 6M51 14q-4 3 0 6M57 14q-4 3 0 6M63 14q-4 3 0 6M69 14q-4 3 0 6M75 14q-4 3 0 6M81 14q-4 3 0 6M6 19q-4 3 0 6M12 19q-4 3 0 6M18 19q-4 3 0 6M24 19q-4 3 0 6M30 19q-4 3 0 6M36 19q-4 3 0 6M42 19q-4 3 0 6M48 19q-4 3 0 6M54 19q-4 3 0 6M60 19q-4 3 0 6M66 19q-4 3 0 6M72 19q-4 3 0 6M78 19q-4 3 0 6M9 24q-4 3 0 6M15 24q-4 3 0 6M21 24q-4 3 0 6M27 24q-4 3 0 6M33 24q-4 3 0 6M39 24q-4 3 0 6M45 24q-4 3 0 6M51 24q-4 3 0 6M57 24q-4 3 0 6M63 24q-4 3 0 6M69 24q-4 3 0 6M75 24q-4 3 0 6M81 24q-4 3 0 6M6 29q-4 3 0 6M12 29q-4 3 0 6M18 29q-4 3 0 6M24 29q-4 3 0 6M30 29q-4 3 0 6M36 29q-4 3 0 6M42 29q-4 3 0 6M48 29q-4 3 0 6M54 29q-4 3 0 6M60 29q-4 3 0 6M66 29q-4 3 0 6M72 29q-4 3 0 6M78 29q-4 3 0 6M9 34q-4 3 0 6M15 34q-4 3 0 6M21 34q-4 3 0 6M27 34q-4 3 0 6M33 34q-4 3 0 6M39 34q-4 3 0 6M45 34q-4 3 0 6M51 34q-4 3 0 6M57 34q-4 3 0 6M63 34q-4 3 0 6M69 34q-4 3 0 6M75 34q-4 3 0 6M81 34q-4 3 0 6M6 39q-4 3 0 6M12 39q-4 3 0 6M18 39q-4 3 0 6M24 39q-4 3 0 6M30 39q-4 3 0 6M36 39q-4 3 0 6M42 39q-4 3 0 6M48 39q-4 3 0 6M54 39q-4 3 0 6M60 39q-4 3 0 6M66 39q-4 3 0 6M72 39q-4 3 0 6M78 39q-4 3 0 6"/><path fill="#a594bf" d="M84 26Q90 31 96 38L92 40Q86 37 82 34Z"/><path fill="none" stroke="#5b4a72" stroke-linecap="round" stroke-width="4" d="M76 40L80 47M44 41L42 47"/><path fill="none" stroke="#5b4a72" stroke-linecap="round" stroke-width="1.6" d="M80 47L85 48M42 47L47 47.5"/><path d="M84 30.5q1.6-1.2 3 0" stroke="#5b4a72" stroke-width="1.3" fill="none"/></symbol><symbol id="pgs" viewBox="0 0 100 50"><clipPath id="pgsc"><path d="M22 27.5Q26 25 30 24C40 10 66 8 78 22Q86 28 96 38L92 40Q84 38 78 40L70 42Q50 44 34 38Q27 39.5 22 39.5L19 36L23 33L19 30Z"/></clipPath><path fill="#8a76a6" d="M22 27.5Q26 25 30 24C40 10 66 8 78 22Q86 28 96 38L92 40Q84 38 78 40L70 42Q50 44 34 38Q27 39.5 22 39.5L19 36L23 33L19 30Z"/><path clip-path="url(#pgsc)" fill="none" stroke="#5b4a72" stroke-width="1.1" stroke-linecap="round" d="M6 9q-4 3 0 6M12 9q-4 3 0 6M18 9q-4 3 0 6M24 9q-4 3 0 6M30 9q-4 3 0 6M36 9q-4 3 0 6M42 9q-4 3 0 6M48 9q-4 3 0 6M54 9q-4 3 0 6M60 9q-4 3 0 6M66 9q-4 3 0 6M72 9q-4 3 0 6M78 9q-4 3 0 6M9 14q-4 3 0 6M15 14q-4 3 0 6M21 14q-4 3 0 6M27 14q-4 3 0 6M33 14q-4 3 0 6M39 14q-4 3 0 6M45 14q-4 3 0 6M51 14q-4 3 0 6M57 14q-4 3 0 6M63 14q-4 3 0 6M69 14q-4 3 0 6M75 14q-4 3 0 6M81 14q-4 3 0 6M6 19q-4 3 0 6M12 19q-4 3 0 6M18 19q-4 3 0 6M24 19q-4 3 0 6M30 19q-4 3 0 6M36 19q-4 3 0 6M42 19q-4 3 0 6M48 19q-4 3 0 6M54 19q-4 3 0 6M60 19q-4 3 0 6M66 19q-4 3 0 6M72 19q-4 3 0 6M78 19q-4 3 0 6M9 24q-4 3 0 6M15 24q-4 3 0 6M21 24q-4 3 0 6M27 24q-4 3 0 6M33 24q-4 3 0 6M39 24q-4 3 0 6M45 24q-4 3 0 6M51 24q-4 3 0 6M57 24q-4 3 0 6M63 24q-4 3 0 6M69 24q-4 3 0 6M75 24q-4 3 0 6M81 24q-4 3 0 6M6 29q-4 3 0 6M12 29q-4 3 0 6M18 29q-4 3 0 6M24 29q-4 3 0 6M30 29q-4 3 0 6M36 29q-4 3 0 6M42 29q-4 3 0 6M48 29q-4 3 0 6M54 29q-4 3 0 6M60 29q-4 3 0 6M66 29q-4 3 0 6M72 29q-4 3 0 6M78 29q-4 3 0 6M9 34q-4 3 0 6M15 34q-4 3 0 6M21 34q-4 3 0 6M27 34q-4 3 0 6M33 34q-4 3 0 6M39 34q-4 3 0 6M45 34q-4 3 0 6M51 34q-4 3 0 6M57 34q-4 3 0 6M63 34q-4 3 0 6M69 34q-4 3 0 6M75 34q-4 3 0 6M81 34q-4 3 0 6M6 39q-4 3 0 6M12 39q-4 3 0 6M18 39q-4 3 0 6M24 39q-4 3 0 6M30 39q-4 3 0 6M36 39q-4 3 0 6M42 39q-4 3 0 6M48 39q-4 3 0 6M54 39q-4 3 0 6M60 39q-4 3 0 6M66 39q-4 3 0 6M72 39q-4 3 0 6M78 39q-4 3 0 6"/><path fill="#a594bf" d="M84 26Q90 31 96 38L92 40Q86 37 82 34Z"/><path d="M19 30L23 33L19 36L22 39.5" stroke="#d88a68" stroke-width="1.6" fill="none"/><path fill="none" stroke="#5b4a72" stroke-linecap="round" stroke-width="4" d="M76 40L80 47M44 41L42 47"/><path fill="none" stroke="#5b4a72" stroke-linecap="round" stroke-width="1.6" d="M80 47L85 48M42 47L47 47.5"/><path d="M84 30.5q1.6-1.2 3 0" stroke="#5b4a72" stroke-width="1.3" fill="none"/></symbol><symbol id="mjc" viewBox="0 0 100 66"><g transform="translate(0 6)"><path fill="#8a76a6" d="M24 30C34 22 58 22 70 26L76 18L80 12L83 4L86 12Q92 14 98 22L96 25L86 24L80 30L72 38Q54 42 36 40Q26 40 22 36Z"/><path fill="none" stroke="#5b4a72" stroke-linecap="round" stroke-width="2" d="M84 11L85 2L83 -3M85 4L88 2"/><path fill="none" stroke="#8a76a6" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M70 36L71 60M64 38L63 60M32 38L28 48L30 60M38 39L35 49L37 60M23 31L18 28"/><circle cx="88" cy="16" r="1.4" fill="#5b4a72"/></g></symbol><symbol id="lpc" viewBox="0 0 100 50"><path fill="none" stroke="#8a76a6" stroke-linecap="round" stroke-width="6" d="M20 26Q10 23 3 27"/><path fill="none" stroke="#5b4a72" stroke-width="1.6" d="M13 22.5V29M8 23V29.5"/><circle cx="3" cy="27" r="3" fill="#5b4a72"/><path fill="#8a76a6" d="M18 24C30 18 54 18 66 21L72 15Q72 9 76 10L78 12Q81 8 84 11Q90 13 92 18Q93 22 88 24L80 26L72 32Q56 36 40 32Q28 34 20 32Q14 28 18 24Z"/><path fill="none" stroke="#8a76a6" stroke-linecap="round" stroke-linejoin="round" stroke-width="4.5" d="M70 30L82 38L88 40M64 32L72 42L76 46M26 30L14 38L6 39M30 32L26 42L20 46"/><g fill="#5b4a72"><ellipse cx="30" cy="25" rx="2.4" ry="1.6"/><ellipse cx="40" cy="23" rx="2.4" ry="1.6"/><ellipse cx="50" cy="23.5" rx="2.4" ry="1.6"/><ellipse cx="59" cy="25" rx="2.2" ry="1.5"/><ellipse cx="36" cy="29" rx="2.2" ry="1.5"/><ellipse cx="47" cy="29" rx="2.2" ry="1.5"/><ellipse cx="57" cy="30" rx="2" ry="1.4"/><circle cx="86" cy="16.5" r="1.4"/></g><path d="M79 12.5L85 15M81 11L87 13.5" stroke="#fefefe" stroke-width="1" fill="none"/></symbol><symbol id="fbd" viewBox="0 0 100 40"><path fill="#8a76a6" d="M10 26Q4 18 16 17Q24 16 30 18C44 12 64 12 74 16Q82 13 88 19L97 24Q97 27 92 27L82 28L74 32Q50 34 30 30Q18 32 10 26Z"/><path fill="#fefefe" d="M77 16Q84 13 90 20L95 24L89 24Q84 20 77 20Z"/><path d="M83 17.5L86 21" stroke="#5b4a72" stroke-width="2" stroke-linecap="round"/><path d="M66 15Q74 12 79 15" stroke="#fefefe" stroke-width="2" fill="none"/><circle cx="79" cy="14" r="2.4" fill="#8a76a6"/><path fill="none" stroke="#5b4a72" stroke-linecap="round" stroke-width="3.5" d="M72 30V38M64 31V38M38 30V38M31 29V37"/><path d="M12 22q4-2 8 0" stroke="#fefefe" stroke-width="1.4" fill="none"/></symbol><symbol id="hum" viewBox="0 0 40 90"><circle cx="20" cy="10" r="7" fill="#8a76a6"/><path fill="#8a76a6" d="M12 20H28L30 54H10Z"/><path fill="none" stroke="#8a76a6" stroke-linecap="round" stroke-linejoin="round" stroke-width="5" d="M13 23L4 14L3 6M27 23L36 14L37 6"/><path fill="none" stroke="#8a76a6" stroke-linecap="round" stroke-width="6" d="M15 52L12 86M25 52L30 86"/></symbol><symbol id="hus" viewBox="0 0 40 90"><circle cx="20" cy="10" r="7" fill="#8a76a6"/><path fill="#8a76a6" d="M12 20H28L30 54H10Z"/><path fill="none" stroke="#8a76a6" stroke-linecap="round" stroke-width="5" d="M12 23L8 48M28 23L32 48"/><path fill="none" stroke="#8a76a6" stroke-linecap="round" stroke-width="6" d="M15 52L14 86M25 52L26 86"/></symbol><symbol id="chk" viewBox="0 0 30 28"><g fill="#5b4a72"><path d="M8 14L2 3L11 9Z"/><ellipse cx="14" cy="16" rx="9" ry="7"/><path d="M17 12L22 7L25 12Z"/><circle cx="22" cy="8" r="4"/><path d="M25.5 7L29 9L25.5 10Z"/><path d="M19.5 5Q22 0 24.5 5Z"/></g><path d="M12 22V27M16 22V27" stroke="#5b4a72" stroke-width="1.5"/></symbol><symbol id="cvt" viewBox="0 0 100 40"><path fill="#5b4a72" d="M14 20C28 12 56 10 70 14L76 10Q80 5 84 9L94 16Q97 19 93 20L84 22L76 26Q56 30 30 28Q18 28 14 20Z"/><path fill="none" stroke="#5b4a72" stroke-linecap="round" stroke-width="4" d="M72 24L76 34M64 26L62 34M32 26L28 34M24 24L22 34"/><path fill="none" stroke="#5b4a72" stroke-linecap="round" stroke-width="4" d="M15 21Q-2 24 2 38"/><path d="M80 9L94 17" stroke="#fefefe" stroke-width="1.6" fill="none"/><path d="M85 15q2 2 4 1" stroke="#fefefe" stroke-width="1.6" fill="none"/></symbol></defs></svg><svg viewBox="0 0 240 110" role="img" aria-label="自動相機拍到遊蕩犬追逐體型小得多的石虎"><rect width="240" height="110" fill="#ece7f2"/><rect y="88" width="240" height="22" fill="#c9bcd9"/><g fill="#a594bf"><circle cx="30" cy="40" r="26"/><circle cx="222" cy="36" r="26"/></g><rect x="26" y="50" width="8" height="40" fill="#5b4a72"/><rect x="218" y="50" width="8" height="40" fill="#5b4a72"/><path d="M46 60L210 34M46 70L210 94" stroke="#a594bf" stroke-width="1.2" stroke-dasharray="3 3"/><rect x="33" y="58" width="13" height="14" rx="2" fill="#5b4a72"/><circle cx="41" cy="65" r="3" fill="#ece7f2"/><use href="#dgr" x="66" y="42" width="84" height="47"/><g stroke="#a594bf" stroke-width="2" stroke-linecap="round"><path d="M154 62H164M152 72H166"/></g><use href="#lpc" x="168" y="70" width="36" height="18"/></svg>`},
   {h:"淺山｜台南龍崎、高雄內門：穿山甲",p:"泥岩惡地刺竹密布、白蟻豐足，是連續的穿山甲生活圈，也是梅花鹿、食蟹獴與白鼻心的家。屏科大 2022 年起追蹤 10 隻幼年穿山甲，6 隻死於犬攻擊。",s:[["06.25 新聞稿","https://wildatheart.org.tw/posts/2599"]],
    img:`<svg viewBox="0 0 240 110" role="img" aria-label="泥岩惡地與刺竹林間的穿山甲"><rect width="240" height="110" fill="#ece7f2"/><path d="M0 110V62L30 40L52 60L78 34L110 64H240V110Z" fill="#c9bcd9"/><path d="M30 44L26 62M30 44L34 62M78 38L72 62M78 38L84 62M78 38V62" stroke="#a594bf" stroke-width="1.4"/><g stroke="#5b4a72" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M196 92Q192 50 180 22M202 92Q204 46 214 18M208 92Q216 56 232 34M190 92Q180 60 164 42"/></g><path d="M184 40l-6-3M188 58l-6-2M210 34l6-3M212 52l6-2M222 48l5-4" stroke="#5b4a72" stroke-width="1"/><rect y="92" width="240" height="18" fill="#a594bf"/><path d="M148 93Q155 70 162 93Z" fill="#a594bf"/><use href="#pgl" x="56" y="52" width="84" height="42"/></svg>`},
   {h:"近郊山｜高雄壽山：山羌",p:"壽山國家自然公園緊鄰市區。2021–2022 年的自動相機調查中，山羌出現指數比 2018 年少了 92.6%，推估只剩 50～63 隻；研究者認為遊蕩犬是主因。",s:[["報導者","https://www.twreporter.org/a/6-years-after-no-kill-policy-adopted-conflict-with-wildlife"]],
    img:`<svg viewBox="0 0 240 110" role="img" aria-label="緊鄰高雄市區的壽山，犬群接近山羌"><rect width="240" height="110" fill="#ece7f2"/><path d="M0 110V70Q60 22 130 40Q170 50 190 70V110Z" fill="#c9bcd9"/><g fill="#a594bf"><rect x="176" y="62" width="16" height="48"/><rect x="196" y="48" width="14" height="62"/><rect x="214" y="70" width="22" height="40"/></g><g fill="#ece7f2"><rect x="200" y="54" width="6" height="6"/><rect x="200" y="66" width="6" height="6"/><rect x="180" y="68" width="6" height="6"/></g><use href="#mjc" x="100" y="36" width="58" height="38"/><use href="#dgr" x="30" y="52" width="54" height="30"/><use href="#dgr" x="6" y="66" width="46" height="26"/></svg>`},
   {h:"國家公園｜陽明山：小型哺乳類",p:"2012–2017 年的自動相機研究比對 9 種原生哺乳類，發現在 4–7 月繁殖季，部分小型動物會錯開遊蕩犬活動的時間；水鹿、山豬等大型動物則不受影響。",s:[["報導者","https://www.twreporter.org/a/6-years-after-no-kill-policy-adopted-conflict-with-wildlife"],["Scientific Reports 2019","https://www.nature.com/articles/s41598-019-44474-y"]],
    img:`<svg viewBox="0 0 240 110" role="img" aria-label="遊蕩犬白天活動，小型哺乳類改到夜間"><rect width="240" height="110" fill="#ece7f2"/><rect x="120" width="120" height="110" fill="#ddd5e7"/><path d="M0 110V80Q60 50 120 70Q180 46 240 78V110Z" fill="#c9bcd9"/><circle cx="34" cy="26" r="11" fill="#a594bf"/><path d="M34 7V11M34 41V45M15 26H19M49 26H53M21 13l3 3M44 36l3 3M47 13l-3 3M24 36l-3 3" stroke="#a594bf" stroke-width="2" stroke-linecap="round"/><circle cx="214" cy="26" r="11" fill="#5b4a72"/><circle cx="220" cy="22" r="10" fill="#ddd5e7"/><path d="M98 34Q120 18 142 34M135 28L143 35L134 37" stroke="#5b4a72" stroke-width="2" fill="none" stroke-linecap="round"/><use href="#dgs" x="28" y="52" width="60" height="34"/><use href="#fbd" x="146" y="58" width="66" height="26"/></svg>`},
   {h:"都市｜民宅與電線：白鼻心",p:"白鼻心沿著電線爬進民宅，夜鷹在頂樓育雛，穿山甲循著排水道出現在市區公園。",s:[["窩窩","https://wuo-wuo.com/topics/widlife/2487-wildlife_in_the_city03"]],
    img:`<svg viewBox="0 0 240 110" role="img" aria-label="城市電線上的白鼻心"><rect width="240" height="110" fill="#ece7f2"/><g fill="#c9bcd9"><rect x="14" y="34" width="44" height="76"/><rect x="170" y="20" width="54" height="90"/></g><g fill="#ece7f2"><rect x="22" y="44" width="10" height="10"/><rect x="40" y="44" width="10" height="10"/><rect x="22" y="64" width="10" height="10"/><rect x="40" y="64" width="10" height="10"/><rect x="180" y="32" width="12" height="12"/><rect x="202" y="32" width="12" height="12"/><rect x="180" y="56" width="12" height="12"/><rect x="202" y="56" width="12" height="12"/></g><path d="M58 44Q114 64 170 40" stroke="#5b4a72" stroke-width="2" fill="none"/><use href="#cvt" x="74" y="24" width="84" height="34"/></svg>`},
   {h:"農地｜田間：捕鼠的猛禽",p:"白天，黑翅鳶等猛禽會停在田間棲架上找老鼠；屏科大在高雄都會公園的棲架，記錄到黑翅鳶、鳳頭蒼鷹、大冠鷲。草鴞則在夜間低空飛行捕食，食物九成以上是鼠類，是友善農民的免費捕鼠工。",s:[["我們的島","https://ourisland.pts.org.tw/content/12066"],["環境資訊中心","https://www.e-info.org.tw/node/215677"],["林保署","https://www.forest.gov.tw/news/0067059"]],
    img:`<svg viewBox="0 0 240 110" role="img" aria-label="白天站在農田棲架上的黑翅鳶，夜間低空飛行的草鴞，與田鼠"><rect width="240" height="110" fill="#ece7f2"/><rect y="74" width="240" height="36" fill="#c9bcd9"/><g stroke="#a594bf" stroke-width="2"><path d="M10 74V64M30 74V62M50 74V65M150 74V63M170 74V61M190 74V64M210 74V62M230 74V65"/></g><path d="M100 74V52M86 52H114" stroke="#5b4a72" stroke-width="3"/><g transform="translate(99 19)"><path d="M-6 26L-10 36L-4 33Z" fill="#a594bf"/><path d="M-6 5Q-10 18 -5 27L4 28Q8 18 6 5Z" fill="#fefefe" stroke="#5b4a72" stroke-width=".8"/><path d="M-6.5 7Q-12 18 -9 34L-3 27Q-5 16 -2 8Z" fill="#c9bcd9" stroke="#5b4a72" stroke-width=".6"/><path d="M-6.5 7Q-4 5.5 -2 8L-3 15Q-6.5 14.5 -8.5 12Z" fill="#5b4a72"/><circle cx="0" cy="1" r="5.6" fill="#fefefe" stroke="#5b4a72" stroke-width=".8"/><path d="M-4.5 -1.5Q-1 -4 3 -1" stroke="#c9bcd9" stroke-width="2" fill="none"/><path d="M-0.8 0.6L1.8 0.8" stroke="#5b4a72" stroke-width="1.2"/><circle cx="2.4" cy="0.8" r="1.3" fill="#5b4a72"/><circle cx="2.8" cy="0.4" r=".4" fill="#fefefe"/><path d="M5 1Q8.6 1 8.2 4.8L5.6 3.4Z" fill="#5b4a72"/><path d="M-2 28V33M2 28V33" stroke="#8a76a6" stroke-width="1.6"/></g><g transform="translate(186 30)"><path d="M-2 -1Q-16 -12 -34 -7Q-26 -4 -22 0Q-12 1 -4 6Z" fill="#8a76a6"/><path d="M2 -1Q16 -12 34 -7Q26 -4 22 0Q12 1 4 6Z" fill="#8a76a6"/><path d="M-12 -6l-1 6M-18 -7l-1 7M-24 -7l-1 6M12 -6l1 6M18 -7l1 7M24 -7l1 6" stroke="#5b4a72" stroke-width=".8"/><path d="M-2 13L-4 22M2 13L4 22" stroke="#a594bf" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="0" cy="6" rx="5.5" ry="8.5" fill="#ddd5e7" stroke="#8a76a6" stroke-width=".8"/><circle cx="0" cy="-3.5" r="6.4" fill="#8a76a6"/><path d="M-5 -4Q-4.5 -9 0 -6Q4.5 -9 5 -4Q4 1.5 0 3.5Q-4 1.5 -5 -4Z" fill="#fefefe"/><circle cx="-2" cy="-3.5" r="1.1" fill="#5b4a72"/><circle cx="2" cy="-3.5" r="1.1" fill="#5b4a72"/><path d="M-.6 -1L0 1L.6 -1Z" fill="#c9bcd9"/></g><path d="M226 8a8 8 0 1 0 6 14a6.5 6.5 0 1 1 -6 -14Z" fill="#a594bf"/><g transform="translate(150 82)" fill="#5b4a72"><path d="M0 8Q2 0 12 0Q20 0 24 6L28 8L22 10Q12 13 0 8Z"/><circle cx="16" cy="1" r="3"/><path d="M0 7Q-10 10 -16 4" stroke="#5b4a72" stroke-width="1.4" fill="none"/></g></svg>`},
   {h:"公園與校園｜大安森林公園：鳳頭蒼鷹",p:"大安森林公園等都市綠地都有鳳頭蒼鷹育雛；台灣猛禽研究會 2010–2025 年累積 532 筆救傷紀錄。",s:[["窩窩","https://wuo-wuo.com/topics/widlife/2487-wildlife_in_the_city03"]],
    img:`<svg viewBox="0 0 240 110" role="img" aria-label="公園大樹枝上的鳳頭蒼鷹，可見後腦短冠羽、喉部中線、胸腹橫紋與蓬鬆的白色尾下覆羽"><rect width="240" height="110" fill="#ece7f2"/><rect y="92" width="240" height="18" fill="#c9bcd9"/><g fill="#c9bcd9"><rect x="14" y="62" width="40" height="30"/><path d="M10 62L34 48L58 62Z"/></g><rect x="92" y="40" width="12" height="54" fill="#5b4a72"/><circle cx="98" cy="32" r="28" fill="#a594bf"/><circle cx="76" cy="44" r="16" fill="#a594bf"/><circle cx="120" cy="40" r="16" fill="#a594bf"/><path d="M102 70Q140 66 200 71" stroke="#5b4a72" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M186 70l8-7M192 70l6 4" stroke="#5b4a72" stroke-width="2" stroke-linecap="round"/><g transform="translate(164 22)"><path d="M-3 32L-13 64L-5 66L4 34Z" fill="#8a76a6"/><path d="M-6.5 42.5L1.4 45M-9 50.5L-1.3 53M-11.5 58.5L-3.8 61" stroke="#5b4a72" stroke-width="2"/><path d="M-5 6Q-11 22 -5 38L5 42Q1 24 5 6Z" fill="#5b4a72"/><path d="M-4 16Q-2 24 -3 32M-1 12Q1 22 0 34" stroke="#8a76a6" stroke-width=".8" fill="none"/><path d="M2 6Q13 8 13 22Q13 36 5 43L-1 39Q1 22 2 6Z" fill="#fefefe" stroke="#5b4a72" stroke-width=".8"/><path d="M6 11v4M9 12v4M4 14v3" stroke="#8a76a6" stroke-width="1.2" stroke-linecap="round"/><path d="M2 21H12M2 25H12.5M2 29H12M2.5 33H11M3 37H9" stroke="#8a76a6" stroke-width="1.6"/><path d="M-6 39Q-11 45 -5 47Q-1 49 3 46Q10 48 9 41Q4 44 -6 39Z" fill="#fefefe" stroke="#c9bcd9" stroke-width=".8"/><path d="M3 45V48M7 44V48" stroke="#8a76a6" stroke-width="1.8" stroke-linecap="round"/><path d="M1 48.5h4M5 48.5h4" stroke="#5b4a72" stroke-width="1.4" stroke-linecap="round"/><path d="M-2 -1L-9 -1.5L-3 4Z" fill="#5b4a72"/><circle cx="4" cy="2" r="6.6" fill="#5b4a72"/><path d="M6 5Q11 6 10 11L5 10Z" fill="#fefefe"/><path d="M7.6 6.5V10.5" stroke="#5b4a72" stroke-width="1.1"/><path d="M3.5 -1.5H9" stroke="#8a76a6" stroke-width="1.2"/><circle cx="6.6" cy="0.8" r="1.8" fill="#ece7f2"/><circle cx="7" cy="0.8" r=".8" fill="#5b4a72"/><path d="M9.5 0.5h1.8" stroke="#a594bf" stroke-width="1.6"/><path d="M11 0Q15.5 0.5 14.6 5.4L12.4 3.6Q11.5 3 11 2.6Z" fill="#5b4a72"/></g></svg>`},
   {h:"海岸與行道樹｜野柳：候鳥與小型鳥類",p:"野柳今年多次記錄遊蕩貓捕食過境候鳥；台北市野鳥學會統計，傷鳥受攻擊案例中貓排第一、狗第三。",s:[["公視新聞","https://news.pts.org.tw/article/837187"]],
    img:`<svg viewBox="0 0 240 110" role="img" aria-label="行道樹與海岸邊，遊蕩貓咬住小鳥，另一隻鳥飛走"><rect width="240" height="110" fill="#ece7f2"/><path d="M120 90V80Q170 72 240 78V90Z" fill="#ddd5e7"/><path d="M150 84q6-3 12 0t12 0M196 82q6-3 12 0t12 0" stroke="#fefefe" stroke-width="1.4" fill="none"/><rect y="90" width="240" height="20" fill="#c9bcd9"/><rect x="40" y="40" width="9" height="52" fill="#5b4a72"/><circle cx="44" cy="32" r="28" fill="#a594bf"/><g transform="translate(92 4) scale(-1 1)"><path d="M20 15Q16 22 9 25Q18 24 25 15Z" fill="#8a76a6"/><path d="M12 13L2 10.5L3 16.5L12 16Z" fill="#5b4a72"/><ellipse cx="20" cy="14" rx="9" ry="5" fill="#5b4a72"/><path d="M17 11Q13 2 5 -2Q8 0 9 2Q15 1 25 10Z" fill="#5b4a72"/><path d="M11 3l5 3M14 1.5l4 4" stroke="#a594bf" stroke-width=".7"/><circle cx="29" cy="11" r="4" fill="#5b4a72"/><circle cx="30.3" cy="10.2" r=".9" fill="#ece7f2"/><path d="M32.5 10L37 11.5L32.5 12.8Z" fill="#5b4a72"/></g><use href="#ctb" x="96" y="38" width="112" height="56"/></svg>`}
  ]
 },
 blocks:[
  {id:"quiz",kicker:"小測驗",title:"遊蕩犬貓小知識",quiz:1,draw:10,
   lede:"犬貓在野外會造成什麼影響？台灣的監測和研究看到了什麼？從國際研究、台灣野外調查到收容現況，認識遊蕩犬貓對野生動物、公共安全與動物福利的影響。",
   items:[
    {q:"國際自然保育聯盟（IUCN）的「世界百大外來入侵種」名單裡，有家貓嗎？",o:["有","沒有"],a:0,p:"家貓名列 IUCN 世界百大外來入侵種。在島嶼上，貓造成或促成了紅皮書記錄中 33 種鳥類、哺乳類與爬行類的滅絕。",s:[["IUCN 全球入侵種資料庫","https://www.iucngisd.org/gisd/species.php?sc=24"],["Loss 等 2013，Nature Communications","https://www.nature.com/articles/ncomms2380"]]},
    {q:"依 IUCN 紅皮書資料，家犬是多少種受威脅物種的已知或潛在威脅？",o:["11 種","58 種","至少 188 種"],a:2,p:"家犬已促成 11 種脊椎動物滅絕，並是至少 188 種受威脅物種的已知或潛在威脅。",s:[["Doherty 等 2017，Biological Conservation","https://researchoutput.csu.edu.au/en/publications/the-global-impacts-of-domestic-dogs-on-threatened-vertebrates/"]]},
    {q:"在美國本土，戶外的貓一年殺死多少隻鳥？",o:["數百萬隻","數千萬隻","13 億至 40 億隻"],a:2,p:"戶外的貓每年還殺死 63 億至 223 億隻哺乳類，其中多數由無人飼養的貓造成。",s:[["Loss 等 2013，Nature Communications","https://www.nature.com/articles/ncomms2380"]]},
    {q:"中央研究院的「臺灣物種名錄」把犬貓列為外來入侵種了嗎？",o:["還沒有","2022 年已列入"],a:1,p:"臺灣物種名錄 2022 年 3 月正式將犬貓更新為「外來入侵種」。台師大林思民教授也指出，犬貓在科學上被定義為外來入侵種，希望納入課綱。",s:[["窩窩","https://www.threads.com/@wuo.wuo/post/DCOTjN7zPw6?hl=zh-tw"],["公視新聞","https://news.pts.org.tw/article/723507"]]},
    {q:"林務局委託屏科大分析全台 183 個長期監測樣點，有多少比例拍到狗？",o:["約四分之一","約一半","77.6%"],a:2,p:"在石虎棲地，每一台拍到石虎的自動相機也都拍到狗。林保署估計，全台仍有超過 16 萬隻犬長期遊蕩在野外。",s:[["報導者","https://www.twreporter.org/a/6-years-after-no-kill-policy-adopted-conflict-with-wildlife"],["中央社","https://www.cna.com.tw/news/aloc/202512170176.aspx"]]},
    {q:"高雄壽山 2021–2022 年的自動相機調查中，山羌出現指數比 2018 年少了多少？",o:["約 10%","約一半","92.6%"],a:2,p:"推估壽山只剩 50～63 隻山羌，研究者認為遊蕩犬是主因，曾有 5、6 隻狗圍攻一隻山羌。",s:[["報導者","https://www.twreporter.org/a/6-years-after-no-kill-policy-adopted-conflict-with-wildlife"]]},
    {q:"屏科大 2022 年起追蹤 10 隻幼年穿山甲，有幾隻死於犬攻擊？",o:["1 隻","3 隻","6 隻"],a:2,p:"台南龍崎與高雄內門交界是連續的穿山甲生活圈。犬攻擊也會咬斷穿山甲媽媽的尾巴，讓寶寶抓不牢而滑落山坡，影響下一代。",s:[["06.25 新聞稿","https://wildatheart.org.tw/posts/2599"],["窩窩","https://wuo-wuo.com/report/instantnews/1875-20231210news"]]},
    {q:"交通部統計，近五年每年有多少件因撞擊動物造成人員受傷的事故？",o:["約 300 件","2,500 到 3,000 件","約 3 萬件"],a:1,p:"郵差、外送員、物流人員首當其衝。台灣機車路權促進會也參與了 03.27 記者會。",s:[["03.27 記者會","https://wildatheart.org.tw/posts/2560"]]},
    {q:"2017 年零撲殺上路後，台北市動物之家的犬隻平均停留天數變成多久？（上路前是 12 天）",o:["約 1 個月","約 100 天","1,182 天"],a:2,p:"這是 2023 年初的數字。動物出不去，收容所從中途之家變成終養站：台北市動物之家合理容量 450 隻，犬貓飼養量已超過 1,000 隻。",s:[["報導者","https://www.twreporter.org/a/6-years-after-no-kill-policy-adopted-public-shelters"]]},
    {q:"全台公立收容所的籠位，大約能收容多少比例的野外遊蕩犬貓？",o:["5%","30%","70%"],a:0,p:"收容量從零撲殺前的 4,936 隻擴充到 8,064 隻，也只占野外遊蕩犬貓族群的 5%。只靠收容無法解決，必須從源頭讓犬貓回到有人負責的體系。",s:[["報導者","https://www.twreporter.org/a/6-years-after-no-kill-policy-adopted-public-shelters"]]},
    {q:"台中石虎棲地 2020–2022 年，遊蕩貓的出現頻率比前期增加多少？",o:["約兩成","近一倍","超過十倍"],a:2,p:"同一時期，遊蕩犬出現頻率也比前期增加近一倍。",s:[["報導者","https://www.twreporter.org/a/6-years-after-no-kill-policy-adopted-conflict-with-wildlife"],["06.25 新聞稿","https://wildatheart.org.tw/posts/2599"]]},
    {q:"陽明山 2012–2017 年的自動相機研究發現，在 4–7 月繁殖季，部分小型動物怎麼避開遊蕩犬？",o:["錯開遊蕩犬活動的時間","搬到更高海拔","改吃不同的食物"],a:0,p:"研究比對 9 種原生哺乳類；水鹿、山豬等大型動物則不受影響。",s:[["報導者","https://www.twreporter.org/a/6-years-after-no-kill-policy-adopted-conflict-with-wildlife"],["Scientific Reports 2019","https://www.nature.com/articles/s41598-019-44474-y"]]},
    {q:"草鴞在夜間低空飛行捕食，牠的食物有多少是鼠類？",o:["約一成","約一半","九成以上"],a:2,p:"草鴞是友善農民的免費捕鼠工；白天則有黑翅鳶等猛禽停在田間棲架上找老鼠。",s:[["林保署","https://www.forest.gov.tw/news/0067059"],["我們的島","https://ourisland.pts.org.tw/content/12066"]]},
    {q:"台灣猛禽研究會 2010–2025 年，累積了多少筆鳳頭蒼鷹救傷紀錄？",o:["53 筆","532 筆","5,320 筆"],a:1,p:"大安森林公園等都市綠地都有鳳頭蒼鷹育雛。",s:[["窩窩","https://wuo-wuo.com/topics/widlife/2487-wildlife_in_the_city03"]]},
    {q:"台北市野鳥學會統計，傷鳥受攻擊的案例中，貓排第幾？",o:["第一","第三","第五"],a:0,p:"貓排第一、狗排第三。野柳今年也多次記錄遊蕩貓捕食過境候鳥。",s:[["公視新聞","https://news.pts.org.tw/article/837187"]]},
    {q:"白鼻心通常怎麼進到城市的民宅？",o:["沿著電線爬進去","從下水道鑽進去","躲在車上被載進去"],a:0,p:"城市裡也有野生動物：夜鷹在頂樓育雛，穿山甲循著排水道出現在市區公園。",s:[["窩窩","https://wuo-wuo.com/topics/widlife/2487-wildlife_in_the_city03"]]},
    {q:"2013 年，台灣在哪一種野生動物身上驗出絕跡 50 年的狂犬病毒？",o:["白鼻心","鼬獾","石虎"],a:1,p:"遊蕩犬與野生動物共域，咬傷事件可能讓病毒傳到犬隻、再傳到人。",s:[["報導者","https://www.twreporter.org/a/6-years-after-no-kill-policy-adopted-conflict-with-wildlife"],["04.08 聲明","https://wildatheart.org.tw/posts/2563"]]},
    {q:"石虎遭遊蕩犬攻擊後，通常會被吃掉嗎？",o:["會，是為了覓食","不會，屬於追逐、玩弄的非取食性攻擊"],a:1,p:"犬群也常成群圍攻：壽山曾有 5、6 隻狗圍攻一隻山羌。",s:[["06.25 新聞稿","https://wildatheart.org.tw/posts/2599"],["報導者","https://www.twreporter.org/a/6-years-after-no-kill-policy-adopted-conflict-with-wildlife"]]},
    {q:"研究者指出，穿山甲斷尾的主因是什麼？",o:["車禍","犬攻擊","捕獸夾"],a:1,p:"一隻穿山甲媽媽的尾巴曾被遊蕩犬咬掉一截，產後寶寶抓不牢她的尾巴，滑落山坡。",s:[["窩窩","https://wuo-wuo.com/report/instantnews/1875-20231210news"]]},
    {q:"苗栗銅鑼一處放牧雞場，8 隻遊蕩犬從圍欄破口闖入，200 隻蛋雞被咬死多少隻？",o:["20 隻","80 隻","160 隻"],a:2,p:"台南龍崎與高雄內門交界也有大量養雞戶長期飽受犬害。",s:[["自由時報","https://news.ltn.com.tw/news/life/breakingnews/4430964"],["06.25 新聞稿","https://wildatheart.org.tw/posts/2599"]]},
    {q:"嘉義竹崎內埔村因長期餵食形成犬群，多次追車、咬人。餵食者被依法認定為飼主，裁罰多少？",o:["6 千元","8 萬 6 千元","30 萬元"],a:1,p:"長期餵食並形成管理事實者，應視為實質飼主、負起責任。",s:[["03.27 記者會","https://wildatheart.org.tw/posts/2560"]]},
    {q:"災害現場隨意丟棄的飼料，可能造成什麼問題？",o:["吸引搜救犬偏離任務","讓災民沒有食物","阻塞排水溝"],a:0,p:"搜救犬被飼料吸引，會耽誤黃金救援時間。",s:[["03.27 記者會","https://wildatheart.org.tw/posts/2560"]]},
    {q:"零撲殺上路後，2024 年收容所的安樂死執行率大約是多少？",o:["約 1%","約 10%","約 30%"],a:0,p:"收容所因此成了變相的終養場。我們主張安樂死回歸獸醫專業評估，讓收容所恢復中繼與送養的功能。",s:[["03.10 新聞稿","https://wildatheart.org.tw/posts/2555"],["聯合聲明","https://wildatheart.org.tw/posts/2500"]]},
    {q:"台北市動物之家的合理容量是 450 隻，2023 年初的犬貓飼養量是多少？",o:["約 500 隻","超過 1,000 隻","超過 3,000 隻"],a:1,p:"動物出不去，收容所從中途之家變成終養站。",s:[["報導者","https://www.twreporter.org/a/6-years-after-no-kill-policy-adopted-public-shelters"]]},
    {q:"生態熱區提倡的「TN 但不 R」是什麼意思？",o:["捕捉、絕育後放回原地","捕捉、絕育後不放回原地","只餵食、不捕捉"],a:1,p:"避免犬隻繼續在棲地活動。台南市的政策疑似只劃到牛埔里，但野生動物活動不認行政邊界。",s:[["06.25 新聞稿","https://wildatheart.org.tw/posts/2599"]]},
    {q:"台灣石虎保育協會把遊蕩犬比喻成什麼？",o:["移動式捕獸夾","森林清道夫","野外守門員"],a:0,p:"遊蕩犬會自行移動、追逐野生動物，風險不亞於陷阱。",s:[["06.25 新聞稿","https://wildatheart.org.tw/posts/2599"]]},
    {q:"國際同伴動物管理聯盟（ICAM）的「責任餵食」最低標準，哪一項不包括在內？",o:["不在生態敏感區餵食","不在易衝突地點餵食","動物不必絕育"],a:2,p:"ICAM 的最低標準要求動物須全數絕育。",s:[["03.27 記者會","https://wildatheart.org.tw/posts/2560"]]},
    {q:"哪一個國家的動物保護法規定，管理遊蕩動物的個人或團體負有「準飼主責任」？",o:["日本","保加利亞","澳洲"],a:1,p:"管理遊蕩動物的人，對其管理的動物負有準飼主責任。",s:[["03.27 記者會","https://wildatheart.org.tw/posts/2560"]]},
    {q:"「One Health」的概念是什麼？",o:["人類、家畜、野生動植物與生態系統的健康是一體的","只要照顧好人類健康","寵物醫療保險制度"],a:0,p:"遊蕩犬貓與野生動物共域，會造成防疫缺口。",s:[["03.10 新聞稿","https://wildatheart.org.tw/posts/2555"],["04.08 聲明","https://wildatheart.org.tw/posts/2563"]]},
    {q:"108 課綱的外來入侵種教學舉例，目前有哪些？",o:["小花蔓澤蘭、福壽螺","家犬、家貓","石虎、穿山甲"],a:0,p:"臺灣物種名錄 2022 年已將犬貓列為外來入侵種，我們建議課綱也把犬貓列入教學舉例。",s:[["窩窩","https://www.threads.com/@wuo.wuo/post/DCOTjN7zPw6?hl=zh-tw"],["03.10 新聞稿","https://wildatheart.org.tw/posts/2555"]]}
   ]},
  {id:"invasive",kicker:"科學怎麼說",title:"犬貓是外來入侵種",layout:"ev",
   lede:"家犬、家貓是人類馴化的動物，牠們的家在人身邊，不在野外。這不是價值判斷，而是國際與台灣學界的共識。",
   items:[
    {g:"國際",n:"33",u:"種滅絕",h:"島嶼上的貓，促成 33 種動物滅絕",p:"在島嶼上，貓造成或促成了紅皮書記錄中 33 種鳥類、哺乳類與爬行類的滅絕。國際自然保育聯盟（IUCN）也將家貓列入「世界百大外來入侵種」。",s:[["IUCN 全球入侵種資料庫","https://www.iucngisd.org/gisd/species.php?sc=24"],["Loss 等 2013","https://www.nature.com/articles/ncomms2380"]]},
    {g:"國際",n:"188",u:"種",h:"家犬威脅至少 188 種受威脅物種",p:"依 IUCN 紅皮書資料，家犬已促成 11 種脊椎動物滅絕，並是至少 188 種受威脅物種的已知或潛在威脅。",s:[["Doherty 等 2017，Biological Conservation","https://researchoutput.csu.edu.au/en/publications/the-global-impacts-of-domestic-dogs-on-threatened-vertebrates/"]]},
    {g:"國際",n:"13-40<i class=\"u\">億</i>",u:"隻鳥",h:"美國的貓一年殺死的鳥",p:"在美國本土，戶外的貓每年殺死 13 億至 40 億隻鳥、63 億至 223 億隻哺乳類，其中多數由無人飼養的貓造成。",s:[["Loss 等 2013，Nature Communications","https://www.nature.com/articles/ncomms2380"]]},
    {g:"台灣",n:"2022",u:"年",h:"臺灣物種名錄列為外來入侵種",p:"中央研究院建置的臺灣物種名錄，2022 年 3 月正式將犬貓更新為「外來入侵種」。課綱的外來入侵種舉例卻只有小花蔓澤蘭、福壽螺。",s:[["窩窩","https://www.threads.com/@wuo.wuo/post/DCOTjN7zPw6?hl=zh-tw"]]},
    {g:"台灣",n:"16<i class=\"u\">萬</i><sup>+</sup>",u:"隻犬",h:"學者與官方的看法",p:"台師大林思民教授指出，犬貓在科學上被定義為外來入侵種，希望納入課綱。林保署則指出，全台仍有超過 16 萬隻犬長期遊蕩在野外，成為生態破口。",s:[["公視新聞","https://news.pts.org.tw/article/723507"],["中央社","https://www.cna.com.tw/news/aloc/202512170176.aspx"]]}
   ]},
  {id:"harm",kicker:"為什麼不能放著不管",title:"遊蕩，對牠們和我們都不好",
   lede:"放養也好、在外繁殖也好，讓犬貓遊蕩都不符合動物福利。03.27 記者會列出遊蕩犬貓踩過的幾條「血淚紅線」：",
   items:[
    {h:"生態紅線",p:"犬群常成群圍攻：壽山曾有 5、6 隻狗圍攻一隻山羌。石虎遭攻擊後並未被取食，屬於追逐、玩弄的非取食性攻擊。馬頭山的觀察則記錄到，犬群已從咬死梅花鹿，變成會啃食。",s:[["03.27 記者會","https://wildatheart.org.tw/posts/2560"],["06.25 新聞稿","https://wildatheart.org.tw/posts/2599"],["報導者","https://www.twreporter.org/a/6-years-after-no-kill-policy-adopted-conflict-with-wildlife"],["公視新聞","https://news.pts.org.tw/article/838902"]],
     img:`<svg viewBox="0 0 240 110" role="img" aria-label="遊蕩犬群追逐石虎"><rect width="240" height="110" fill="#ece7f2"/><rect y="88" width="240" height="22" fill="#c9bcd9"/><use href="#dgr" x="4" y="50" width="64" height="36"/><use href="#dgr" x="60" y="40" width="70" height="39"/><g stroke="#a594bf" stroke-width="2" stroke-linecap="round"><path d="M136 56H146M134 66H148"/></g><use href="#lpc" x="152" y="52" width="72" height="36"/></svg>`},
    {h:"育幼也受影響",p:"一隻穿山甲媽媽的尾巴曾被遊蕩犬咬掉一截。產後寶寶想抓住媽媽的尾巴外出，卻抓不牢、滑落山坡。研究者指出，穿山甲斷尾的主因就是犬攻擊；受影響的不只一隻動物，還有牠的下一代。",s:[["窩窩","https://wuo-wuo.com/report/instantnews/1875-20231210news"]],
     img:`<svg viewBox="0 0 240 110" role="img" aria-label="斷尾的穿山甲媽媽與滑落山坡的寶寶"><rect width="240" height="110" fill="#ece7f2"/><path d="M0 110V52L240 96V110Z" fill="#c9bcd9"/><g transform="translate(150 0) scale(-1 1)"><g transform="rotate(-10 42 55)"><use href="#pgs" x="0" y="32" width="84" height="42"/></g></g><path d="M134 72Q160 68 178 80" stroke="#a594bf" stroke-width="1.6" fill="none" stroke-dasharray="3 3"/><g transform="rotate(130 194 80)"><use href="#pgl" x="178" y="72" width="32" height="16"/></g><path d="M206 66q6 2 8 8M212 62q8 3 10 12" stroke="#5b4a72" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>`},
    {h:"防疫紅線",p:"2013 年在鼬獾身上驗出絕跡 50 年的狂犬病毒。遊蕩犬與野生動物共域，咬傷事件可能讓病毒傳到犬隻、再傳到人。",s:[["報導者","https://www.twreporter.org/a/6-years-after-no-kill-policy-adopted-conflict-with-wildlife"],["04.08 聲明","https://wildatheart.org.tw/posts/2563"]],
     img:`<svg viewBox="0 0 240 110" role="img" aria-label="狂犬病可能從鼬獾經由遊蕩犬傳到人"><rect width="240" height="110" fill="#ece7f2"/><g fill="#c9bcd9"><circle cx="40" cy="48" r="28"/><circle cx="120" cy="48" r="28"/><circle cx="200" cy="48" r="28"/></g><use href="#fbd" x="15" y="37" width="50" height="20"/><use href="#dgs" x="97" y="34" width="46" height="26"/><use href="#hus" x="191" y="27" width="18" height="40"/><g stroke="#5b4a72" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M70 48H90M84 42L92 48L84 54M150 48H170M164 42L172 48L164 54"/></g><g font-size="11" fill="#5b4a72" text-anchor="middle"><text x="40" y="96">鼬獾</text><text x="120" y="96">遊蕩犬</text><text x="200" y="96">人</text></g></svg>`},
    {h:"道路交通安全紅線",p:"交通部統計，近五年每年有 2,500 到 3,000 件因撞擊動物造成人員受傷的事故。郵差、外送員、物流人員首當其衝。",s:[["03.27 記者會（台灣機車路權促進會）","https://wildatheart.org.tw/posts/2560"]],
     img:`<svg viewBox="0 0 240 110" role="img" aria-label="遊蕩犬追逐機車騎士"><rect width="240" height="110" fill="#ece7f2"/><rect y="80" width="240" height="30" fill="#c9bcd9"/><path d="M0 98H240" stroke="#fefefe" stroke-width="3" stroke-dasharray="14 10"/><g transform="translate(140 30)"><path d="M28 28L34 6" stroke="#8a76a6" stroke-width="10" stroke-linecap="round"/><circle cx="36" cy="-3" r="7" fill="#8a76a6"/><path d="M29 -4Q30 -12 37 -11Q44 -10 43 -2Z" fill="#5b4a72"/><path d="M34 8L64 13" stroke="#8a76a6" stroke-width="4.5" stroke-linecap="round"/><path d="M4 46Q4 30 22 30H42Q46 30 48 40H62L68 14H74L72 20L80 46Q70 52 60 48H22Q8 52 4 46Z" fill="#5b4a72"/><path d="M30 28L50 32L56 44" stroke="#8a76a6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M62 12H76" stroke="#5b4a72" stroke-width="3" stroke-linecap="round"/><circle cx="14" cy="50" r="9" fill="#5b4a72"/><circle cx="72" cy="50" r="9" fill="#5b4a72"/><circle cx="14" cy="50" r="3" fill="#c9bcd9"/><circle cx="72" cy="50" r="3" fill="#c9bcd9"/></g><use href="#dgr" x="28" y="42" width="80" height="45"/><g stroke="#a594bf" stroke-width="2" stroke-linecap="round"><path d="M114 56H128M112 66H130"/></g></svg>`},
    {h:"追咬行人",p:"嘉義竹崎內埔村因長期餵食形成犬群，多次發生追車、咬人、行人跌倒，餵食者被依法認定為飼主並裁罰 8 萬 6 千元。彰化也有 7 旬婦人騎腳踏車遭 3 隻犬攻擊。",s:[["03.27 記者會","https://wildatheart.org.tw/posts/2560"]],
     img:`<svg viewBox="0 0 240 110" role="img" aria-label="遊蕩犬群追咬行人"><rect width="240" height="110" fill="#ece7f2"/><rect y="86" width="240" height="24" fill="#c9bcd9"/><use href="#hum" x="104" y="4" width="36" height="81"/><use href="#dgs" x="2" y="62" width="42" height="24"/><use href="#dgs" x="50" y="55" width="64" height="36"/><path d="M111 63l3 3-3 3" stroke="#fefefe" stroke-width="1.6" fill="none" stroke-linecap="round"/><g transform="translate(240 0) scale(-1 1)"><use href="#dgr" x="8" y="50" width="66" height="37"/></g><g stroke="#5b4a72" stroke-width="2" stroke-linecap="round"><path d="M98 10l-6-4M146 10l6-4M96 20h-7M148 20h7"/></g></svg>`},
    {h:"災害搜救紅線",p:"災害現場隨意丟棄的飼料，曾吸引搜救犬偏離任務，耽誤黃金救援時間。",s:[["03.27 記者會","https://wildatheart.org.tw/posts/2560"]],
     img:`<svg viewBox="0 0 240 110" role="img" aria-label="搜救犬被地上的飼料吸引"><rect width="240" height="110" fill="#ece7f2"/><path d="M0 110V80L40 64L70 78L110 60L150 82L190 66L240 80V110Z" fill="#c9bcd9"/><use href="#dgs" x="56" y="40" width="72" height="40"/><rect x="80" y="54" width="22" height="9" rx="2" fill="#a594bf"/><path d="M91 55.5V61.5M88 58.5H94" stroke="#fefefe" stroke-width="1.6"/><g fill="#5b4a72"><circle cx="150" cy="80" r="2.6"/><circle cx="157" cy="82" r="2.6"/><circle cx="153" cy="76" r="2.6"/><circle cx="162" cy="78" r="2.6"/></g><path d="M150 72Q144 68 146 62Q148 56 140 54M160 72Q156 64 150 62Q140 58 134 52" stroke="#a594bf" stroke-width="2" fill="none" stroke-linecap="round" stroke-dasharray="3 3"/></svg>`},
    {h:"農漁畜牧的損失",p:"犬群常圍獵：苗栗銅鑼一處放牧雞場，8 隻遊蕩犬從圍欄破口闖入，200 隻蛋雞被咬死 160 隻。台南龍崎與高雄內門交界也有大量養雞戶長期飽受犬害。",s:[["自由時報","https://news.ltn.com.tw/news/life/breakingnews/4430964"],["06.25 新聞稿","https://wildatheart.org.tw/posts/2599"],["03.27 記者會","https://wildatheart.org.tw/posts/2560"]],
     img:`<svg viewBox="0 0 240 110" role="img" aria-label="犬群圍住雞舍"><rect width="240" height="110" fill="#ece7f2"/><rect y="88" width="240" height="22" fill="#c9bcd9"/><g fill="#a594bf"><rect x="84" y="44" width="76" height="46"/><path d="M76 46L122 20L168 46Z"/></g><use href="#chk" x="92" y="64" width="24" height="22"/><use href="#chk" x="126" y="62" width="27" height="25"/><g stroke="#ece7f2" stroke-width="2"><path d="M94 54V88M106 54V88M118 54V88M130 54V88M142 54V88M154 54V88"/></g><use href="#dgs" x="-4" y="56" width="56" height="31"/><use href="#dgs" x="44" y="66" width="40" height="22"/><g transform="translate(240 0) scale(-1 1)"><use href="#dgr" x="4" y="50" width="66" height="37"/></g></svg>`},
    {h:"犬貓自己的福利",p:"遊蕩的犬貓在外面對老病、車禍重傷，沒有人負責。嘉義一隻被遺棄在山區的牛頭㹴，被車撞癱坐在路邊。收容所也因零撲殺成了變相的終養場。",s:[["中央社","https://www.cna.com.tw/news/aloc/202411060298.aspx"],["03.10 新聞稿","https://wildatheart.org.tw/posts/2555"]],
     img:`<svg viewBox="0 0 240 110" role="img" aria-label="路邊受傷的犬隻"><rect width="240" height="110" fill="#ece7f2"/><rect y="78" width="240" height="32" fill="#c9bcd9"/><path d="M0 96H240" stroke="#fefefe" stroke-width="3" stroke-dasharray="14 10"/><use href="#dgl" x="76" y="48" width="84" height="34"/><path d="M178 40v-12M172 34h12" stroke="#a594bf" stroke-width="4"/></svg>`}
   ]}
 ],
 casesKicker:"我們的主張",
 casesTitle:"從源頭管理，而不是末端救傷",

 cases:[
  {id:"hot",n:"生態熱區治理",now:"06.25 與保育、研究團體共同提出三項政策建議",
   p:"龍崎與內門交界的泥岩惡地是連續的穿山甲生活圈，但台南市的「TN 但不 R」政策疑似只劃到牛埔里。野生動物活動不認行政邊界。",
   asks:[
    "生態熱區管理措施法制化：熱區內禁餵、捕捉不回置、取締放養。",
    "建立跨縣市生態治理機制，不讓行政界線成為管理漏洞。",
    "中央與縣市提供足夠的捕捉、收容、執法與監測資源。"
   ],
   terms:[
    ["生態熱區","保育類物種集中、易受遊蕩動物影響的區域，應優先管理。",TI.hot],
    ["TN 但不 R","捕捉、絕育後不回放原地，避免犬隻繼續在棲地活動。",TI.tnr],
    ["移動式捕獸夾","台灣石虎保育協會的比喻：遊蕩犬會自行移動、追逐野生動物，風險不亞於陷阱。",TI.trap]
   ],
   src:[["06.25 新聞稿","2599"]]},
  {id:"feed",n:"餵食就要負責",now:"03.27 要求農業部正面回應",
   p:"03.27 有餵食團體到農業部前抗議，主張「餵食不應視為飼主」。我們認為這會讓風險轉嫁給用路人、納稅人和野生動物。",
   asks:[
    "長期餵食並形成管理事實者，應視為實質飼主、負起責任。",
    "若否認餵食者責任，未來事故發生時由農業部承擔補償責任。",
    "生態敏感區與周邊緩衝區全面禁止餵食；生態損失由農業部編列保育預算填補。"
   ],
   terms:[
    ["實質飼主","持續、固定提供食物，就已介入動物的生存與行為，屬於有管領事實的飼主。",TI.owner],
    ["責任餵食","國際上常被引用的最低標準（ICAM 指引）：不在生態敏感區、不在易衝突地點餵食，動物須全數絕育。這只是餵食者的責任底線，不代表符合就能免責；餵食者仍是飼主，須為動物造成的傷害負責。",TI.feedok],
    ["準飼主責任","保加利亞動物保護法規定，管理遊蕩動物的個人或團體，對其管理的動物負有準飼主責任。",TI.quasi]
   ],
   src:[["03.27 記者會","2560"]]},
  {id:"shelter",n:"收容制度正常化",now:"2025.09.22 發起「反對毀林建收容」聯合聲明",
   p:"零撲殺後，2024 年收容所安樂死執行率只有約 1%，收容所成了變相的終養場。政府又傳出要在林地蓋遊蕩犬收容所，用森林去解決收容空間不足。",
   asks:[
    "安樂死回歸獸醫專業評估，讓收容所恢復中繼與送養的功能。",
    "不得在林地設置收容所，國有地應以保護原生動物為優先。",
    "強化飼主責任、落實晶片登記、嚴禁棄養、推動結紮。"
   ],
   terms:[
    ["人道處理","對重病、傷殘或高攻擊風險的動物，由獸醫評估後執行安樂死。",TI.vet],
    ["邊緣效應","設施切進森林後，邊緣地帶的外來種入侵、人為干擾與疾病傳播都會增加。",TI.edge]
   ],
   src:[["聯合聲明","2500"],["03.10 新聞稿","2555"]]},
  {id:"edu",n:"讓議題被公開討論",now:"03.10 在全國 NGOs 環境會議場外召開記者會",
   p:"蠻野今年在全國 NGOs 環境會議提出三項建言。動保組由關懷生命協會與動物保護行政監督聯盟（動督盟）主責，01.16 初審時兩案被否決、一案修正後再議，都沒有進入大會。平台 04.07 的集體聲明則表示結果是「未形成共識」，而非拒絕討論。",
   asks:[
    "108 課綱將犬貓列入外來入侵種的教學舉例。",
    "環境會議建立公開的提案審查原則與否決理由。",
    "動物政策納入保育、公衛、交通安全等跨領域專家意見。"
   ],
   terms:[
    ["外來入侵種","家犬、家貓是人類馴化的動物，牠們的家在人身邊，不在野外。",TI.alien],
    ["One Health","人類、家畜、野生動植物與生態系統的健康是一體的。遊蕩犬貓與野生動物共域，會造成防疫缺口。",TI.onehealth],
    ["共識決","需要充分溝通、讓各方意見被考量的決策方式。若初審就賦予各團體否決權，「共識」會從討論結果變成前提條件。",TI.consensus]
   ],
   src:[["03.10 新聞稿","2555"],["04.08 聲明","2563"]]}
 ],
 extraSrc:"IUCN、Nature Communications、Biological Conservation、Scientific Reports、林業及自然保育署、台灣機車路權促進會、窩窩、報導者、公視新聞、公視我們的島、環境資訊中心、中央社、自由時報",
 cta:"讓保育與動物福利一起往前",
 tl:[
  {d:"2023",c:"edu",k:"背景",t:"第 20 屆全國 NGOs 環境會議：蠻野的三項遊蕩動物建言獲列管",p:"成立族群管理討論平台、建立收容所人道處理標準、盤點生態熱區。2024 年議題重整時未再列管。",pr:"2563",prl:"見聲明"},
  {d:"2025/09/22",c:"shelter",k:"新聞稿・聲明",big:1,t:"「反對毀林建收容」聯合聲明",p:"共同聲明：台灣石虎保育協會、台灣蠻野心足生態協會、臺灣蜻蜓學會、宜蘭縣環境保護聯盟、為野生動物而走行動聯盟、彰化縣野鳥學會、挺挺動物應援團、臺灣爬行類動物保育協會、臺灣野灣野生動物保育協會、台灣野生動物救傷與保育學會、高雄市馬頭山自然人文協會。",pr:"2500",prl:"聯合聲明"},
  {d:"2025/12/23",c:"edu",k:"審查",t:"在 NGOs 環境會議動物保護組提出三項建言",p:"課綱列犬貓為外來入侵種、收容所依評估執行安樂死、禁止遊蕩犬貓餵食。",pr:"2563",prl:"見聲明"},
  {d:"2026/01/16",c:"edu",k:"審查",t:"動保組初審：兩案否決、一案修正後再議",p:"02.09 關懷生命協會提出禁餵案的修正版本，02.13 蠻野回覆無法接受；02.11 動督盟理事長來信通知另兩案否決；02.24 關懷生命協會回覆禁餵案未取得共識。",pr:"2563",prl:"見聲明"},
  {d:"2026/03/10",c:"edu",k:"記者會",big:1,t:"生態風險不能說？遊蕩動物議題遭拒於環境會議之外",p:"聲明團體：台灣蠻野心足生態協會、為野生動物而走行動聯盟、台灣石虎保育協會、台南社大環境小組、台灣猛禽研究會、臺灣蜻蜓學會、挺挺動物應援團、臺灣爬行動物保育協會、臺灣野灣野生動物保育協會、台灣野生動物救傷與保育學會。",pr:"2555"},
  {d:"2026/03/27",c:"feed",k:"記者會",big:1,t:"反對「餵食免責論」　農業部應說清楚誰負責",p:"與為野生動物而走行動聯盟、台灣機車路權促進會、台灣安全駕駛監督聯盟共同召開。",pr:"2560"},
  {d:"2026/04/07",c:"edu",k:"背景",t:"全國 NGOs 環境會議平台發布集體聲明",p:"平台表示蠻野提案的結果是「未形成共識」，而非「拒絕討論」或「排除議題」。",pr:"2563",prl:"見聲明"},
  {d:"2026/04/08",c:"edu",k:"新聞稿・聲明",t:"針對 3 月 10 日全國 NGOs 環境會議外記者會聲明",p:"說明事前溝通的經過，並指出「未形成共識」的說法是 03.12 臨時會議才訂定，此前的審查規範只有通過、修正後通過與不通過。",pr:"2563",prl:"聲明"},
  {d:"2026/06/25",c:"hot",k:"記者會",big:1,t:"小穿山甲過半數來不及長大 遭遊蕩犬殺！",p:"屏科大追蹤的幼年穿山甲「花生」與「阿喬」同一天被發現死亡。出席：為野生動物而走行動聯盟、屏東科技大學野生動物保育研究所、台灣石虎保育協會、台灣蠻野心足生態協會、野灣野生動物保育協會。",pr:"2599"}
 ]
});
const THM={dolphin:"ocean",reef:"ocean",wetland:"ocean","taichung-power":"energy",nuclear:"energy",kehe:"energy","onshore-wind":"energy","tcc-hoping":"indig",mining:"indig",shalun:"land",erlin:"land",qiaotou:"land",wildlife:"wild",degrowth:"degrowth"};
PJ.forEach(p=>p._th=THM[p.id]);
