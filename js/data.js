// 東京・富士 12 日行程資料（v0.6 規劃書對應）
// 修改行程只需改此檔案，不用動版面
const TRIP_DATA = {
  meta: {
    title: "東京・富士",
    subtitle: "12 日自助遊",
    dates: "2027.02.14 — 02.25",
    tags: ["東京市區", "川越舊街", "富士山・河口湖", "富士急樂園", "吉卜力美術館"]
  },

  flights: [
    {
      day: 1,
      code: "IT280",
      airline: "台灣虎航",
      route: "高雄小港 KHH → 成田 T2",
      time: "08:00 — 12:10",
      note: "建議 06:00 前抵達小港報到"
    },
    {
      day: 12,
      code: "IT281",
      airline: "台灣虎航",
      route: "成田 T2 → 高雄小港 KHH",
      time: "13:00 — 16:40",
      note: "建議 11:00 前抵達成田 T2"
    }
  ],

  hotels: [
    { night: "02/14–17", name: "APA 飯店-山手大塚站塔", area: "豐島區 大塚", nights: 4, status: "已訂" },
    { night: "02/18–19", name: "Hotel Mystays Kanda", area: "千代田區 神田", nights: 2, status: "已訂" },
    { night: "02/20–21", name: "Okubo Hotei Hawaii", area: "澀谷", nights: 2, status: "已訂" },
    { night: "02/22–23", name: "東橫 INN 富士河口湖大橋", area: "河口湖町", nights: 2, status: "已訂" },
    { night: "02/24", name: "APA 飯店 上野御徒町 駅前", area: "台東區 上野御徒町", nights: 1, status: "預設（可改）" }
  ],

  days: [
    {
      id: "day1",
      date: "02/14",
      weekday: "日",
      title: "抵達・入住・巢鴨",
      area: "小港 → 成田 → 日暮里 → 大塚",
      hotel: "APA 飯店-山手大塚站塔",
      flight: "IT280 小港 08:00 → 成田 T2 12:10（建議 06:00 前到小港）",
      items: [
        { time: "06:00", name: "高雄國際航空站", type: "flight", stay: "2 小時", note: "虎航 IT280 報到", map: "高雄國際航空站" },
        { time: "12:10", name: "成田機場 空港第二ビル駅", type: "transport", stay: "1 小時", note: "京成 Skyliner 或 N'EX 進市区", map: "成田空港 空港第二ビル駅" },
        { time: "14:02", name: "日暮里站", type: "transport", stay: "15 分鐘", note: "轉車", map: "日暮里駅" },
        { time: "14:32", name: "大塚站", type: "transport", stay: "5 分鐘", note: "", map: "大塚駅" },
        { time: "14:42", name: "APA 飯店-山手大塚站塔", type: "hotel", stay: "30 分鐘", note: "Check-in／寄行李", map: "APA Hotel Yamanote Otsuka Eki Tower" },
        { time: "15:15", name: "千成もなか本舗", type: "meal", stay: "1 小時", note: "葫蘆最中・銅鑼燒 老舖", map: "千成もなか本舗 大塚" },
        { time: "16:27", name: "巢鴨地藏通商店街", type: "shop", stay: "1 小時", note: "老舖散步", map: "巢鴨地藏通商店街" },
        { time: "17:39", name: "大塚寿し常 本店", type: "meal", stay: "1 小時", note: "晚餐", map: "大塚寿し常 本店" },
        { time: "18:45", name: "APA 飯店-山手大塚站塔", type: "hotel", stay: "", note: "返回飯店", map: "APA Hotel Yamanote Otsuka Eki Tower" }
      ],
      notes: ["第一天別排太滿，巢鴨＋大塚周边即可"]
    },
    {
      id: "day2",
      date: "02/15",
      weekday: "一",
      title: "川越小江戶",
      area: "大塚 → 川越市",
      hotel: "APA 飯店-山手大塚站塔",
      items: [
        { time: "08:00", name: "APA 飯店出發", type: "transport", stay: "", note: "JR 中央線 大塚→川越 approx 46 分", map: "APA Hotel Yamanote Otsuka Eki Tower" },
        { time: "08:46", name: "川越車站", type: "transport", stay: "10 分鐘", note: "", map: "川越駅" },
        { time: "09:10", name: "川越冰川神社", type: "sight", stay: "1.5 小時", note: "因緣神社・緣結樹", map: "川越冰川神社" },
        { time: "10:53", name: "菓子屋橫丁", type: "shop", stay: "1 小時", note: "江戶 Street 老街", map: "菓子屋横丁" },
        { time: "11:59", name: "川越一番街 藏造老屋街道", type: "shop", stay: "1 小時", note: "午餐＋老街", map: "川越一番街" },
        { time: "13:04", name: "大正浪漫夢通老街", type: "sight", stay: "30 分鐘", note: "", map: "大正浪漫夢通" },
        { time: "13:36", name: "川越 熊野神社", type: "sight", stay: "15 分鐘", note: "", map: "川越熊野神社" },
        { time: "15:07", name: "APA 飯店-山手大塚站塔", type: "hotel", stay: "", note: "返回", map: "APA Hotel Yamanote Otsuka Eki Tower" }
      ],
      notes: ["川越 JR 中央線單程 approx ¥750，用 Suica/PASMO"]
    },
    {
      id: "day3",
      date: "02/16",
      weekday: "二",
      title: "谷中・湯島",
      area: "豐島區 → 臺東區 → 文京區",
      hotel: "APA 飯店-山手大塚站塔",
      metroPass: "02/16 起 Tokyo Metro 72h 券生效（¥2,000）",
      items: [
        { time: "09:00", name: "APA 飯店出發", type: "transport", stay: "", note: "", map: "APA Hotel Yamanote Otsuka Eki Tower" },
        { time: "09:20", name: "谷中銀座", type: "shop", stay: "1 小時", note: "下町老街散步", map: "谷中銀座" },
        { time: "10:38", name: "乙女稲荷", type: "sight", stay: "1 小時", note: "千本鳥居", map: "乙女稲荷 谷中" },
        { time: "11:52", name: "湯島天滿宮", type: "sight", stay: "1 小時", note: "學問之神・梅花（2 月中～3 月初盛期）", map: "湯島天満宮" },
        { time: "13:22", name: "APA 飯店-山手大塚站塔", type: "hotel", stay: "", note: "返回", map: "APA Hotel Yamanote Otsuka Eki Tower" }
      ],
      notes: ["Metro 72h 券 02/16 啟用，涵蓋日比谷／丸之內線"]
    },
    {
      id: "day4",
      date: "02/17",
      weekday: "三",
      title: "飛鳥山・王子",
      area: "豐島區 → 北區",
      hotel: "APA 飯店-山手大塚站塔",
      items: [
        { time: "08:00", name: "APA 飯店出發", type: "transport", stay: "", note: "", map: "APA Hotel Yamanote Otsuka Eki Tower" },
        { time: "08:15", name: "飛鳥山公園", type: "sight", stay: "1 小時", note: "紙の博物館周边", map: "飛鳥山公園" },
        { time: "09:25", name: "國王製麵", type: "meal", stay: "1 小時", note: "早餐／午餐", map: "国王製麺 王子" },
        { time: "10:28", name: "王子神社", type: "sight", stay: "1 小時", note: "", map: "王子神社 北區" },
        { time: "11:33", name: "王子稻荷神社", type: "sight", stay: "1 小時", note: "狐神社", map: "王子稲荷神社" },
        { time: "13:01", name: "APA 飯店-山手大塚站塔", type: "hotel", stay: "", note: "返回", map: "APA Hotel Yamanote Otsuka Eki Tower" }
      ],
      notes: []
    },
    {
      id: "day5",
      date: "02/18",
      weekday: "四",
      title: "搬運神田・神田神社・巨蛋",
      area: "豐島區 → 千代田區 → 文京區",
      hotel: "Hotel Mystays Kanda",
      hotelNote: "今天換飯店：APA 大塚 → Mystays 神田",
      items: [
        { time: "08:00", name: "APA 飯店 檢查結帳", type: "hotel", stay: "", note: "行李搬運至神田", map: "APA Hotel Yamanote Otsuka Eki Tower" },
        { time: "08:34", name: "Hotel Mystays Kanda", type: "hotel", stay: "20 分鐘", note: "Check-in／寄行李", map: "Hotel Mystays Kanda" },
        { time: "09:13", name: "神田神社（神田明神）", type: "sight", stay: "1 小時", note: "", map: "神田神社" },
        { time: "10:35", name: "小石川後樂園", type: "sight", stay: "2 小時", note: "大名庭園", map: "小石川後樂園" },
        { time: "12:48", name: "東京巨蛋", type: "shop", stay: "2 小時", note: "City 購物＋午餐", map: "東京ドーム" },
        { time: "15:11", name: "東京站一番街", type: "shop", stay: "1 小時", note: "拉麵 street＋伴手禮", map: "東京駅一番街" },
        { time: "16:40", name: "日枝神社", type: "sight", stay: "45 分鐘", note: "自 Day 11 移入（東京站附近）", map: "日枝神社 永田町", moved: true },
        { time: "18:00", name: "Hotel Mystays Kanda", type: "hotel", stay: "", note: "返回", map: "Hotel Mystays Kanda" }
      ],
      notes: ["日枝神社原本在 Day 11，移到今天（東京站附近顺路）"]
    },
    {
      id: "day6",
      date: "02/19",
      weekday: "五",
      title: "烏森神社・臺場",
      area: "千代田區 → 港區 → 江東區",
      hotel: "Hotel Mystays Kanda",
      items: [
        { time: "08:00", name: "Hotel Mystays Kanda 出發", type: "transport", stay: "", note: "", map: "Hotel Mystays Kanda" },
        { time: "08:10", name: "烏森神社", type: "sight", stay: "15 分鐘", note: "勝運之神", map: "烏森神社" },
        { time: "08:54", name: "臺場購物廣場", type: "shop", stay: "1 小時", note: "", map: "台場購物廣場" },
        { time: "10:17", name: "Hotel Mystays Kanda", type: "hotel", stay: "", note: "返回", map: "Hotel Mystays Kanda" }
      ],
      notes: []
    },
    {
      id: "day7",
      date: "02/20",
      weekday: "六",
      title: "明治神宮（澀谷）",
      area: "千代田區 → 新宿區 → 澀谷區",
      hotel: "Okubohoteruhawai",
      swapGroup: "ab",
      items: [
        { time: "08:00", name: "Hotel Mystays Kanda 出發", type: "transport", stay: "", note: "", map: "Hotel Mystays Kanda" },
        { time: "08:30", name: "Okubohoteruhawai", type: "hotel", stay: "1 小時", note: "Check-in／寄行李（澀谷）", map: "Okubohoteruhawai 澀谷" },
        { time: "09:53", name: "明治神宮", type: "sight", stay: "1 小時", note: "", map: "明治神宮" },
        { time: "11:30", name: "赤坂冰川神社", type: "sight", stay: "45 分鐘", note: "自 Day 11 移入（明治神宮後顺路）", map: "赤坂冰川神社", moved: true },
        { time: "12:30", name: "Okubohoteruhawai", type: "hotel", stay: "", note: "午餐＋返回", map: "Okubohoteruhawai 澀谷" }
      ],
      notes: ["與 Day 8 可對調（依吉卜力門票結果，1/10 確認）", "赤坂冰川神社原本在 Day 11，移到今天"]
    },
    {
      id: "day8",
      date: "02/21",
      weekday: "日",
      title: "吉卜力美術館・吉祥寺",
      area: "新宿區 → 三鷹市 → 武藏野市",
      hotel: "Okubohoteruhawai",
      swapGroup: "ab",
      items: [
        { time: "08:00", name: "Okubohoteruhawai 出發", type: "transport", stay: "", note: "JR 中央線 澀谷→三鷹", map: "Okubohoteruhawai 澀谷" },
        { time: "09:32", name: "三鷹之森吉卜力美術館", type: "ticket", stay: "1 小時", note: "門票需抽選！期望 2/21 早＞2/21 下午＞2/20 下午（1/10 確認結果）", map: "三鷹之森吉卜力美術館", ticket: true },
        { time: "10:43", name: "井之頭池", type: "sight", stay: "1 小時", note: "黑天鵝＋湖泊", map: "井之頭公園" },
        { time: "11:54", name: "吉祥寺 Petit 村", type: "shop", stay: "1 小時", note: "", map: "吉祥寺 Petit 村" },
        { time: "13:02", name: "吉祥寺 SUN ROAD 商店街", type: "shop", stay: "1 小時", note: "午餐＋商店街", map: "吉祥寺 SUN ROAD" },
        { time: "14:05", name: "Coppice 吉祥寺", type: "shop", stay: "1 小時", note: "", map: "コピス吉祥寺" },
        { time: "15:31", name: "Okubohoteruhawai", type: "hotel", stay: "", note: "返回", map: "Okubohoteruhawai 澀谷" }
      ],
      notes: ["與 Day 7 可對調（吉卜力門票 1/10 確認）", "吉卜力門票 ¥1,000 需先抽選"]
    },
    {
      id: "day9",
      date: "02/22",
      weekday: "一",
      title: "河口湖・富士五湖",
      area: "澀谷 → 河口湖町 → 富士吉田市",
      hotel: "東橫 INN 富士河口湖大橋",
      visibilityDay: true,
      items: [
        { time: "06:00", name: "Okubohoteruhawai 出發", type: "transport", stay: "", note: "今天最早出發", map: "Okubohoteruhawai 澀谷" },
        { time: "06:06", name: "新宿站", type: "transport", stay: "", note: "富士急行線 特急 富士號", map: "新宿駅" },
        { time: "07:44", name: "河口湖站", type: "transport", stay: "10 分鐘", note: "特急 approx 1h40m", map: "河口湖駅" },
        { time: "08:06", name: "新倉山淺間公園", type: "sight", stay: "1 小時", note: "五重塔＋富士山 經典視角（能見度差時優先此項）", map: "新倉山淺間公園", visFixed: true },
        { time: "09:36", name: "河口湖站", type: "transport", stay: "10 分鐘", note: "", map: "河口湖駅" },
        { time: "09:58", name: "河口湖遊覽船 天晴", type: "ticket", stay: "1 小時", note: "湖上游船看富士", map: "河口湖遊覧船", vis: true },
        { time: "11:00", name: "河口湖 富士山纜車", type: "ticket", stay: "1 小時", note: "天上山展望台", map: "河口湖纜車", vis: true },
        { time: "12:04", name: "河口湖天上山公園", type: "sight", stay: "1 小時", note: "缆車上方 展望公園", map: "河口湖天上山公園", vis: true },
        { time: "13:28", name: "ほうとう 不動 河口湖站前店", type: "meal", stay: "1 小時", note: "餺飥 午餐（地方名物）", map: "ほうとう不動 河口湖駅前店" },
        { time: "14:35", name: "東橫 INN 富士河口湖大橋", type: "hotel", stay: "20 分鐘", note: "Check-in", map: "東橫INN 富士河口湖大橋" },
        { time: "15:06", name: "Rental Cycle Puu-san", type: "bike", stay: "20 分鐘", note: "租腳踏車（1泊2日）", map: "レンタサイクルぷーさん 河口湖" },
        { time: "16:46", name: "大石公園", type: "sight", stay: "1 小時", note: "騎車前往（湖北岸 富士山絕景）", map: "大石公園 河口湖" },
        { time: "18:53", name: "東橫 INN 富士河口湖大橋", type: "hotel", stay: "", note: "返回", map: "東橫INN 富士河口湖大橋" }
      ],
      notes: [
        "新倉山淺間公園優先（能見度差時先排它）",
        "遊覽船／纜車／天上山公園 依当天富士山能見度調整順序（用 ↑↓ 按鈕）",
        "下午租腳踏車騎到大石公園；太冷改搭 Red Line 環湖巴士（單程 ¥570）",
        "⚠️ 租車店待確認：目前排 Puu-san（PDF 原排）；建議改 fujisanbike（1泊2日 ¥2,700 最便宜，見「腳踏車」區）"
      ]
    },
    {
      id: "day10",
      date: "02/23",
      weekday: "二",
      title: "富士急樂園",
      area: "河口湖町 → 富士吉田市",
      hotel: "東橫 INN 富士河口湖大橋",
      items: [
        { time: "08:00", name: "東橫 INN 出發", type: "bike", stay: "", note: "早上騎腳踏車環湖（8-10km 短環路）", map: "東橫INN 富士河口湖大橋" },
        { time: "09:15", name: "歸還腳踏車", type: "bike", stay: "", note: "還車至租車店", map: "レンタサイクルぷーさん 河口湖" },
        { time: "09:40", name: "河口湖站 → 北口本宮", type: "bus", stay: "", note: "一般公路巴士 approx ¥570（環湖一日券不含）", map: "河口湖駅" },
        { time: "10:30", name: "北口本宮富士淺間神社", type: "sight", stay: "1 小時", note: "富士山登山口 總神社", map: "北口本宮冨士浅間神社" },
        { time: "11:45", name: "淺間茶屋", type: "meal", stay: "45 分鐘", note: "簡餐／小吃", map: "淺間茶屋 富士吉田" },
        { time: "12:30", name: "富士急樂園", type: "ticket", stay: "5 小時", note: "富士急 2 日券 ¥2,500（含特急）", map: "富士急ハイランド", ticket: true },
        { time: "17:34", name: "大池公園", type: "sight", stay: "1 小時", note: "", map: "大池公園 富士宮" },
        { time: "18:42", name: "東橫 INN 富士河口湖大橋", type: "hotel", stay: "", note: "返回", map: "東橫INN 富士河口湖大橋" }
      ],
      notes: [
        "北口本宮不在環湖巴士 Red/Green/Blue 三線，需另買單程票 approx ¥570",
        "太冷不騎車：改 Red Line 巴士（河口湖站↔大石公園 單程 ¥570）"
      ]
    },
    {
      id: "day11",
      date: "02/24",
      weekday: "三",
      title: "上野半日・下町",
      area: "河口湖 → 東京 上野",
      hotel: "APA 飯店 上野御徒町 駅前",
      rainDay: true,
      items: [
        { time: "07:30", name: "東橫 INN 檢查結帳", type: "hotel", stay: "", note: "", map: "東橫INN 富士河口湖大橋" },
        { time: "08:00", name: "河口湖站 → 東京", type: "transport", stay: "", note: "富士急行線 approx 2h（河口湖→大月→轉車）approx ¥3,000-3,340", map: "河口湖駅" },
        { time: "10:15", name: "上野東照宮", type: "sight", stay: "1 小時", note: "神社本殿免費（冬季牡丹園 02/23 結束，看不了）", map: "上野東照宮", rainAlt: { name: "上野動物園", note: "室內展示館多，入園 ¥600" } },
        { time: "11:15", name: "上野公園 散步", type: "sight", stay: "30 分鐘", note: "不忍池周边", map: "上野公園", rainAlt: { name: "上野公園（雨具）", note: "或提前進室內" } },
        { time: "12:00", name: "木曾路 上野店", type: "meal", stay: "1.5 小時", note: "しゃぶしゃぶ 午市 11:00-15:00（週三）可預約", map: "木曽路 上野店", rainAlt: { name: "木曾路 上野店", note: "室內餐廳，不受下雨影響" } },
        { time: "13:45", name: "阿美橫丁", type: "shop", stay: "1.5 小時", note: "東京最大朝市・伴手禮", map: "阿美橫丁", rainAlt: { name: "淺草演芸場", note: "落語魔術表演 approx ¥3,500" } },
        { time: "15:30", name: "根津神社", type: "sight", stay: "1 小時", note: "紅色鳥居隧道（免費；2 月無冬季點燈）", map: "根津神社", rainAlt: { name: "東京晴空塔", note: "天望甲板 approx ¥2,100" } },
        { time: "16:30", name: "上野 百貨緩衝", type: "shop", stay: "1 小時", note: "上野東京ライン／松本清", map: "上野東京ライン", rainAlt: { name: "上野東京ライン／松屋", note: "室內百貨" } },
        { time: "18:00", name: "APA 飯店 上野御徒町 駅前", type: "hotel", stay: "", note: "Check-in（預設，可改）", map: "APA飯店 上野御徒町駅前" }
      ],
      notes: [
        "2 神社（日枝・赤坂冰川）已移到 Day 5／Day 7",
        "下雨／下雪時切換雨備模式（右上角按鈕）",
        "次日 13:00 IT281，建議 11:00 前到成田 T2",
        "飯店預設：APA 上野御徒町 駅前（Skyliner 上野 41 分到成田 T2）；要改其他飯店告訴我"
      ]
    },
    {
      id: "day12",
      date: "02/25",
      weekday: "四",
      title: "返程",
      area: "上野 → 成田 → 小港",
      hotel: null,
      flight: "IT281 成田 T2 13:00 → 小港 16:40（建議 11:00 前到成田 T2）",
      items: [
        { time: "10:00", name: "飯店 檢查結帳", type: "hotel", stay: "", note: "", map: "上野" },
        { time: "10:30", name: "京成 Skyliner 上野 → 成田 T2", type: "transport", stay: "41 分鐘", note: "¥2,570", map: "京成上野駅" },
        { time: "11:15", name: "成田機場 T2", type: "flight", stay: "", note: "虎航 IT281 報到", map: "成田空港 第二ターミナル" },
        { time: "13:00", name: "IT281 起飛", type: "flight", stay: "", note: "", map: "" },
        { time: "16:40", name: "高雄國際航空站", type: "flight", stay: "", note: "賦歸", map: "高雄國際航空站" }
      ],
      notes: []
    }
  ],

  // 交通票券分析（§5.1）
  passes: [
    { name: "Tokyo Metro 72h 券", price: "¥2,000", cover: "02/16–20 市區地鐵", raw: "約 ¥2,400", after: "¥2,000", save: "省 ¥400", verdict: "buy", note: "每天 4 次以上就回本" },
    { name: "富士急 2 日券", price: "¥2,500", cover: "02/23 富士急（含特急）", raw: "特急票 ¥3,000", after: "¥2,500", save: "省 ¥500", verdict: "buy", note: "比單買特急票便宜" },
    { name: "河口湖環湖一日券", price: "¥1,500", cover: "02/22 環湖巴士", raw: "單程加總 ¥1,140", after: "¥1,500", save: "貴 ¥360", verdict: "skip", note: "只 1 段往返不划算" },
    { name: "JR 東京廣域周遊券", price: "¥16,000", cover: "3 日 JR", raw: "本行程無長程 JR", after: "¥16,000", save: "貴", verdict: "skip", note: "不划算" }
  ],

  // 腳踏車租車店（§5.2）
  bikeShops: [
    { name: "fujisanbike 河口湖", loc: "船津「四季の宿 富士山」前", price: "1泊2日 普通車 ¥2,700", hours: "9:00-18:00", note: "最便宜，店離站 approx 7 分巴士", rec: true },
    { name: "富士観光トラベル", loc: "河口湖駅前 2 分", price: "48h ¥4,000", hours: "9:00-17:00", note: "最方便，但 17:00 收" },
    { name: "そらのした 河口湖店", loc: "河口湖湖畔 3 分", price: "1泊2日 ¥3,000", hours: "9:00-18:00", note: "中間價，近湖" },
    { name: "レンタサイクルぷーさん", loc: "河口湖駅前", price: "1泊2日 約 ¥3,000", hours: "9:00-18:00", note: "車種多" }
  ],

  // 折價券（PDF 第 16-17 頁）
  coupons: [
    "Bic Camera 最高 83 折",
    "唐吉訶德 免稅 10%＋券 7%",
    "Sundrug 最高 83 折",
    "Edion 愛電王 最高 83 折",
    "松本清 最高 83 折",
    "東京站一番街 折抵 ¥500",
    "銀座樂天免稅店 ¥2,000 OFF",
    "成田免稅店 最高 85 折",
    "多慶屋 最高 83 折",
    "鶴羽藥妝 最高 83 折"
  ],

  practical: {
    emergency: [
      { label: "警察", num: "110" },
      { label: "消防／救護車", num: "119" },
      { label: "緊急電話翻譯服務（050-3816-2787）", num: "24h 多語" }
    ],
    tips: [
      "Suica/PASMO 建議先開手機版（iPhone 可直接加），儲值 used  throughout",
      "河口湖環湖巴士單程 ¥570 起，1 日券 ¥1,500 只在多段時才划算",
      "富士急 2 日券含無指定特急，02/23 用",
      "2 月東京 avg 高溫 10°C／低溫 2°C，河口湖更冷，保暖＋防滑"
    ]
  }
};
