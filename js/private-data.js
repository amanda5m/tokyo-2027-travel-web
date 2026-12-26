// 私有資料（v0.9.26）：gate 解鎖後由 app.js loadPrivateData() 載入；不在初始 payload
window.TRIP_PRIVATE = {
  notionUrl: "https://obvious-breadfruit-bfa.notion.site/2027-02-12-11-41dc29fda758805b876dda47a75f7769",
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
  }
};