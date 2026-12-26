// 全域設定（v0.9.27）：Supabase 連線憑證；留空＝localStorage 本地模式
// 取得方式：Supabase Dashboard → Project Settings → API → URL 與 anon public key
window.TF_CONFIG = {
  supabaseUrl: "https://ubdfkotilwrggysvqtna.supabase.co",
  supabaseAnonKey: "sb_publishable_LRrsCKztCOcVDpB01_hkxg_OYl7vvuf",
  twdPerJpyDefault: 0.21
};
// 共用小工具（TFViews 各模組使用）
window.TFUI = {
  esc: function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
};