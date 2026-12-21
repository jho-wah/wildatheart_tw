/* 公開活動
   填好 GCAL 兩個欄位後，月曆會直接讀「蠻野公開活動」Google 日曆；
   沒填或讀取失敗時，改用下方 EVENTS 清單。
   d：開始日 YYYY-MM-DD；e：結束日（多日活動才填）；t：時間；k：類別；u：連結；en：英文版 [標題, 地點] */
window.GCAL={calendarId:"",apiKey:""};
window.EVENTS=[
 {d:"2026-12-05",k:"放映",h:"鹿港反杜邦 40 年紀錄片展《奔馳的縱貫線》",p:"鹿港低厝仔泰安宮",en:["Documentary screening: 40 years since the Lukang anti-DuPont movement","Tai’an Temple, Lukang"]},
 {d:"2026-12-05",k:"擺攤",t:"14:00–17:00",h:"阮兜講台語・台語文推廣攤位",p:"彰化 台語文創意園區",en:["Taiwanese language outreach booth","Taiwanese Language Creative Park, Changhua"]},
 {d:"2026-12-11",k:"記者會",t:"10:00",h:"核安三原則未落實　行政院勿草率修法｜全國廢核行動平台記者會",p:"立法院中興大樓 103 會議室",u:"https://www.wildatheart.org.tw/posts/2643",en:["Press conference: nuclear safety principles unmet, no hasty law change","Legislative Yuan, Chung-Hsing Building, Room 103"]},
 {d:"2026-12-11",e:"2026-12-13",k:"擺攤",h:"《野，不遠－野生動物保育祭》",p:"高雄駁二",u:"https://www.ktnp.gov.tw/News_Content.aspx?n=5654361B474B8EFF&sms=BF1954FACE1D31AD&s=962798DEE46CE265",en:["“Wild, Not Far” Wildlife Conservation Festival","Pier-2 Art Center, Kaohsiung"]},
 {d:"2026-12-12",e:"2026-12-13",k:"擺攤",h:"2026 布袋音樂節教育體驗區",p:"嘉義布袋",u:"https://www.facebook.com/LightForGrowth/",en:["Budai Music Festival education zone","Budai, Chiayi"]},
 {d:"2026-12-15",k:"記者會",t:"10:00",h:"協和電廠健康成本報告記者會",p:"立法院中興大樓 101 會議室",u:"https://www.wildatheart.org.tw/posts/2646",en:["Press conference: health-cost report on the Hsieh-ho Power Plant","Legislative Yuan, Chung-Hsing Building, Room 101"]},
 {d:"2026-12-22",k:"記者會",t:"09:30–10:00",h:"採礦 50 年，亞泥首次環評｜環評前記者會",en:["Press conference: After 50 years of mining, Asia Cement’s first EIA"]},
 {d:"2026-12-22",k:"審查",t:"10:00–12:00",h:"亞泥新城山礦場補辦環評第一次審查會",en:["First EIA review meeting: Asia Cement Xinchengshan Quarry"]},
 {d:"2026-12-23",k:"講座",t:"19:00",h:"去成長講座第三場｜走向不需成長的繁榮",u:"https://forms.gle/CfoVP2u8Gwgi9mii7",en:["Degrowth lecture 3: Prosperity without growth"]},
 {d:"2026-12-26",e:"2026-12-27",k:"擺攤",h:"彰化海烏節",p:"彰化",en:["Changhua Mullet Festival","Changhua"]},
 {d:"2027-01-19",k:"開庭",t:"16:30",h:"臺中港填海環評案開庭",en:["Court hearing: Taichung Port land reclamation EIA case"]}
];
