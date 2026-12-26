// 東京・富士 12 日行程資料（v0.9.3 — 整合 Notion 筆記＋全程雨備＋飯店訂單＋逐日雨備行程 rainItems＋bike/雨備路線圖 bikeRoutes/bikeRainMaps）
// 修改行程只需改此檔案，不用動版面
// A／B 共用機場＋自由行時間軸（v0.9.13）
const AB_TIMELINE = {
  "02/18": [
    { time: "12:30", stayMin: 0, gapMin: 150, name: "出發前往桃園機場", type: "transport", stay: "", note: "國際線建議起飛前 2.5–3 小時抵達（JX804 15:00 起飛）", map: "桃園機場", hideUi: true },
    { time: "15:00", stayMin: 0, gapMin: 240, name: "JX804 TPE 起飛", type: "flight", stay: "", note: "星宇航空 台北→成田", map: "", hideUi: true },
    { time: "19:00", stayMin: 0, gapMin: 75, name: "JX804 落地 NRT", type: "flight", stay: "", note: "入境審查＋提行李約 1 小時", map: "成田機場", hideUi: true },
    { time: "20:15", stayMin: 0, gapMin: 75, name: "N'EX → Hotel Mystays Kanda", type: "transport", stay: "", note: "N'EX 至東京站約 45 分，再步行或計程車至飯店", map: "Hotel Mystays Kanda", hideUi: true },
    { time: "21:30", stayMin: 0, gapMin: 0, name: "Hotel Mystays Kanda Check-in", type: "hotel", stay: "", note: "移動日入住（與 C／D 同飯店）", map: "Hotel Mystays Kanda", hideUi: true }
  ],
  "02/24": [
    { time: "07:30", stayMin: 0, gapMin: 30, name: "東橫 INN 檢查結帳", type: "hotel", stay: "", note: "", map: "東橫INN 富士河口湖大橋", hideUi: true },
    { time: "08:00", stayMin: 0, gapMin: 135, name: "河口湖站 → 東京", type: "transport", stay: "", note: "預設：高速巴士（河口湖駅發）；富士急行特急僅於停駛時備援", map: "河口湖駅", hideUi: true },
    { time: "10:15", stayMin: 0, gapMin: 405, name: "自由行", type: "sight", stay: "", note: "自由活動：阿美橫丁伴手禮、咖啡、東京車站；全員可自由約", map: "上野", hideUi: true },
    { time: "17:00", stayMin: 0, gapMin: 60, name: "上野 → 成田機場（Skyliner）", type: "free", stay: "", note: "京成 Skyliner 上野→成田約 41 分；建議起飛前 2 小時抵達機場", map: "上野駅", hideUi: true },
    { time: "18:00", stayMin: 0, gapMin: 130, name: "成田機場 報到／寄艙", type: "transport", stay: "", note: "國際線 check-in 櫃檯起飛前 60 分鐘截止", map: "成田機場", hideUi: true },
    { time: "20:10", stayMin: 0, gapMin: 190, name: "JX805 NRT 起飛", type: "transport", stay: "", note: "星宇航空 成田→台北", map: "", hideUi: true },
    { time: "23:20", stayMin: 0, gapMin: 0, name: "JX805 TPE 落地", type: "flight", stay: "", note: "賦歸", map: "", hideUi: true }
  ]
};

const TRIP_DATA = {
  meta: {
    title: "東京・富士",
    subtitle: "12 日自助遊",
    dates: "2027.02.14 — 02.25",
    tags: ["東京市區", "川越舊街", "富士山・河口湖", "富士急樂園", "吉卜力美術館"],
    notionUrl: "https://obvious-breadfruit-bfa.notion.site/2027-02-12-11-41dc29fda758805b876dda47a75f7769"
  },

  flights: [
    { day: 1, code: "IT280", airline: "台灣虎航", route: "高雄小港 KHH → 成田 T2", time: "08:00 — 12:10", note: "建議 06:00 前抵達小港報到" },
    { day: 12, code: "IT281", airline: "台灣虎航", route: "成田 T2 → 高雄小港 KHH", time: "13:00 — 16:40", note: "建議 11:00 前抵達成田 T2" }
  ],

  // 飯店訂單（來源：Notion 飯店住宿 DB；ref=預訂確認碼、pin=PIN 碼）
  hotels: [
    { night: "02/14–17", name: "APA 飯店-山手大塚站塔", area: "豐島區 大塚", nights: 4, status: "已訂",
      ref: "5900738622", pin: "5877", checkin: "15:00 入住／10:00 退房", priceJpy: "48,404", priceTwd: "10,649" },
    { night: "02/18–19", name: "Hotel Mystays Kanda", area: "千代田區 神田", nights: 2, status: "已訂",
      ref: "5257556030", pin: "5143", checkin: "15:00 入住／11:00 退房", priceJpy: "22,451", priceTwd: "4,939" },
    { night: "02/20–21", name: "Okubo Hotei Hawaii", area: "澀谷", nights: 2, status: "已訂",
      ref: "5616769282", pin: "6731", checkin: "16:00 才可入住", priceJpy: "29,000", priceTwd: "6,380" },
    { night: "02/22–23", name: "東橫 INN 富士河口湖大橋", area: "河口湖町", nights: 2, status: "已訂",
      ref: "", pin: "", checkin: "到達預定 15:00–16:00；東橫INN會員卡別忘了", priceJpy: "26,980", priceTwd: "5,936" },
    { night: "02/24", name: "APA 飯店 上野御徒町 駅前", area: "台東區 上野御徒町", nights: 1, status: "預設（可改）",
      ref: "", pin: "", checkin: "—", priceJpy: "—", priceTwd: "—" }
  ],

  // Notion 規劃頁筆記（2026-12-22 擷取）
  notes: {
    travelers: [
      { name: "陳姿依", booking: "MR CHEN TZU-I", read: "ちん しい／チン シイ", baggage: "去程 15kg／回程 35kg" },
      { name: "王景穗", booking: "MR WANG CHING-SUI", read: "おう けいすい／オウ ケイスイ", baggage: "無託運行李" }
    ],
    flight: { pnr: "UDKPXK", price: "TWD 30,920", payment: "VISA（XXXX8618）Approved", status: "已開票",
      img1: "img/flight-booking-1.png", img2: "img/flight-booking-2.png" },
    bookingStatus: [
      { item: "訂機票", done: true },
      { item: "Skyliner 訂票", done: false },
      { item: "飯店住宿", done: false, note: "4/5 已訂，02/24 待訂" },
      { item: "餐廳預訂", done: false },
      { item: "旅遊保險（國泰 or 中華）", done: false },
      { item: "日幣換匯", done: false, note: "目前有日幣 ¥17,000" },
      { item: "退稅筆記", done: false },
      { item: "採購清單", done: false },
      { item: "優惠券整理", done: false }
    ],
    packing: [
      { group: "清潔用品", items: ["牙刷牙膏", "衛生棉", "洗面乳", "卸妝", "隱形眼鏡＋清潔", "衛生紙", "濕紙巾", "酒精", "錢包（分兩帶）"] },
      { group: "隨身物品", items: ["護照（含影本）＋身分證正反面影本", "身分證", "雨傘", "保溫瓶", "口罩", "行動電源", "帽子", "牙線棒"] },
      { group: "電器相關", items: ["手機＋充電器"] }
    ],
    taxRefund: { url: "https://youtu.be/AiAzC2_2tLE?si=sE86BsNZVVt0vv5q", label: "退稅筆記教學影片" }
  },

  // 參與人員（id=代稱；from/to=參與起訖 MM/DD，供依身分過濾行程與逐日標註在場者）
  participants: [
    { id: "A", name: "翻車魚一生只愛迎戰斑馬", icon: "🐡", iconImg: "img/icons/p-a.svg", from: "02/18", to: "02/24", arrive: "19:00", depart: "17:00",
  flightIn: "JX804 TPE 15:00 → NRT 19:00", flightOut: "JX805 NRT 20:10 → TPE 23:20",
  timeline: AB_TIMELINE },
    { id: "B", name: "屁股有一朵花", icon: "🌼", iconImg: "img/icons/p-b.svg", from: "02/18", to: "02/24", arrive: "19:00", depart: "17:00",
  flightIn: "JX804 TPE 15:00 → NRT 19:00", flightOut: "JX805 NRT 20:10 → TPE 23:20",
  timeline: AB_TIMELINE },
    { id: "C", name: "母湯薯", icon: "🐭", iconImg: "img/icons/p-c.svg", from: "02/14", to: "02/25" },
    { id: "D", name: "竭睿喵", icon: "🐱", iconImg: "img/icons/p-d.svg", from: "02/14", to: "02/25" }
  ],

  // 特別日文需求（v0.9.13）
  specialRequests: [
    { zh: "請不要放入蔥和香菜", ja: "ネギとパクチーはいれないでください", mnemonic: "內 gi 偷 怕哭七 哇 一咧那以 爹 哭打塞", img: "img/special/no-negi-cilantro-jp.png" }
  ],

  days: [
    {
      id: "day1", date: "02/14", weekday: "日", title: "抵達・入住・巢鴨",
      area: "小港 → 成田 → 日暮里 → 大塚", hotel: "APA 飯店-山手大塚站塔",
      flight: "IT280 小港 08:00 → 成田 T2 12:10（建議 06:00 前到小港）",
      items: [
        { time: "06:00", stayMin: 120, gapMin: 250, name: "高雄國際航空站", type: "flight", stay: "2 小時", note: "虎航 IT280 報到（PNR UDKPXK）", map: "高雄國際航空站",
          noteDraft: "託運額度：陳姿依 去程 15kg／回程 35kg；王景穗 無託運行李（僅手提）。PNR UDKPXK 已開票" },
        { time: "12:10", stayMin: 60, gapMin: 52, name: "成田機場 空港第二ビル駅", type: "transport", stay: "1 小時", note: "京成 Skyliner 或 N'EX 進市區", map: "成田空港 空港第二ビル駅",
          noteDraft: "Skyliner 尚未訂票（Notion 待辦）；備選：N'EX 或京成本線＋普通車（較便宜但較慢）" },
        { time: "14:02", stayMin: 15, gapMin: 15, name: "日暮里站", type: "transport", stay: "15 分鐘", note: "轉車", map: "日暮里駅" },
        { time: "14:32", stayMin: 5, gapMin: 5, name: "大塚站", type: "transport", stay: "5 分鐘", note: "", map: "大塚駅" },
        { time: "14:42", stayMin: 30, gapMin: 3, name: "APA 飯店-山手大塚站塔", type: "hotel", stay: "30 分鐘", note: "Check-in／寄行李", map: "APA Hotel Yamanote Otsuka Eki Tower" },
        { time: "15:15", stayMin: 90, gapMin: 23, name: "巢鴨地藏通商店街", type: "shop", stay: "1.5 小時", note: "老舖散步", map: "巢鴨地藏通商店街",
          rainAlt: {"name":"Sunshine City 池袋","note":"室內水族館＋天文館＋購物，JR 山手線直達"} },
        { time: "17:08", stayMin: 30, gapMin: 97, name: "西友超市", type: "shop", stay: "30 分鐘", note: "逛完視當下情況：直接回飯店或繼續逛", map: "西友超市 大塚" },
        { time: "19:15", stayMin: 0, gapMin: 0, name: "APA 飯店-山手大塚站塔", type: "hotel", stay: "", note: "返回飯店", map: "APA Hotel Yamanote Otsuka Eki Tower" }
      ],
      notes: ["第一天別排太滿，巢鴨＋大塚周邊即可"],
      rainItems: [
        { time: "06:00", stayMin: 120, gapMin: 250, name: "高雄國際航空站", type: "flight", stay: "2 小時", note: "虎航 IT280 報到（PNR UDKPXK）", map: "高雄國際航空站" },
        { time: "12:10", stayMin: 60, gapMin: 52, name: "成田機場 空港第二ビル駅", type: "transport", stay: "1 小時", note: "京成 Skyliner 或 N'EX 進市區", map: "成田空港 空港第二ビル駅" },
        { time: "14:02", stayMin: 15, gapMin: 15, name: "日暮里站", type: "transport", stay: "15 分鐘", note: "轉車", map: "日暮里駅" },
        { time: "14:32", stayMin: 5, gapMin: 5, name: "大塚站", type: "transport", stay: "5 分鐘", note: "", map: "大塚駅" },
        { time: "14:42", stayMin: 30, gapMin: 15, name: "APA 飯店-山手大塚站塔", type: "hotel", stay: "30 分鐘", note: "Check-in／寄行李", map: "APA Hotel Yamanote Otsuka Eki Tower" },
        { time: "15:27", stayMin: 90, gapMin: 0, name: "Sunshine City 池袋", type: "shop", stay: "1.5 小時", note: "室內水族館＋天文館＋購物，JR 山手線直達", map: "Sunshine City 池袋" },
        { time: "16:57", stayMin: 30, gapMin: 108, name: "西友超市", type: "shop", stay: "30 分鐘", note: "逛完視當下情況：直接回飯店或繼續逛", map: "西友超市 大塚" },
        { time: "19:15", stayMin: 0, gapMin: 0, name: "APA 飯店-山手大塚站塔", type: "hotel", stay: "", note: "返回飯店", map: "APA Hotel Yamanote Otsuka Eki Tower" }
      ]
    },
    {
      id: "day2", date: "02/15", weekday: "一", title: "川越小江戶",
      area: "大塚 → 川越市", hotel: "APA 飯店-山手大塚站塔",
      items: [
        { time: "08:00", stayMin: 0, gapMin: 46, name: "APA 飯店出發", type: "transport", stay: "", note: "JR 中央線 大塚→川越 approx 46 分", map: "APA Hotel Yamanote Otsuka Eki Tower" },
        { time: "08:46", stayMin: 10, gapMin: 14, name: "川越車站", type: "transport", stay: "10 分鐘", note: "", map: "川越駅" },
        { time: "09:10", stayMin: 90, gapMin: 13, name: "川越冰川神社", type: "sight", stay: "1.5 小時", note: "因緣神社・緣結樹", map: "川越冰川神社",
          noteDraft: "以因緣（緣結）聞名；境內「緣結樹」與緣結鈴是人氣拍照點；早上人較少",
          rainAlt: {"name":"川越一番街（屋簷下）","note":"雨天改走有屋簷的一番街商店，跳過露天神社"} },
        { time: "10:53", stayMin: 60, gapMin: 6, name: "菓子屋橫丁", type: "shop", stay: "1 小時", note: "江戶 Street 老街", map: "菓子屋横丁",
          rainAlt: {"name":"菓子屋橫丁（帶傘）","note":"部分店舖有屋簷；雨大改室内採購"} },
        { time: "11:59", stayMin: 60, gapMin: 5, name: "川越一番街 藏造老屋街道", type: "shop", stay: "1 小時", note: "午餐＋老街", map: "川越一番街" },
        { time: "13:04", stayMin: 30, gapMin: 2, name: "大正浪漫夢通老街", type: "sight", stay: "30 分鐘", note: "", map: "大正浪漫夢通",
          rainAlt: {"name":"大正浪漫夢通（帶傘）","note":"街景拍照；雨大縮短"} },
        { time: "13:36", stayMin: 15, gapMin: 76, name: "川越 熊野神社", type: "sight", stay: "15 分鐘", note: "", map: "川越熊野神社",
          rainAlt: {"name":"川越 熊野神社（帶傘）","note":"露天參道，雨大可跳過"} },
        { time: "15:07", stayMin: 0, gapMin: 0, name: "APA 飯店-山手大塚站塔", type: "hotel", stay: "", note: "返回", map: "APA Hotel Yamanote Otsuka Eki Tower" }
      ],
      notes: ["川越 JR 中央線單程 approx ¥750，用 Suica/PASMO"],
      rainItems: [
        { time: "08:00", stayMin: 0, gapMin: 46, name: "APA 飯店出發", type: "transport", stay: "", note: "JR 中央線 大塚→川越 approx 46 分", map: "APA Hotel Yamanote Otsuka Eki Tower" },
        { time: "08:46", stayMin: 10, gapMin: 14, name: "川越車站", type: "transport", stay: "10 分鐘", note: "", map: "川越駅" },
        { time: "09:10", stayMin: 60, gapMin: 89, name: "川越冰川神社", type: "shop", stay: "1 小時", note: "主要目標，雨大速去速回", map: "川越冰川神社" },
        { time: "11:39", stayMin: 60, gapMin: 5, name: "川越一番街 藏造老屋街道", type: "shop", stay: "1 小時", note: "午餐＋老街+咖啡廳", map: "川越一番街" },
        { time: "12:44", stayMin: 60, gapMin: 3, name: "Atre 川越", type: "shop", stay: "1 小時", note: "", map: "Atre 川越" },
        { time: "13:47", stayMin: 120, gapMin: 50, name: "EQUiA 川越", type: "sight", stay: "2 小時", note: "", map: "EQUiA 川越" },
        { time: "16:37", stayMin: 0, gapMin: 0, name: "APA 飯店-山手大塚站塔", type: "sight", stay: "", note: "返回", map: "APA Hotel Yamanote Otsuka Eki Tower" }
      ]
    },
    {
      id: "day3", date: "02/16", weekday: "二", title: "谷中・湯島",
      area: "豐島區 → 臺東區 → 文京區", hotel: "APA 飯店-山手大塚站塔",
      metroPass: "02/16 起 Tokyo Metro 72h 券生效（¥2,000）",
      items: [
        { time: "09:00", stayMin: 0, gapMin: 20, name: "APA 飯店出發", type: "transport", stay: "", note: "", map: "APA Hotel Yamanote Otsuka Eki Tower" },
        { time: "09:20", stayMin: 60, gapMin: 18, name: "谷中銀座", type: "shop", stay: "1 小時", note: "下町老街散步", map: "谷中銀座",
          rainAlt: {"name":"谷中銀座（帶傘）","note":"部分有屋簷；雨大改室內"} },
        { time: "10:38", stayMin: 60, gapMin: 14, name: "乙女稲荷", type: "sight", stay: "1 小時", note: "千本鳥居", map: "乙女稲荷 谷中",
          rainAlt: {"name":"東京國家博物館（上野）","note":"室內美術館，湯島附近"} },
        { time: "11:52", stayMin: 60, gapMin: 30, name: "湯島天滿宮", type: "sight", stay: "1 小時", note: "學問之神・梅花（2 月中～3 月初盛期）", map: "湯島天満宮",
          rainAlt: {"name":"東京國家博物館（上野）","note":"梅花改雨天觀看；或直接進室內博物館"} },
        { time: "13:22", stayMin: 0, gapMin: 0, name: "APA 飯店-山手大塚站塔", type: "hotel", stay: "", note: "返回", map: "APA Hotel Yamanote Otsuka Eki Tower" }
      ],
      notes: ["Metro 72h 券 02/16 啟用，涵蓋日比谷／丸之內線"],
      rainItems: [
        { time: "09:00", stayMin: 0, gapMin: 20, name: "APA 飯店出發", type: "transport", stay: "", note: "", map: "APA Hotel Yamanote Otsuka Eki Tower" },
        { time: "09:20", stayMin: 60, gapMin: 18, name: "谷中銀座（帶傘）", type: "shop", stay: "1 小時", note: "部分有屋簷；雨大改室內", map: "谷中銀座" },
        { time: "10:38", stayMin: 90, gapMin: 22, name: "東京國家博物館（上野）", type: "sight", stay: "1.5 小時", note: "室內美術館，湯島附近", map: "東京國家博物館" },
        { time: "12:30", stayMin: 30, gapMin: 22, name: "湯島天滿宮（帶傘）", type: "sight", stay: "30 分鐘", note: "梅花改雨天觀看；或直接進室內博物館", map: "湯島天満宮" },
        { time: "13:22", stayMin: 0, gapMin: 0, name: "APA 飯店-山手大塚站塔", type: "hotel", stay: "", note: "返回", map: "APA Hotel Yamanote Otsuka Eki Tower" }
      ]
    },
    {
      id: "day4", date: "02/17", weekday: "三", title: "飛鳥山・王子",
      area: "豐島區 → 北區", hotel: "APA 飯店-山手大塚站塔",
      items: [
        { time: "09:00", stayMin: 0, gapMin: 15, name: "APA 飯店出發", type: "transport", stay: "", note: "", map: "APA Hotel Yamanote Otsuka Eki Tower" },
        { time: "09:15", stayMin: 60, gapMin: 10, name: "飛鳥山公園", type: "sight", stay: "1 小時", note: "紙の博物館周邊", map: "飛鳥山公園",
          rainAlt: {"name":"紙の博物館（室內）","note":"本身就是室內；雨天延長參觀"} },
        { time: "10:25", stayMin: 60, gapMin: 3, name: "國王製麵", type: "meal", stay: "1 小時", note: "早餐／午餐", map: "国王製麺 王子" },
        { time: "11:28", stayMin: 60, gapMin: 5, name: "王子神社", type: "sight", stay: "1 小時", note: "", map: "王子神社 北區",
          rainAlt: {"name":"王子神社（帶傘）","note":"露天神社；雨大縮短"} },
        { time: "12:33", stayMin: 60, gapMin: 27, name: "王子稻荷神社", type: "sight", stay: "1 小時", note: "狐神社", map: "王子稲荷神社",
          rainAlt: {"name":"王子稻荷神社（帶傘）","note":"露天参道；雨大縮短"} },
        { time: "14:00", stayMin: 0, gapMin: 0, name: "APA 飯店-山手大塚站塔", type: "hotel", stay: "", note: "返回", map: "APA Hotel Yamanote Otsuka Eki Tower" }
      ],
      notes: [],
      rainItems: [
        { time: "09:00", stayMin: 0, gapMin: 15, name: "APA 飯店出發", type: "transport", stay: "", note: "", map: "APA Hotel Yamanote Otsuka Eki Tower" },
        { time: "09:15", stayMin: 60, gapMin: 15, name: "都電荒川線", type: "sight", stay: "1 小時", note: "搭路面電車哪邊雨小就下去逛，雨很大就做電車繞一圈。(大塚站出發)", map: "都電荒川線 大塚駅" },
        { time: "10:30", stayMin: 60, gapMin: 30, name: "飛鳥山公園", type: "meal", stay: "1 小時", note: "", map: "飛鳥山公園" },
        { time: "12:00", stayMin: 60, gapMin: 40, name: "國王製麵", type: "sight", stay: "1 小時", note: "早餐／午餐", map: "国王製麺 王子" },
        { time: "13:40", stayMin: 30, gapMin: 70, name: "王子神社（帶傘）", type: "sight", stay: "30 分鐘", note: "露天神社；雨大縮短", map: "王子神社 北區" },
        { time: "15:20", stayMin: 30, gapMin: 45, name: "東池袋四丁目 - 往回搭，去池袋西友超市", type: "hotel", stay: "30 分鐘", note: "", map: "西友超市 池袋" }
      ]
    },
    {
      id: "day5", date: "02/18", weekday: "四", title: "搬運神田・神田神社・巨蛋",
      area: "豐島區 → 千代田區 → 文京區", hotel: "Hotel Mystays Kanda",
      hotelNote: "今天換飯店：APA 大塚 → Mystays 神田",
      items: [
        { time: "08:00", stayMin: 0, gapMin: 34, name: "APA 飯店 檢查結帳", type: "hotel", stay: "", note: "行李搬運至神田", map: "APA Hotel Yamanote Otsuka Eki Tower" },
        { time: "08:34", stayMin: 20, gapMin: 19, name: "Hotel Mystays Kanda", type: "hotel", stay: "20 分鐘", note: "Check-in／寄行李", map: "Hotel Mystays Kanda" },
        { time: "09:13", stayMin: 60, gapMin: 22, name: "神田神社（神田明神）", type: "sight", stay: "1 小時", note: "", map: "神田神社",
          rainAlt: {"name":"神田明神（拜殿有屋簷）","note":"参道有屋簷；雨大縮短"} },
        { time: "10:35", stayMin: 120, gapMin: 13, name: "小石川後樂園", type: "sight", stay: "2 小時", note: "大名庭園", map: "小石川後樂園",
          rainAlt: {"name":"東京巨蛋 City（室內）","note":"庭園改室內購物＋午餐"} },
        { time: "12:48", stayMin: 120, gapMin: 23, name: "東京巨蛋", type: "shop", stay: "2 小時", note: "City 購物＋午餐", map: "東京ドーム" },
        { time: "15:11", stayMin: 60, gapMin: 29, name: "東京站一番街", type: "shop", stay: "1 小時", note: "拉麵 street＋伴手禮", map: "東京駅一番街" },
        { time: "16:40", stayMin: 45, gapMin: 35, name: "日枝神社", type: "sight", stay: "45 分鐘", note: "東京站附近顺路", map: "日枝神社 永田町",
          rainAlt: {"name":"日枝神社（帶傘）","note":"露天参道；雨大縮短"} },
        { time: "18:00", stayMin: 0, gapMin: 0, name: "Hotel Mystays Kanda", type: "hotel", stay: "", note: "返回", map: "Hotel Mystays Kanda" }
      ],
      notes: [],
      rainItems: [
        { time: "08:00", stayMin: 0, gapMin: 34, name: "APA 飯店 檢查結帳", type: "hotel", stay: "", note: "行李搬運至神田", map: "APA Hotel Yamanote Otsuka Eki Tower" },
        { time: "08:34", stayMin: 20, gapMin: 19, name: "Hotel Mystays Kanda", type: "hotel", stay: "20 分鐘", note: "Check-in／寄行李", map: "Hotel Mystays Kanda" },
        { time: "09:13", stayMin: 180, gapMin: 96, name: "東京巨蛋 City（室內）", type: "sight", stay: "3 小時", note: "庭園改室內購物＋午餐", map: "東京ドーム" },
        { time: "13:49", stayMin: 90, gapMin: 29, name: "東京站一番街", type: "shop", stay: "1.5 小時", note: "拉麵 street＋伴手禮", map: "東京駅一番街" },
        { time: "15:48", stayMin: 30, gapMin: 29, name: "八重洲地下街", type: "shop", stay: "30 分鐘", note: "", map: "八重洲地下街" },
        { time: "16:47", stayMin: 45, gapMin: 128, name: "KITTE 丸之內", type: "sight", stay: "45 分鐘", note: "東京車站直結地標建築", map: "KITTE 丸之內" },
        { time: "19:40", stayMin: 0, gapMin: 0, name: "Hotel Mystays Kanda", type: "hotel", stay: "", note: "返回", map: "Hotel Mystays Kanda" }
      ]
    },
    {
      id: "day6", date: "02/19", weekday: "五", title: "烏森神社・臺場",
      area: "千代田區 → 港區 → 江東區", hotel: "Hotel Mystays Kanda",
      items: [
        { time: "08:00", stayMin: 0, gapMin: 10, name: "Hotel Mystays Kanda 出發", type: "transport", stay: "", note: "", map: "Hotel Mystays Kanda" },
        { time: "08:10", stayMin: 30, gapMin: 20, name: "烏森神社", type: "sight", stay: "30 分鐘", note: "勝運之神", map: "烏森神社" },
        { time: "09:00", stayMin: 45, gapMin: 50, name: "赤坂冰川神社", type: "sight", stay: "45 分鐘", note: "", map: "赤坂冰川神社" },
        { time: "10:35", stayMin: 30, gapMin: 3, name: "台場 海濱", type: "sight", stay: "30 分鐘", note: "", map: "台場 海濱" },
        { time: "11:08", stayMin: 120, gapMin: 3, name: "DiverCity Tokyo Plaza", type: "shop", stay: "2 小時", note: "室內商城", map: "DiverCity Tokyo Plaza" },
        { time: "13:11", stayMin: 90, gapMin: 5, name: "Aqua City／JO-TERRACE", type: "shop", stay: "1.5 小時", note: "室內商城＋午餐", map: "Aqua City／JO-TERRACE" },
        { time: "14:46", stayMin: 120, gapMin: 25, name: "DECKS Tokyo Beach", type: "shop", stay: "2 小時", note: "", map: "DECKS Tokyo Beach" },
        { time: "17:11", stayMin: 0, gapMin: 0, name: "Hotel Mystays Kanda", type: "hotel", stay: "", note: "返回", map: "Hotel Mystays Kanda" }
      ],
      notes: ["臺場本身多室內商城；雨天加逛 DiverCity／Aqua City／JO-TERRACE"],
      rainItems: [
        { time: "08:00", stayMin: 0, gapMin: 10, name: "Hotel Mystays Kanda 出發", type: "transport", stay: "", note: "", map: "Hotel Mystays Kanda" },
        { time: "08:10", stayMin: 30, gapMin: 20, name: "烏森神社（帶傘）", type: "sight", stay: "30 分鐘", note: "參拜時間短，影響小", map: "烏森神社" },
        { time: "09:00", stayMin: 45, gapMin: 75, name: "赤坂冰川神社（帶傘）", type: "sight", stay: "45 分鐘", note: "", map: "赤坂冰川神社" },
        { time: "11:00", stayMin: 120, gapMin: 3, name: "DiverCity Tokyo Plaza（室內）", type: "shop", stay: "2 小時", note: "", map: "DiverCity 台場" },
        { time: "13:03", stayMin: 90, gapMin: 5, name: "Aqua City／JO-TERRACE（室內）", type: "shop", stay: "1.5 小時", note: "", map: "Aqua City 台場" },
        { time: "14:38", stayMin: 120, gapMin: 25, name: "DECKS Tokyo Beach", type: "shop", stay: "2 小時", note: "", map: "DECKS Tokyo Beach" },
        { time: "17:03", stayMin: 0, gapMin: 0, name: "Hotel Mystays Kanda", type: "hotel", stay: "", note: "返回", map: "Hotel Mystays Kanda" }
      ]
    },
    {
      id: "day7", date: "02/20", weekday: "六", title: "明治神宮（澀谷）",
      area: "千代田區 → 新宿區 → 澀谷區", hotel: "Okubohoteruhawai", swapGroup: "ab",
      hotelNote: "今天換飯店：Mystays 神田 → Okubo Hawaii（澀谷）",
      items: [
        { time: "08:00", stayMin: 0, gapMin: 30, name: "Hotel Mystays Kanda 出發", type: "transport", stay: "", note: "", map: "Hotel Mystays Kanda" },
        { time: "08:30", stayMin: 30, gapMin: 23, name: "Okubohoteruhawai", type: "hotel", stay: "30 分鐘", note: "Check-in／寄行李（澀谷）", map: "Okubohoteruhawai 澀谷" },
        { time: "09:23", stayMin: 60, gapMin: 37, name: "明治神宮", type: "sight", stay: "1 小時", note: "", map: "明治神宮",
          rainAlt: {"name":"澀谷室内（109／Hikarie）","note":"森林神社雨天濕滑；改澀谷室內購物"} },
        { time: "11:00", stayMin: 45, gapMin: 15, name: "澀谷PARCO", type: "sight", stay: "45 分鐘", note: "", map: "澀谷 PARCO",
          rainAlt: {"name":"赤坂冰川神社（帶傘）","note":"露天参道；雨大縮短"} },
        { time: "12:00", stayMin: 0, gapMin: 0, name: "Okubohoteruhawai", type: "hotel", stay: "", note: "午餐＋返回", map: "Okubohoteruhawai 澀谷" }
      ],
      notes: ["與 Day 8 可對調（依吉卜力門票結果，1/10 確認）"],
      rainItems: [
        { time: "08:00", stayMin: 0, gapMin: 30, name: "Hotel Mystays Kanda 出發", type: "transport", stay: "", note: "", map: "Hotel Mystays Kanda" },
        { time: "08:30", stayMin: 30, gapMin: 23, name: "Okubohoteruhawai", type: "hotel", stay: "30 分鐘", note: "Check-in／寄行李（澀谷）", map: "Okubohoteruhawai 澀谷" },
        { time: "09:23", stayMin: 90, gapMin: 7, name: "澀谷 109／Hikarie", type: "shop", stay: "1.5 小時", note: "", map: "澀谷ヒカリエ" },
        { time: "11:00", stayMin: 60, gapMin: 7, name: "星巴克 澀谷TSUTAYA店", type: "sight", stay: "1 小時", note: "", map: "Starbucks 澀谷TSUTAYA店" },
        { time: "12:07", stayMin: 120, gapMin: 15, name: "澀谷 SKY(訂票)", type: "hotel", stay: "2 小時", note: "", map: "澀谷 SKY" },
        { time: "14:22", stayMin: 0, gapMin: 0, name: "Okubohoteruhawai", type: "hotel", stay: "", note: "午餐＋返回", map: "Okubohoteruhawai 澀谷" }
      ]
    },
    {
      id: "day8", date: "02/21", weekday: "日", title: "吉卜力美術館・吉祥寺",
      area: "新宿區 → 三鷹市 → 武藏野市", hotel: "Okubohoteruhawai", swapGroup: "ab",
      items: [
        { time: "08:00", stayMin: 0, gapMin: 92, name: "Okubohoteruhawai 出發", type: "transport", stay: "", note: "JR 中央線 澀谷→三鷹", map: "Okubohoteruhawai 澀谷" },
        { time: "09:32", stayMin: 60, gapMin: 11, name: "三鷹之森吉卜力美術館", type: "ticket", stay: "1 小時", note: "門票 1/10 10:00 Lawson Ticket 開賣！期望 2/21 早＞2/21 下午＞2/20 下午", map: "三鷹之森吉卜力美術館", ticket: true,
          noteDraft: "2027/2 入場券 1/10 10:00 於 Lawson Ticket（l-tike.com/ghibli）開賣；記名式門票，每人用自己的 Lawson Ticket 帳號購買（不可代購、當日驗身分）；大人 ¥1,000＋系統費 ¥110/張；每日 7 個入場時段（10–16 點整點），指定時間起 1 小時內入場；2026/11 起票務系統改版，購買前依官網公告" },
        { time: "10:43", stayMin: 60, gapMin: 11, name: "井之頭池", type: "sight", stay: "1 小時", note: "黑天鵝＋湖泊", map: "井之頭公園",
          rainAlt: {"name":"吉祥寺 Harmonica Yokocho","note":"有頂棚巷弄食堂街；湖邊散步改室內"} },
        { time: "11:54", stayMin: 60, gapMin: 8, name: "吉祥寺 Petit 村", type: "shop", stay: "1 小時", note: "", map: "吉祥寺 Petit 村" },
        { time: "13:02", stayMin: 60, gapMin: 3, name: "吉祥寺 SUN ROAD 商店街", type: "shop", stay: "1 小時", note: "午餐＋商店街", map: "吉祥寺 SUN ROAD" },
        { time: "14:05", stayMin: 60, gapMin: 26, name: "Coppice 吉祥寺", type: "shop", stay: "1 小時", note: "", map: "コピス吉祥寺" },
        { time: "15:31", stayMin: 0, gapMin: 0, name: "Okubohoteruhawai", type: "hotel", stay: "", note: "返回", map: "Okubohoteruhawai 澀谷" }
      ],
      notes: ["與 Day 7 可對調（吉卜力門票 1/10 確認）", "吉卜力門票 ¥1,000：2027/2 入場分 1/10 10:00 Lawson Ticket 開賣（記名式、各自購買）"],
      rainItems: [
        { time: "08:00", stayMin: 0, gapMin: 92, name: "Okubohoteruhawai 出發", type: "transport", stay: "", note: "JR 中央線 澀谷→三鷹", map: "Okubohoteruhawai 澀谷" },
        { time: "09:32", stayMin: 90, gapMin: -2, name: "三鷹之森吉卜力美術館", type: "ticket", stay: "1.5 小時", note: "全室內展場；雨天影響最小（門票 1/10 10:00 開賣）", map: "三鷹之森吉卜力美術館", ticket: true },
        { time: "11:00", stayMin: 60, gapMin: 0, name: "吉祥寺 Harmonica Yokocho", type: "shop", stay: "1 小時", note: "有頂棚巷弄食堂街；湖邊散步改室內", map: "Harmonica Yokocho 吉祥寺" },
        { time: "12:00", stayMin: 60, gapMin: 2, name: "吉祥寺 Petit 村", type: "shop", stay: "1 小時", note: "", map: "吉祥寺 Petit 村" },
        { time: "13:02", stayMin: 60, gapMin: 3, name: "吉祥寺 SUN ROAD 商店街", type: "shop", stay: "1 小時", note: "午餐＋商店街", map: "吉祥寺 SUN ROAD" },
        { time: "14:05", stayMin: 60, gapMin: 26, name: "Kirarina 京王吉祥", type: "shop", stay: "1 小時", note: "", map: "Kirarina 京王吉祥" },
        { time: "15:31", stayMin: 0, gapMin: 0, name: "Okubohoteruhawai", type: "hotel", stay: "", note: "返回", map: "Okubohoteruhawai 澀谷" }
      ]
    },
    {
      id: "day9", date: "02/22", weekday: "一", title: "河口湖・富士五湖",
      area: "澀谷 → 河口湖町 → 富士吉田市", hotel: "東橫 INN 富士河口湖大橋", bikeSection: true,
      hotelNote: "今天換飯店：Okubo Hawaii（澀谷）→ 東橫 INN 河口湖大橋",
      items: [
        { time: "06:00", stayMin: 0, gapMin: 6, name: "Okubohoteruhawai 出發", type: "transport", stay: "", note: "今天最早出發", map: "Okubohoteruhawai 澀谷" },
        { time: "06:06", stayMin: 0, gapMin: 98, name: "新宿站", type: "transport", stay: "", note: "預設：高速巴士（バスタ新宿 4F 發）；富士急行特急僅於巴士停駛時備援", map: "新宿駅",
          noteDraft: "新宿→河口湖 交通預設＝高速巴士：京王／富士急 共同運行，バスタ新宿 4F 發、約 1h45m、¥2,200（線上訂 ¥2,000）、全車指定座位、車內 Wi-Fi＋廁所、一日 65 班以上（6:45–20:15 発）、免換車最輕鬆拖行李；於 Fujiyama Connect／ハイウェイバスドットコム 預訂（可訂乘坐日前一個月同日）。備援＝富士急行特急 富士號 約 1h40m、¥1,620＋運賃，僅於高速巴士停駛時改搭；另 JR 富士回遊 特急 約 1h53m、¥4,200（全車指定）" },
        { time: "07:44", stayMin: 10, gapMin: 12, name: "河口湖站", type: "transport", stay: "10 分鐘", note: "高速巴士 approx 1h45m", map: "河口湖駅" },
        { time: "08:06", stayMin: 60, gapMin: 30, name: "新倉山淺間公園", type: "sight", stay: "1 小時", note: "五重塔＋富士山 經典視角（能見度差時優先此項）", map: "新倉山淺間公園",
          noteDraft: "富士山看得見時優先此項；至五重塔展望區約 598 級石階；清晨人少光線好，最易拍「五重塔＋富士山」經典構圖",
          rainAlt: {"name":"河口湖 Muse Museum（室內）","note":"雨天／濃霧看不到富士；改站附近美術館"} },
        { time: "09:36", stayMin: 10, gapMin: 12, name: "河口湖站", type: "transport", stay: "10 分鐘", note: "", map: "河口湖駅" },
        { time: "09:58", stayMin: 60, gapMin: 2, name: "河口湖遊覽船 天晴", type: "ticket", stay: "1 小時", note: "湖上游船看富士", map: "河口湖遊覧船",
          rainAlt: {"name":"河口湖遊覽船（小雨仍開）","note":"強風停開；小雨可搭"} },
        { time: "11:00", stayMin: 60, gapMin: 4, name: "河口湖 富士山纜車", type: "ticket", stay: "1 小時", note: "天上山展望台", map: "河口湖纜車",
          rainAlt: {"name":"河口湖纜車（大風停開）","note":"強風／雷雨停開；小雨可搭"} },
        { time: "12:04", stayMin: 60, gapMin: 24, name: "河口湖天上山公園", type: "sight", stay: "1 小時", note: "天上山公園（河口湖天上山公園纜車山頂）", map: "河口湖天上山公園",
          rainAlt: {"name":"河口湖 Muse Museum（室內）","note":"展望公園雨天無視角；改美術館"} },
        { time: "13:28", stayMin: 60, gapMin: 7, name: "ほうとう 不動 河口湖站前店", type: "meal", stay: "1 小時", note: "餺飥 午餐（地方名物）", map: "ほうとう不動 河口湖駅前店",
          noteDraft: "大家幾乎都點招牌「不動ほうとう」¥1,320（鐵鍋扁平麵＋白味噌湯，南瓜／高麗菜／里芋）； Popular 加點：黑糖炊りいなり寿司 ¥550（建議搭ほうとう一起吃）；只收現金、不可預約；用餐時段有排隊但輪轉快（約 5–20 分）；11:00–19:00 麵賣完即收；店內有售自家製七味／生麵當伴手禮" },
        { time: "14:35", stayMin: 20, gapMin: 11, name: "東橫 INN 富士河口湖大橋", type: "hotel", stay: "20 分鐘", note: "Check-in", map: "東橫INN 富士河口湖大橋" },
        { time: "15:06", stayMin: 20, gapMin: 4, name: "租腳踏車（Puu-san 河口湖駅前）", type: "bike", stay: "20 分鐘", note: "暫時先找的租車店；其他租車店比較見本頁「河口湖腳踏車資訊」", map: "レンタサイクルぷーさん 河口湖" },
        { time: "15:30", stayMin: 180, gapMin: 23, name: "腳踏車環湖行程（湖北岸・大石公園）", bikeAnchor: true, type: "bike", stay: "3 小時", note: "租車後環湖騎乘；途經大石公園（湖北岸富士山絕景）；路線與地圖見下方「河口湖腳踏車資訊」收合區", map: "大石公園 河口湖" },
        { time: "18:53", stayMin: 0, gapMin: 0, name: "東橫 INN 富士河口湖大橋", type: "hotel", stay: "", note: "返回", map: "東橫INN 富士河口湖大橋" }
      ],
      notes: [
        "新倉山淺間公園優先（能見度差時先排它）",
        "遊覽船／纜車／天上山公園 依當天富士山能見度調整順序",
        "下午租腳踏車環湖（湖北岸・大石公園）；太冷／下雨改搭紅線周遊巴士（見「河口湖腳踏車資訊」收合區）"
      ],
      rainItems: [
        { time: "06:00", stayMin: 0, gapMin: 6, name: "Okubohoteruhawai 出發", type: "transport", stay: "", note: "今天最早出發", map: "Okubohoteruhawai 澀谷" },
        { time: "06:06", stayMin: 0, gapMin: 98, name: "新宿站", type: "transport", stay: "", note: "預設：高速巴士（バスタ新宿 4F 發）", map: "新宿駅" },
        { time: "07:44", stayMin: 10, gapMin: 12, name: "河口湖站", type: "transport", stay: "10 分鐘", note: "高速巴士 approx 1h45m", map: "河口湖駅" },
        { time: "08:06", stayMin: 60, gapMin: 84, name: "河口湖遊覽船（小雨仍開）", type: "sight", stay: "1 小時", note: "強風停開；小雨可搭", map: "河口湖遊覧船" },
        { time: "10:30", stayMin: 90, gapMin: 30, name: "河口湖 Muse Museum（室內）", type: "ticket", stay: "1.5 小時", note: "濃霧／雨天看不到富士；改站附近美術館；冬季 10:30 開館", map: "河口湖 ミュージアム" },
        { time: "12:30", stayMin: 60, gapMin: 0, name: "河口湖天上山公園（室內替代）", type: "sight", stay: "1 小時", note: "纜車強風／雷雨停開；改 Muse Museum 或商店街", map: "河口湖天上山公園" },
        { time: "13:30", stayMin: 60, gapMin: -30, name: "ほうとう 不動 河口湖站前店", type: "meal", stay: "1 小時", note: "餺飥 午餐（室內）", map: "ほうとう不動 河口湖駅前店" },
        { time: "14:00", stayMin: 0, gapMin: 30, name: "河口湖站 搭紅線周遊巴士", bikeAnchor: true, type: "bus", stay: "", note: "¥570・約 27 分・15 分一班；刷 Suica 可搭。替代腳踏車環湖", map: "河口湖駅" },
        { time: "14:30", stayMin: 90, gapMin: 10, name: "歐風館（內避寒）", type: "meal", stay: "1.5 小時", note: "咖啡／避寒；13:30–15:00", map: "河口湖 歐風館" },
        { time: "16:10", stayMin: 60, gapMin: 20, name: "大石公園（自然生活館）", type: "sight", stay: "1 小時", note: "15:10–16:15 眺望富士山・日落前探購", map: "大石公園 河口湖" },
        { time: "17:30", stayMin: 0, gapMin: 0, name: "東橫 INN 富士河口湖大橋", type: "hotel", stay: "", note: "回飯店休息入住", map: "東橫INN 富士河口湖大橋" }
      ]
    },
    {
      id: "day10", date: "02/23", weekday: "二", title: "富士急樂園",
      area: "河口湖町 → 富士吉田市", hotel: "東橫 INN 富士河口湖大橋", bikeSection: true,
      items: [
        { time: "08:00", stayMin: 0, gapMin: 75, name: "腳踏車環湖行程（Day2 繞湖精華）", bikeAnchor: true, type: "bike", stay: "", note: "東橫 INN 出發繞湖騎乘、河口湖驛還車；路線與地圖見下方「河口湖腳踏車資訊」收合區", map: "東橫INN 富士河口湖大橋" },
        { time: "09:15", stayMin: 0, gapMin: 25, name: "歸還腳踏車", type: "bike", stay: "", note: "還車至租車店", map: "レンタサイクルぷーさん 河口湖" },
        { time: "09:40", stayMin: 0, gapMin: 50, name: "河口湖站 → 北口本宮", type: "bus", stay: "", note: "一般公路巴士 approx ¥570（環湖一日券不含）", map: "河口湖駅" },
        { time: "10:30", stayMin: 60, gapMin: 15, name: "北口本宮富士淺間神社", type: "sight", stay: "1 小時", note: "富士山登山口 總神社", map: "北口本宮冨士浅間神社",
          rainAlt: {"name":"北口本宮富士淺間神社（帶傘）","note":"參道有部分屋簷；雨大縮短"} },
        { time: "11:45", stayMin: 45, gapMin: 0, name: "淺間茶屋", type: "meal", stay: "45 分鐘", note: "簡餐／小吃", map: "淺間茶屋 富士吉田" },
        { time: "12:30", stayMin: 300, gapMin: 10, name: "富士急樂園", type: "ticket", stay: "5 小時", note: "富士急 2 日券 ¥2,500（含特急）", map: "富士急ハイランド", ticket: true,
          noteDraft: "2 日券 ¥2,500 含富士急行線特急搭乘（新宿↔河口湖）；人氣：Dodonpa、Takabisha、Eejanaika；2 月屬淡季排隊較短，但部分設施可能歲修，出發前查官網運轉情報",
          rainAlt: {"name":"富士急室內設施＋屋簷區","note":"小雨正常營運；強風／雷停雲霄飛車"} },
        { time: "17:40", stayMin: 20, gapMin: 35, name: "金鳥居", type: "sight", stay: "20 分鐘", note: "富士山駅步行約5分；鳥居框富士山拍照點（吉田口一之鳥居）", map: "金鳥居 富士吉田市",
          rainAlt: {"name":"大池公園（帶傘）","note":"公園散步；煙火為必看項目"} },
        { time: "18:35", stayMin: 60, gapMin: 25, name: "大池公園", type: "sight", stay: "1 小時", note: "", map: "大池公園 富士宮" },
        { time: "20:00", stayMin: 20, gapMin: 20, name: "大池公園 煙火", type: "hotel", stay: "20 分鐘", note: "20:00–20:20 施放；不管有無下雨都要看（除非煙火取消，前一晚再確認）", map: "大池公園 富士宮" },
        { time: "20:40", stayMin: 0, gapMin: 0, name: "東橫 INN 富士河口湖大橋", type: "hotel", stay: "", note: "返回", map: "東橫INN 富士河口湖大橋" }
      ],
      notes: [
        "北口本宮不在環湖巴士 Red/Green/Blue 三線，需另買單程票 approx ¥570",
        "早上腳踏車環湖（Day2 繞湖精華、河口湖驛還車）；太冷／下雨改紅線周遊巴士（見「河口湖腳踏車資訊」收合區）",
        "大池公園晚間 20:00–20:20 施放煙火——不管有無下雨都要看（除非煙火取消，前一晚再確認）"
      ],
      rainItems: [
        { time: "08:00", stayMin: 0, gapMin: 15, name: "歸還腳踏車", bikeAnchor: true, type: "transport", stay: "", note: "還車至租車店，後從河口湖站出發（計程車） — 計程車約 10–15 分（飯店 → 神社）；全線可刷 Suica／交通卡", map: "歸還腳踏車" },
        { time: "08:15", stayMin: 60, gapMin: 15, name: "北口本宮富士淺間神社", type: "sight", stay: "1 小時", note: "① 清晨參拜／巨木參天", map: "北口本宮冨士浅間神社" },
        { time: "09:30", stayMin: 0, gapMin: 30, name: "神社 → 富士急樂園", type: "bus", stay: "", note: "② 巴士／計程車約 10 分", map: "富士急ハイランド" },
        { time: "10:00", stayMin: 300, gapMin: 0, name: "富士急樂園", type: "ticket", stay: "5 小時", note: "主題樂園／雲霄飛車遊玩；小雨正常營運，強風／雷停雲霄飛車", map: "富士急ハイランド", ticket: true },
        { time: "15:00", stayMin: 20, gapMin: 35, name: "金鳥居", type: "bus", stay: "20 分鐘", note: "富士山駅步行約5分；鳥居框富士山拍照點（吉田口一之鳥居）", map: "金鳥居 富士吉田市" },
        { time: "15:55", stayMin: 60, gapMin: 185, name: "大池公園", type: "shop", stay: "1 小時", note: "公園散步；煙火為必看項目", map: "大池公園 富士宮" },
        { time: "20:00", stayMin: 20, gapMin: 20, name: "大池公園 煙火", type: "bus", stay: "20 分鐘", note: "20:00–20:20 施放；不管有無下雨都要看（除非煙火取消，前一晚再確認）", map: "大池公園 富士宮" },
        { time: "20:40", stayMin: 0, gapMin: 0, name: "東橫 INN 富士河口湖大橋", type: "sight", stay: "", note: "返回", map: "東橫INN 富士河口湖大橋" }
      ]
    },
    {
      id: "day11", date: "02/24", weekday: "三", title: "上野半日・下町",
      area: "河口湖 → 東京 上野", hotel: "APA 飯店 上野御徒町 駅前",
      hotelNote: "今天換飯店：東橫 INN 河口湖大橋 → APA 上野御徒町 駅前（預設，可改）",
      items: [
        { time: "07:30", stayMin: 0, gapMin: 30, name: "東橫 INN 檢查結帳", type: "hotel", stay: "", note: "", map: "東橫INN 富士河口湖大橋" },
        { time: "08:00", stayMin: 0, gapMin: 135, name: "河口湖站 → 東京", type: "transport", stay: "", note: "預設：高速巴士（河口湖駅發）；富士急行特急僅於巴士停駛時備援", map: "河口湖駅",
          noteDraft: "河口湖→東京 回程預設＝高速巴士（富士急／京王）河口湖駅 8:30–20:15 發、約 1h45m、¥2,200（線上訂 ¥2,000），終點「バスタ新宿」南口直結，到上野再轉 JR／地鐵約 10 分鐘。備援＝富士急行線特急 富士號 河口湖→新宿（約 ¥1,620＋運賃），僅於高速巴士停駛時改搭；另 JR 富士回遊 特急 上り（河口湖 14:08 等）；全車指定座位，回程也要先預訂" },
        { time: "10:15", stayMin: 60, gapMin: 0, name: "上野東照宮", type: "sight", stay: "1 小時", note: "神社本殿免費（冬季牡丹園 02/23 結束，看不了）", map: "上野東照宮",
          rainAlt: {"name":"上野動物園","note":"室內展示館多，入園 ¥600"} },
        { time: "11:15", stayMin: 30, gapMin: 15, name: "上野公園 散步", type: "sight", stay: "30 分鐘", note: "不忍池周邊", map: "上野公園",
          rainAlt: {"name":"上野公園（雨具）","note":"或提前進室內"} },
        { time: "12:00", stayMin: 90, gapMin: 15, name: "木曾路 上野店", type: "meal", stay: "1.5 小時", note: "しゃぶしゃぶ 午市 11:00-15:00（週三）可預約", map: "木曽路 上野店",
          rainAlt: {"name":"木曾路 上野店","note":"室內餐廳，不受下雨影響"} },
        { time: "13:45", stayMin: 90, gapMin: 15, name: "阿美橫丁", type: "shop", stay: "1.5 小時", note: "東京最大朝市・伴手禮", map: "阿美橫丁",
          rainAlt: {"name":"淺草演芸場","note":"落語魔術表演 approx ¥3,500"} },
        { time: "15:30", stayMin: 60, gapMin: 0, name: "根津神社", type: "sight", stay: "1 小時", note: "紅色鳥居隧道（免費；2 月無冬季點燈）", map: "根津神社",
          rainAlt: {"name":"東京晴空塔","note":"天望甲板 approx ¥2,100"} },
        { time: "16:30", stayMin: 60, gapMin: 30, name: "上野 百貨緩衝", type: "shop", stay: "1 小時", note: "上野東京ライン／松本清", map: "上野東京ライン",
          rainAlt: {"name":"上野東京ライン／松屋","note":"室內百貨"} },
        { time: "18:00", stayMin: 0, gapMin: 0, name: "APA 飯店 上野御徒町 駅前", type: "hotel", stay: "", note: "Check-in（預設，可改）", map: "APA飯店 上野御徒町駅前" }
      ],
      notes: [
        "次日 13:00 IT281，建議 11:00 前到成田 T2",
        "飯店預設：APA 上野御徒町 駅前（Skyliner 上野 41 分到成田 T2）；要改其他飯店告訴我"
      ],
      rainItems: [
        { time: "07:30", stayMin: 0, gapMin: 30, name: "東橫 INN 檢查結帳", type: "hotel", stay: "", note: "", map: "東橫INN 富士河口湖大橋" },
        { time: "08:00", stayMin: 0, gapMin: 240, name: "河口湖站 → 東京", type: "transport", stay: "", note: "預設：高速巴士（河口湖駅發）；富士急行特急僅於巴士停駛時備援", map: "河口湖駅" },
        { time: "12:00", stayMin: 90, gapMin: 15, name: "木曾路 上野店", type: "sight", stay: "1.5 小時", note: "しゃぶしゃぶ 午市 11:00-15:00（週三）可預約；室內餐廳", map: "木曽路 上野店" },
        { time: "13:45", stayMin: 90, gapMin: 15, name: "阿美橫丁", type: "meal", stay: "1.5 小時", note: "部分有屋簷；雨大改淺草演芸場（落語魔術 approx ¥3,500）", map: "阿美橫丁" },
        { time: "15:30", stayMin: 90, gapMin: 0, name: "松坂屋 上野店", type: "shop", stay: "1.5 小時", note: "", map: "松坂屋 上野店" },
        { time: "17:00", stayMin: 60, gapMin: 0, name: "PARCO_ya 上野", type: "sight", stay: "1 小時", note: "與松坂屋天橋相連；B1-5F 10:00-20:00", map: "PARCO_ya 上野" },
        { time: "18:00", stayMin: 0, gapMin: 0, name: "APA 飯店 上野御徒町 駅前", type: "shop", stay: "", note: "Check-in（預設，可改）", map: "APA飯店 上野御徒町駅前" }
      ]
    },
    {
      id: "day12", date: "02/25", weekday: "四", title: "返程",
      area: "上野 → 成田 → 小港", hotel: null,
      flight: "IT281 成田 T2 13:00 → 小港 16:40（建議 11:00 前到成田 T2）",
      items: [
        { time: "10:00", stayMin: 0, gapMin: 30, name: "飯店 檢查結帳", type: "hotel", stay: "", note: "", map: "上野" },
        { time: "10:30", stayMin: 41, gapMin: 4, name: "京成 Skyliner 上野 → 成田 T2", type: "transport", stay: "41 分鐘", note: "¥2,570", map: "京成上野駅",
          noteDraft: "¥2,570／人；Notion 狀態：尚未訂票——建議提前線上購票（京成官網／KKday／Klook）；41 分到成田 T2" },
        { time: "11:15", stayMin: 0, gapMin: 105, name: "成田機場 T2", type: "flight", stay: "", note: "虎航 IT281 報到", map: "成田空港 第二ターミナル" },
        { time: "13:00", stayMin: 0, gapMin: 220, name: "IT281 起飛", type: "flight", stay: "", note: "", map: "" },
        { time: "16:40", stayMin: 0, gapMin: 0, name: "高雄國際航空站", type: "flight", stay: "", note: "賦歸", map: "高雄國際航空站" }
      ],
      notes: [],
      rainItems: [
        { time: "10:00", stayMin: 0, gapMin: 30, name: "飯店 檢查結帳", type: "hotel", stay: "", note: "", map: "上野" },
        { time: "10:30", stayMin: 41, gapMin: 4, name: "京成 Skyliner 上野 → 成田 T2", type: "transport", stay: "41 分鐘", note: "¥2,570；全線室內，雨天影響小", map: "京成上野駅" },
        { time: "11:15", stayMin: 0, gapMin: 105, name: "成田機場 T2", type: "flight", stay: "", note: "虎航 IT281 報到", map: "成田空港 第二ターミナル" },
        { time: "13:00", stayMin: 0, gapMin: 220, name: "IT281 起飛", type: "flight", stay: "", note: "", map: "" },
        { time: "16:40", stayMin: 0, gapMin: 0, name: "高雄國際航空站", type: "flight", stay: "", note: "賦歸", map: "高雄國際航空站" }
      ]
    }
  ],

  // 交通票券分析（私底下評估，不渲染於頁面；詳見規劃書 §5.1）
  passes: [
    { name: "Tokyo Metro 72h 券", price: "¥2,000", cover: "02/16–20 市區地鐵", raw: "約 ¥2,400", after: "¥2,000", save: "省 ¥400", verdict: "buy", note: "每天 4 次以上就回本" },
    { name: "富士急 2 日券", price: "¥2,500", cover: "02/23 富士急（含特急）", raw: "特急票 ¥3,000", after: "¥2,500", save: "省 ¥500", verdict: "buy", note: "比單買特急票便宜" },
    { name: "河口湖環湖一日券", price: "¥1,500", cover: "02/22 環湖巴士", raw: "單程加總 ¥1,140", after: "¥1,500", save: "貴 ¥360", verdict: "skip", note: "只 1 段往返不划算" },
    { name: "JR 東京廣域周遊券", price: "¥16,000", cover: "3 日 JR", raw: "本行程無長程 JR", after: "¥16,000", save: "貴", verdict: "skip", note: "不划算" }
  ],

  // 腳踏車租車店（渲染於 Day 9 內摺疊區，非獨立區塊）
  bikeShops: [
    { name: "fujisanbike 河口湖", loc: "船津「四季の宿 富士山」前", price: "1泊2日 普通車 ¥2,700", hours: "9:00-18:00", note: "最便宜，店離站 approx 7 分巴士", rec: true },
    { name: "富士観光トラベル", loc: "河口湖駅前 2 分", price: "48h ¥4,000", hours: "9:00-17:00", note: "最方便，但 17:00 收" },
    { name: "そらのした 河口湖店", loc: "河口湖湖畔 3 分", price: "1泊2日 ¥3,000", hours: "9:00-18:00", note: "中間價，近湖" },
    { name: "レンタサイクルぷーさん", loc: "河口湖駅前", price: "1泊2日 約 ¥3,000", hours: "9:00-18:00", note: "車種多" }
  ],
  // 騎車路線（以 Gemini 路線圖為準：北岸、11–15km、Day1 租車 Day2 還車；img=對應路線圖）
  bikeRoutes: [
    { day: "day9", label: "Day1（02/22）租車 → 騎乘", text: "河口湖驛（レンタサイクルぷーさん）租車 → 湖北岸（經河口湖大橋北岸）→ 大石公園（湖北岸・富士山絕景）→ 東橫 INN 富士河口湖大橋", dist: "11–14 km・約 3–4.5 h", img: "img/bike/bike-day1.jpg" },
    { day: "day10", label: "Day2（02/23）騎乘 → 還車", text: "東橫 INN 出發 → 繞湖精華段（湖北岸＋東岸）→ 河口湖驛還車", dist: "12–15 km・約 3.5–5 h", img: "img/bike/bike-day2.jpg" }
  ],
  bikeColdAlt: "太冷／下雨替代：紅線周遊巴士（河口湖站 ↔ 大石公園）。單程 ¥570、約 27 分、15 分一班；刷 Suica 可搭。下午路線（依巴士地圖）：河口湖站 13:00 乘車 → 13:30–15:00 歐風館內避寒 → 15:10–16:15 大石公園（自然生活館）眺望富士山・日落前探購 → 16:30 東橫 INN 富士河口湖大橋 回飯店休息入住。末班車：大石公園 18:12 → 河口湖站 18:39。",
  // 雨備巴士路線圖（Day9 紅線周遊巴士／Day10 神社→富士急→本町；嵌入 bike 收合區「太冷／下雨替代方案」）
  bikeRainMaps: [
    { day: "day9", label: "Day9 雨備・紅線周遊巴士路線（河口湖站→歐風館→大石公園→東橫INN）", img: "img/rain/rain-day1.jpg" },
    { day: "day10", label: "Day10 雨備・北口本宮神社→富士急→本町商店街→大池公園煙火", img: "img/rain/rain-day2.jpg" }
  ],

  // 折價券（來源：rabbitfunaround「2027日本優惠券懶人包」；img=本機券圖，claim=領取頁，source=原文）
  couponCategories: [
    {
      name: "日用品／藥妝",
      coupons: [
        { name: "唐吉訶德（Don Quijote）", img: "img/coupons/coupon-donki.jpeg", discount: "滿 11,000(含稅) 5%／滿 33,000 7%；退稅再省 8~10%", expiry: "依券面",
          claim: "https://japanportal.donki-global.com/coupon/?ptcd=0076002003", source: "https://rabbitfunaround.com/blog/post/donki-coupon" },
        { name: "松本清（Matsumoto Kiyoshi）", img: "img/coupons/coupon-matsumoto-kiyoshi.jpeg", discount: "滿 10,000 3%／滿 30,000 5%／滿 50,000 7%", expiry: "2027/3/31",
          source: "https://rabbitfunaround.com/blog/post/matsumoto-kiyoshi-coupon" },
        { name: "SUGI 藥局", img: "img/coupons/coupon-sugi.jpeg", discount: "滿 10,000(未稅) 4%／滿 30,000 6%／滿 50,000 8%", expiry: "2027/2/28",
          source: "https://rabbitfunaround.com/blog/post/sugi-coupon" },
        { name: "Sundrug 尚都樂客", img: "img/coupons/coupon-sundrug.jpeg", discount: "滿 10,000 3%／滿 30,000 5%／滿 50,000 7%（限免稅櫃檯）", expiry: "依券面",
          source: "https://rabbitfunaround.com/blog/post/sundrug-coupon" },
        { name: "鶴羽藥妝（Tsuruha）", img: "img/coupons/coupon-tsuruha.jpeg", discount: "滿 1 萬 3%／滿 3 萬 5%／滿 5 萬 7%（含稅）", expiry: "2027/12/31",
          source: "https://rabbitfunaround.com/blog/post/tsuruha-coupon" },
        { name: "札幌藥妝", img: "img/coupons/coupon-satsudora.jpeg", discount: "滿 5,000(未稅) 5%／滿 38,888 7%；退稅手續費 0", expiry: "依券面",
          source: "https://rabbitfunaround.com/blog/post/satudora-coupon" },
        { name: "Cocokara Fine", img: "img/coupons/coupon-cocokara-fine.jpeg", discount: "滿 10,000(未稅) 3%／滿 30,000 5%／滿 50,000 7%", expiry: "2027/3/31",
          source: "https://rabbitfunaround.com/blog/post/cocokarafine-coupon" },
        { name: "COSMOS 科摩思", img: "img/coupons/coupon-cosmos.jpeg", discount: "滿 10,000(未稅) 5%／滿 30,000 7%／滿 50,000 9%", expiry: "2027/12/31",
          source: "https://rabbitfunaround.com/blog/post/cosmos-coupon" },
        { name: "大賀藥局", img: "img/coupons/coupon-ohga.jpeg", discount: "每滿 1 萬(未稅) 減 ¥500", expiry: "2028/12/31",
          source: "https://rabbitfunaround.com/blog/post/ohga-pharmacy" },
        { name: "Drug Eleven 藥妝", img: "img/coupons/coupon-drug-eleven.jpeg", discount: "滿 10,000(含稅) 3%／滿 30,000 5%／滿 50,000 7%", expiry: "2027/2/28",
          source: "https://rabbitfunaround.com/blog/post/drug-eleven-coupon" },
        { name: "福太郎藥妝店", img: "img/coupons/coupon-fukutaro.jpeg", discount: "滿 10,000(含稅) 3%／滿 30,000 5%／滿 50,000 8%；退稅手續費 0（限東京／千葉門市）", expiry: "2027/4/30",
          source: "https://rabbitfunaround.com/blog/post/fukutaro-coupon" },
        { name: "LADY 藥妝店", img: "img/coupons/coupon-lady-drug.jpeg", discount: "滿 10,000(含稅) 3%／滿 30,000 5%／滿 50,000 7%（限四國／關西地區門市）", expiry: "2027/2/28",
          source: "https://rabbitfunaround.com/blog/post/lady-drug-coupon" },
        { name: "杏林堂藥局", img: "img/coupons/coupon-kyorindou.jpeg", discount: "滿 10,000(含稅) 4%／滿 30,000 6%／滿 50,000 8%", expiry: "2027/2/28",
          source: "https://rabbitfunaround.com/blog/post/kyorindo-coupon" },
        { name: "KoKuMiN 國民藥妝店", img: "img/coupons/coupon-kokumin.jpeg", discount: "滿 10,000(未稅) 5%／滿 30,000 8%", expiry: "2027/12/31",
          source: "https://rabbitfunaround.com/blog/post/kokumin-coupon" },
        { name: "Welcia 藥妝", img: "img/coupons/coupon-welcia.jpg", discount: "退稅＋最高 8% OFF 額外折扣（結帳出示）", expiry: "2027/4/30",
          claim: "https://app.likejapan.com/zh-tw/coupon/welcia-drugstore-discount", source: "https://app.likejapan.com/zh-tw/coupon/welcia-drugstore-discount" }
      ]
    },
    {
      name: "3C 家電／運動／綜合",
      coupons: [
        { name: "BicCamera 家電／藥妝", img: "img/coupons/coupon-biccamera.jpeg", discount: "家電／3C 7%、日用品／藥品／化妝品 5%、清酒 3%（限免稅櫃檯、券後滿 ¥5,000；退稅手續費 0）", expiry: "2027/4/30",
          source: "https://rabbitfunaround.com/blog/post/biccamera-coupon" },
        { name: "Yamada 山田家電", img: "img/coupons/coupon-yamada.jpeg", discount: "7%；券後滿 ¥5,000(未稅) 才可退稅", expiry: "2027/3/31",
          source: "https://rabbitfunaround.com/blog/post/yamada-coupon" },
        { name: "Edion 愛電王", img: "img/coupons/coupon-edion.jpeg", discount: "家電／相機 7%、食品／藥品／化妝品 5%（滿 ¥5,000 未稅）", expiry: "2027/12/31",
          source: "https://rabbitfunaround.com/blog/post/edion-coupon" },
        { name: "Laox 綜合免稅店", img: "img/coupons/coupon-laox.jpg", discount: "滿 ¥5,000 享 8%；不可併用其他優惠", expiry: "2026/12/31",
          source: "https://rabbitfunaround.com/blog/post/laox-coupon" },
        { name: "Victoria 運動用品店", img: "img/coupons/coupon-victoria.jpeg", discount: "5%", expiry: "2027/3/31",
          source: "https://rabbitfunaround.com/blog/post/victoria-coupon" },
        { name: "JUNGLE 密林玩具店", img: "img/coupons/coupon-jungle.jpeg", discount: "滿 ¥5,500(未稅) 5%", expiry: "依券面",
          source: "https://rabbitfunaround.com/blog/post/jungle-coupon" },
        { name: "BRIEFING 機能包", img: "img/coupons/coupon-briefing.jpeg", discount: "10%", expiry: "2027/2/28",
          source: "https://rabbitfunaround.com/blog/post/briefing-coupon" },
        { name: "Paris Miki 巴黎三城眼鏡", img: "img/coupons/coupon-paris-miki.jpeg", discount: "免稅 10%＋折扣 5%（券碼 6600-6804）", expiry: "2027/12/31",
          source: "https://rabbitfunaround.com/blog/post/paris-miki" },
        { name: "洋服の青山（青山洋服）", img: "img/coupons/coupon-aoyama.jpeg", discount: "10%", expiry: "2027/6/30",
          source: "https://rabbitfunaround.com/blog/post/y-aoyama" },
        { name: "snow peak 露營品牌", img: "img/coupons/coupon-snow-peak.jpg", discount: "滿 10,000(未稅) 贈品／滿 30,000 5%／滿 50,000 7%", expiry: "2027/3/31",
          source: "https://rabbitfunaround.com/blog/post/snow-peak" },
        { name: "北村相機店", img: "img/coupons/coupon-kitamura.jpg", discount: "5% OFF", expiry: "2027/12/31",
          claim: "https://app.likejapan.com/zh-tw/coupon/kitamura-camera-discount", source: "https://app.likejapan.com/zh-tw/coupon/kitamura-camera-discount" },
        { name: "ORIHICA 西服", img: "img/coupons/coupon-orihica.jpg", discount: "10% OFF", expiry: "2027/3/30",
          claim: "https://app.likejapan.com/zh-tw/coupon/orihica", source: "https://app.likejapan.com/zh-tw/coupon/orihica" },
        { name: "Y's Road 單車專門店", img: "img/coupons/coupon-ysroad.jpg", discount: "5% OFF＋退稅", expiry: "2027/7/31",
          claim: "https://app.likejapan.com/zh-tw/coupon/ys-road-bicycle", source: "https://app.likejapan.com/zh-tw/coupon/ys-road-bicycle" },
        { name: "Alpen GROUP 運動用品", img: "img/coupons/coupon-alpen.jpeg", discount: "退稅＋5% OFF（滿 ¥5,500 含稅）；期間限定券面 7% OFF 至 2027/1/11", expiry: "2027/12/31",
          claim: "https://app.likejapan.com/zh-tw/coupon/alpen-coupon", source: "https://app.likejapan.com/zh-tw/coupon/alpen-coupon" },
        { name: "東京站一番街", img: "img/coupons/coupon-ichibangai.jpg", discount: "滿 ¥5,500 折 ¥500", expiry: "2027/3/31",
          claim: "https://app.likejapan.com/zh-tw/coupon/tokyo-station-ichibangai-coupon", source: "https://app.likejapan.com/zh-tw/coupon/tokyo-station-ichibangai-coupon" },
        { name: "上野多慶屋", img: "img/coupons/coupon-ueno-takeya.jpg", discount: "MAX 7% OFF", expiry: "2027/4/30",
          claim: "https://app.likejapan.com/zh-tw/coupon/ueno-takeya", source: "https://app.likejapan.com/zh-tw/coupon/ueno-takeya" },
        { name: "NINJA Wifi／eSIM 租賃", img: "img/coupons/coupon-ninja-wifi.jpg", discount: "MAX 20% OFF（優惠碼 likeni1212）", expiry: "依券面",
          claim: "https://app.likejapan.com/zh-tw/coupon/NINJA-Wifi-discount", source: "https://app.likejapan.com/zh-tw/coupon/NINJA-Wifi-discount" },
        { name: "Airalo eSIM", img: "img/coupons/coupon-airalo.jpg", discount: "10% OFF（首次用戶 15% OFF）", expiry: "依券面",
          claim: "https://app.likejapan.com/zh-tw/coupon/airalo-hk", source: "https://app.likejapan.com/zh-tw/coupon/airalo-hk" }
      ]
    },
    {
      name: "百貨",
      coupons: [
        { name: "近鐵百貨", img: "img/coupons/coupon-kintetsu.jpeg", discount: "滿 ¥2,000(未稅) 95 折（券碼 MA117-40）", expiry: "2026/12/31",
          source: "https://rabbitfunaround.com/blog/post/kintetsu-department-coupon" },
        { name: "大丸百貨＆松坂屋", img: "img/coupons/coupon-daimaru.jpeg", discount: "滿 ¥3,000(含稅) 95 折；單筆退稅滿 ¥10 萬再贈 ¥2,000 美食券", expiry: "2027/8/31",
          source: "https://rabbitfunaround.com/blog/post/daimaru-coupon" },
        { name: "西武／SOGO 百貨", img: "img/coupons/coupon-sogo-seibu.jpeg", discount: "滿 ¥1,000(未稅) 95 折", expiry: "2027/12/31",
          source: "https://rabbitfunaround.com/blog/post/sogo-seibu-coupon" },
        { name: "京王百貨店 新宿店", img: "img/coupons/coupon-keionet-shinjuku.jpg", discount: "滿 ¥3,000(未稅) 5%（券碼 76-169；限短期訪日觀光客）", expiry: "2027/3/31",
          source: "https://rabbitfunaround.com/blog/post/keionet-shinjuku" },
        { name: "東武百貨 池袋店", img: "img/coupons/coupon-tobu-ikebukuro.jpeg", discount: "2F 1 號區諮詢處兌換 95 折券（滿 ¥1,000 未稅適用）", expiry: "2027/9/30",
          source: "https://rabbitfunaround.com/blog/post/tobu-ikebukuro" }
      ]
    },
    {
      name: "機場免稅店",
      coupons: [
        { name: "JAPAN DUTY FREE 成田機場免稅", img: "img/coupons/coupon-japan-duty-free.jpeg", discount: "免稅價再 5%；菸酒同享（不可併用其他券）", expiry: "2027/3/31",
          source: "https://rabbitfunaround.com/blog/post/japan-duty-free" },
        { name: "ANA 全日空 成田機場免稅 T1", img: "img/coupons/coupon-ana-narita.jpeg", discount: "5%（券碼 6600-6804）", expiry: "2027/3/31",
          source: "https://rabbitfunaround.com/blog/post/ana-coupon" },
        { name: "ANA 全日空 羽田機場免稅 T2/T3", img: "img/coupons/coupon-ana-haneda.jpeg", discount: "5%（需先在 ANA 官網預約；券碼 6600-6804）", expiry: "2027/3/31",
          source: "https://rabbitfunaround.com/blog/post/japan-hnd-coupon" },
        { name: "TOKYO AIRPORT TAXI 機場接送", img: "img/coupons/coupon-airport-taxi.jpg", discount: "優惠碼減 ¥500", expiry: "依券面",
          claim: "https://app.likejapan.com/zh-tw/coupon/airport-taxi-discount-coupon-code", source: "https://app.likejapan.com/zh-tw/coupon/airport-taxi-discount-coupon-code" }
      ]
    }
  ],
  couponSourceName: "ㄚ兔到處趣 2027日本優惠券懶人包",
  couponSourceUrl: "https://rabbitfunaround.com/blog/post/japan-coupon",

  // 實用資訊（私底下評估，不渲染於頁面；詳見規劃書）
  practical: {
    emergency: [
      { label: "警察", num: "110" },
      { label: "消防／救護車", num: "119" },
      { label: "緊急電話翻譯服務（050-3816-2787）", num: "24h 多語" }
    ],
    tips: [
      "Suica/PASMO 建議先開手機版（iPhone 可直接加），儲值 throughout",
      "河口湖環湖巴士單程 ¥570 起，1 日券 ¥1,500 只在多段時才划算",
      "富士急 2 日券含無指定特急，02/23 用",
      "2 月東京 avg 高溫 10°C／低溫 2°C，河口湖更冷，保暖＋防滑"
    ]
  }
};
