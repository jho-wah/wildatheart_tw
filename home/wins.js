/* 已經改變的事：每一筆 = 類別 c、年份 y、w（1=成果，0=參與）、標籤 g、說明 t、連結 u、英文 e:[標籤, 說明]
   類別對應官網「議題與行動」六大分類；同類別同年份會合併成一個節點 */
window.WCOLS=[
 ["land","國土山林","Land & Forests"],
 ["ocean","海洋生態","Marine Ecology"],
 ["energy","能源轉型正義","Just Energy Transition"],
 ["degrowth","永續循環經濟","Circular Economy"],
 ["indig","原住民族權益","Indigenous Rights"],
 ["wild","野生動物保育","Wildlife Conservation"],
 ["lit","公益訴訟","Public-Interest Litigation"]
];
window.WINS=[
 {c:"land",y:2001,w:0,g:"陽明山保變住",t:"社區媽媽組成「草山生態文史聯盟」，監督住 6-6 開發",u:"../projects/qiaotou.html",e:["Yangmingshan","Local mothers form the Caoshan Ecology & Heritage Alliance to monitor the Zhu 6-6 development"]},
 {c:"land",y:2014,w:1,g:"陽明山保變住",t:"住 6-6 撤銷環評案，居民勝訴確定",u:"../projects/qiaotou.html",e:["Yangmingshan","Residents win final ruling revoking the Zhu 6-6 EIA approval"]},
 {c:"land",y:2026,w:0,g:"南科沙崙",t:"二階環評範疇界定，要求迴避草鴞生態熱區",u:"../projects/shalun.html",e:["Shalun Science Park","Second-stage EIA scoping: we demand the park avoid grass owl hotspots"]},
 {c:"land",y:2026,w:0,g:"二林精機",t:"環評大會決議補正後再審",u:"../projects/erlin.html",e:["Erlin Precision Machinery Park","EIA committee sends the case back for revision"]},
 {c:"land",y:2026,w:0,g:"橋頭糖廠",t:"提出百頃森林雙贏解套方案",u:"../projects/qiaotou.html",e:["Qiaotou Sugar Factory","We propose a win-win plan to save 100 hectares of forest"]},

 {c:"ocean",y:2007,w:0,g:"台灣白海豚",t:"台灣媽祖魚保育聯盟成立，蠻野是六個發起團體之一",u:"../projects/dolphin.html",e:["Taiwanese white dolphin","Matsu’s Fish Conservation Union, Taiwan founded; we are one of six founding groups"]},
 {c:"ocean",y:2011,w:1,g:"台灣白海豚",t:"國光石化撤案，白海豚棲地暫時保住",u:"../projects/dolphin.html",e:["Taiwanese white dolphin","Kuokuang Petrochemical project withdrawn; dolphin habitat spared"]},
 {c:"ocean",y:2018,w:0,g:"藻礁・三接",t:"居民提起三接海岸利用許可行政訴訟",u:"https://www.wildatheart.org.tw/posts/2616",e:["Algal reef & fossil gas terminal","Residents sue over the third fossil gas terminal’s coastal use permit"]},
 {c:"ocean",y:2020,w:1,g:"台灣白海豚",t:"中華白海豚野生動物重要棲息環境公告生效",u:"../projects/dolphin.html",e:["Taiwanese white dolphin","Major wildlife habitat for the white dolphin officially designated"]},
  {c:"ocean",y:2024,w:1,g:"海洋保育法",t:"立法院三讀通過《海洋保育法》",u:"https://www.greenpeace.org/taiwan/update/41607/3%E5%88%86%E9%90%98%E5%85%A8%E7%90%83%E7%92%B0%E5%A2%83%E7%84%A6%E9%BB%9E%EF%BC%9A2024%E5%B9%B47%E6%9C%88%EF%BC%9A%E8%87%BA%E7%81%A3%E4%B8%89%E8%AE%80%E9%80%9A%E9%81%8E%E3%80%8A%E6%B5%B7%E6%B4%8B/",e:["Ocean Conservation Act","The Legislative Yuan passes the Ocean Conservation Act"]},
 {c:"ocean",y:2025,w:1,g:"台灣白海豚",t:"法院首度肯認公民團體可為白海豚提告",u:"https://taeanimal.org.tw/model_action.php?sn=1768",e:["Taiwanese white dolphin","Court recognises for the first time that conservation groups can sue on the dolphin’s behalf"]},
 {c:"ocean",y:2026,w:1,g:"藻礁・三接",t:"三接 95.4 公頃海岸利用許可撤銷確定",u:"../projects/reef.html",e:["Algal reef & fossil gas terminal","Final ruling revokes the fossil gas terminal’s 95.4-hectare coastal use permit"]},
 {c:"ocean",y:2026,w:0,g:"台灣白海豚",t:"提告環境部，聲請台中港南填方區停工",u:"https://www.wildatheart.org.tw/posts/2621",e:["Taiwanese white dolphin","We sue the Ministry of Environment to halt the Taichung Port land reclamation"]},

 {c:"energy",y:2012,w:0,g:"非核家園",t:"協助 25 位原告提起撤銷核二 1 號機重新啟動的行政爭訟",u:"../projects/nuclear.html",e:["Nuclear-free homeland","We help 25 plaintiffs challenge the restart of Kuosheng Unit 1"]},
  {c:"energy",y:2018,w:1,g:"深澳電廠",t:"行政院宣布深澳燃煤電廠停建",u:"https://www.wildatheart.org.tw/posts/1518",e:["Shenao Power Plant","The Executive Yuan announces the Shenao coal-fired power plant will not be built"]},
 {c:"energy",y:2024,w:0,g:"中火擴建",t:"燃氣二期通過一階環評，居民委由專職律師提告",u:"../projects/taichung-power.html",e:["Taichung Power Plant","Residents sue over the gas phase II EIA, represented by our staff lawyer"]},
 {c:"energy",y:2026,w:1,g:"中火擴建",t:"燃氣二期環評結論撤銷",u:"https://www.wildatheart.org.tw/posts/2626",e:["Taichung Power Plant","Court revokes the gas phase II EIA approval"]},
 {c:"energy",y:2026,w:0,g:"協和電廠・四接",t:"提起撤銷四接環評訴訟並聲請停止執行",u:"../projects/kehe.html",e:["Hsieh-ho Power Plant & 4th fossil gas terminal","We file suit to revoke the EIA and seek a suspension"]},
 {c:"energy",y:2026,w:0,g:"陸域風機",t:"受影響居民串聯，要求停止新設陸域風機",u:"../projects/onshore-wind.html",e:["Onshore wind","Affected residents join forces to call for a halt to new onshore turbines"]},

 {c:"degrowth",y:2007,w:0,g:"蘇花高",t:"對蘇花高政策環評提出意見",u:"https://www.wildatheart.org.tw/posts/258",e:["Suhua Freeway","We comment on the Suhua Freeway policy EIA"]},
 {c:"degrowth",y:2023,w:0,g:"源頭減塑",t:"與荒野保護協會推廣「沒塑去旅行」",u:"https://www.wildatheart.org.tw/posts/2110",e:["Plastic reduction","“Travel without plastic” campaign with the Society of Wilderness"]},
 {c:"degrowth",y:2024,w:0,g:"蘇花改",t:"出席蘇花公路安全提升計畫環評會議",u:"https://www.wildatheart.org.tw/posts/2198",e:["Suhua Highway","We speak at the EIA meeting on the Suhua Highway safety upgrade"]},
 {c:"degrowth",y:2025,w:0,g:"焚化爐",t:"要求停止焚化爐適用促參獎勵",u:"https://www.wildatheart.org.tw/posts/2433",e:["Incinerators","We call for an end to private-investment incentives for incinerators"]},
 {c:"degrowth",y:2026,w:0,g:"去成長",t:"「拯救環境的去成長」系列講座",u:"../projects/degrowth.html",e:["Degrowth","“Degrowth to save the environment” lecture series"]},

 {c:"indig",y:2004,w:0,g:"還我土地",t:"協助太魯閣族人辦理土地所有權移轉登記",u:"../projects/mining.html",e:["Return Our Land","We help Truku landowners file to reclaim title to their land"]},
 {c:"indig",y:2010,w:1,g:"司馬庫斯",t:"風倒櫸木案無罪定讞",u:"https://www.wildatheart.org.tw/posts/489",e:["Smangus","Final acquittal in the fallen zelkova case"]},
 {c:"indig",y:2014,w:1,g:"還我土地",t:"兩名第一代地主取得土地所有權",u:"../projects/mining.html",e:["Return Our Land","Two first-generation Truku landowners regain title"]},
 {c:"indig",y:2021,w:1,g:"還我土地",t:"最高行政法院：亞泥礦權展限前未辦諮商同意，違法",u:"../projects/mining.html",e:["Return Our Land","Supreme Administrative Court: extending Asia Cement’s mining right without consultation was unlawful"]},
 {c:"indig",y:2021,w:0,g:"台泥和平廠",t:"德卡倫部落提起行政訴訟，要求重辦環評",u:"../projects/tcc-hoping.html",e:["TCC Hoping Plant","Dekalun community files suit demanding a new EIA"]},
 {c:"indig",y:2023,w:1,g:"礦業法修法",t:"《礦業法》三讀，既有礦場須補辦原民諮商同意",u:"../projects/mining.html",e:["Mining Act reform","Mining Act amended: existing mines must obtain Indigenous consent"]},
 {c:"indig",y:2025,w:1,g:"台泥和平廠",t:"最高行政法院：傳統領域不限公有地",u:"https://www.cet-taiwan.org/news/202506/4704",e:["TCC Hoping Plant","Supreme Administrative Court: traditional territory is not limited to public land"]},
 {c:"indig",y:2026,w:0,g:"礦業法修法",t:"監督 24 礦補辦諮商同意",u:"../projects/mining.html",e:["Mining Act reform","Monitoring 24 mines still seeking consent"]},

 {c:"wild",y:2023,w:1,g:"遊蕩犬貓",t:"三項遊蕩動物建言獲全國 NGOs 環境會議列管",u:"https://www.wildatheart.org.tw/posts/2563",e:["Free-roaming dogs and cats","Our three proposals on free-roaming animals are adopted for follow-up by the National NGOs Environmental Conference"]},
 {c:"wild",y:2025,w:0,g:"遊蕩犬貓",t:"「反對毀林建收容」聯合聲明",u:"https://www.wildatheart.org.tw/posts/2500",e:["Free-roaming dogs and cats","Joint statement opposing clearing forest to build animal shelters"]},
 {c:"wild",y:2026,w:0,g:"遊蕩犬貓",t:"反對「餵食免責論」，要求農業部說清楚誰負責",u:"https://www.wildatheart.org.tw/posts/2560",e:["Free-roaming dogs and cats","We oppose exempting feeders from responsibility and ask the Ministry of Agriculture who is accountable"]},
 {c:"wild",y:2026,w:0,g:"遊蕩犬貓",t:"記者會：小穿山甲過半數來不及長大，遭遊蕩犬殺",u:"https://www.wildatheart.org.tw/posts/2599",e:["Free-roaming dogs and cats","Press conference: over half of young pangolins are killed by free-roaming dogs"]},

 {c:"lit",y:2010,w:1,g:"中科三期",t:"95 年環評撤銷確定，台灣第一件居民撤銷環評勝訴",u:"https://erf.org.tw/20230224p/",e:["Central Taiwan Science Park III","Taiwan’s first final ruling in which residents overturned an EIA approval"]},
  {c:"lit",y:2010,w:1,g:"林內焚化廠",t:"居民撤銷環評勝訴確定，確認環評結論屬行政處分",u:"https://news.ltn.com.tw/news/life/paper/415214",e:["Linnei incinerator","Residents win a final ruling against the EIA, confirming that an EIA conclusion is an administrative decision"]},
  {c:"lit",y:2011,w:1,g:"元利都更",t:"最高行政法院裁定：都更範圍外的周邊居民也有訴訟資格",u:"https://www.wildatheart.org.tw/posts/576",e:["Yuanli urban renewal","Supreme Administrative Court rules that neighbours outside an urban renewal area also have standing to sue"]},
  {c:"lit",y:2012,w:1,g:"美麗灣",t:"最高行政法院首度撤銷美麗灣環評確定",u:"https://news.ltn.com.tw/news/life/breakingnews/1650867",e:["Miramar Resort","Supreme Administrative Court issues its first final ruling revoking the Miramar Resort EIA"]},
  {c:"lit",y:2012,w:1,g:"中科四期",t:"法院撤銷二林園區開發許可，全國首例",u:"https://e-info.org.tw/node/81133",e:["Central Taiwan Science Park IV","Court revokes the Erlin park development permit, the first such ruling in Taiwan"]},
 {c:"lit",y:2014,w:1,g:"中科三期",t:"訴訟上和解，促成環境權保障基金會設立",u:"https://www.wildatheart.org.tw/posts/908",e:["Central Taiwan Science Park III","Court settlement leads to the founding of the Environmental Rights Foundation"]},
 {c:"lit",y:2022,w:1,g:"中科三期",t:"二階環評結論撤銷，最高行政法院裁定停止執行",u:"https://erf.org.tw/20230224p/",e:["Central Taiwan Science Park III","Second-stage EIA revoked; Supreme Administrative Court orders a suspension"]},
 {c:"lit",y:2023,w:0,g:"樂生療養院",t:"院民持監察院糾正文，要求院舍空間平等協商",u:"https://www.wildatheart.org.tw/posts/2018",e:["Losheng Sanatorium","Residents deliver the Control Yuan’s censure and demand equal negotiation"]}
];
