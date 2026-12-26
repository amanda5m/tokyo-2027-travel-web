// 打包清單（v0.9.27）：per-person 文件；分類管理＋項目 CRUD＋打勾進度
window.TFViews = window.TFViews || {};
window.TFViews.packing = (function () {
  // v0.9.32：分類只保留三類；舊預設五類移除（該分類仍有項目時保留）
  const DEF_CATS = ["清潔用品", "隨身物品", "電器相關"];
  const OLD_CATS = ["證件與金錢", "電子產品", "衣物穿搭", "個人藥品／盥洗", "其他"];
  // v0.9.31：預設種子清單（首次開啟自動建立；seeded 旗標避免刪除後又長回來）
  const SEED_ITEMS = [
    ["牙刷牙膏", "清潔用品"], ["衛生棉", "清潔用品"], ["洗面乳", "清潔用品"], ["卸妝", "清潔用品"],
    ["隱形眼鏡+清潔", "清潔用品"], ["衛生紙", "清潔用品"], ["濕紙巾", "清潔用品"], ["酒精", "清潔用品"], ["錢包(分兩帶)", "清潔用品"],
    ["護照（含影本）+身分證正反面影本", "隨身物品"], ["身分證", "隨身物品"], ["雨傘", "隨身物品"], ["保溫瓶", "隨身物品"],
    ["口罩", "隨身物品"], ["行動電源", "隨身物品"], ["帽子", "隨身物品"], ["牙線棒", "隨身物品"],
    ["手機+充電器", "電器相關"]
  ];
  let doc = null;
  let editId = null;
  function docId() { return window.TFSync.docId("packing", window.TF_PERSON || "A"); }
  function esc(s) { return window.TFUI.esc(s); }
  function blank() { return { categories: DEF_CATS.slice(), items: [] }; }

  async function render() {
    doc = await window.TFSync.pull(docId()) || blank();
    if (!doc.categories) doc.categories = DEF_CATS.slice();
    if (!doc.items) doc.items = [];
    if (!doc.catsMigrated) {
      doc.categories = (doc.categories || []).filter(c => OLD_CATS.indexOf(c) < 0 || doc.items.some(i => i.category === c));
      DEF_CATS.forEach(c => { if (doc.categories.indexOf(c) < 0) doc.categories.push(c); });
      doc.catsMigrated = true;
      await window.TFSync.push(docId(), doc);
    }
    if (!doc.seeded) {
      const now = new Date().toISOString();
      DEF_CATS.forEach(c => { if (doc.categories.indexOf(c) < 0) doc.categories.push(c); });
      SEED_ITEMS.forEach((pair, i) => doc.items.push({
        id: "P" + Date.now() + "_" + i + Math.random().toString(36).slice(2, 6),
        name: pair[0], category: pair[1], qty: "", note: "", done: false, createdAt: now
      }));
      doc.seeded = true;
      await window.TFSync.push(docId(), doc);
    }
    const root = document.getElementById("packing-root");
    if (!root) return;
    const total = doc.items.length;
    const done = doc.items.filter(i => i.done).length;
    const pct = total ? Math.round(done / total * 100) : 0;
    root.innerHTML = `
      <div class="tf-progress-row">
        <div class="tf-progress-bar"><div class="tf-progress-fill" style="width:${pct}%"></div></div>
        <span class="tf-progress-text">已完成 ${done} / ${total}</span>
      </div>
      <form id="packing-form" class="tf-form">
        <div class="tf-form-row">
          <label>項目名稱<input id="packing-name" type="text" required></label>
          <label>分類<select id="packing-category"></select></label>
          <label>自訂新分類<input id="packing-newcat" type="text" placeholder="填了就新增分類"></label>
        </div>
        <div class="tf-form-row">
          <label>數量<input id="packing-qty" type="text" placeholder="選填"></label>
          <label>備註<input id="packing-note" type="text" placeholder="選填"></label>
        </div>
        <div class="tf-form-row">
          <button type="submit" id="packing-submit" class="tf-btn primary">新增項目</button>
          <button type="button" id="packing-cancel" class="tf-btn" hidden>取消編輯</button>
        </div>
      </form>
      <div id="packing-list"></div>`;
    const catSel = root.querySelector("#packing-category");
    function fillCats() { catSel.innerHTML = doc.categories.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join(""); }
    fillCats();
    function resetForm() {
      editId = null;
      root.querySelector("#packing-name").value = "";
      root.querySelector("#packing-newcat").value = "";
      root.querySelector("#packing-qty").value = "";
      root.querySelector("#packing-note").value = "";
      root.querySelector("#packing-cancel").hidden = true;
      root.querySelector("#packing-submit").textContent = "新增項目";
    }
    root.querySelector("#packing-cancel").addEventListener("click", resetForm);
    root.querySelector("#packing-form").addEventListener("submit", async e => {
      e.preventDefault();
      const name = root.querySelector("#packing-name").value.trim();
      if (!name) return;
      let category = catSel.value;
      const newcat = root.querySelector("#packing-newcat").value.trim();
      if (newcat) { category = newcat; if (doc.categories.indexOf(newcat) < 0) doc.categories.push(newcat); }
      const item = {
        id: editId || ("P" + Date.now() + Math.random().toString(36).slice(2, 6)),
        name: name, category: category,
        qty: root.querySelector("#packing-qty").value.trim(),
        note: root.querySelector("#packing-note").value.trim(),
        done: editId ? (doc.items.find(i => i.id === editId) || {}).done : false,
        createdAt: editId ? ((doc.items.find(i => i.id === editId) || {}).createdAt || new Date().toISOString()) : new Date().toISOString()
      };
      if (editId) { const i = doc.items.findIndex(x => x.id === editId); if (i > -1) doc.items[i] = item; }
      else doc.items.push(item);
      await window.TFSync.push(docId(), doc);
      resetForm();
      render();
    });
    const list = root.querySelector("#packing-list");
    if (!total) { list.innerHTML = '<div class="tf-empty">還沒有項目，新增第一個吧</div>'; return; }
    const byCat = {};
    doc.categories.forEach(c => { byCat[c] = []; });
    doc.items.forEach(i => { (byCat[i.category] = byCat[i.category] || []).push(i); });
    // v0.9.33：項目與分類皆可用 ↑↓ 調整順序
    function moveItem(id, dir) {
      const it = doc.items.find(x => x.id === id);
      if (!it) return;
      const same = doc.items.filter(x => x.category === it.category);
      const pos = same.indexOf(it);
      const target = same[pos + dir];
      if (!target) return;
      const a = doc.items.indexOf(it), b = doc.items.indexOf(target);
      doc.items[a] = target; doc.items[b] = it;
      window.TFSync.push(docId(), doc).then(render);
    }
    function moveCategory(c, dir) {
      const pos = doc.categories.indexOf(c);
      const t = pos + dir;
      if (pos < 0 || t < 0 || t >= doc.categories.length) return;
      const tmp = doc.categories[pos]; doc.categories[pos] = doc.categories[t]; doc.categories[t] = tmp;
      window.TFSync.push(docId(), doc).then(render);
    }
    const shownCats = doc.categories.map((c, ci) => ({ c, ci })).filter(o => (byCat[o.c] || []).length || o.ci === doc.categories.length - 1);
    list.innerHTML = shownCats.map(({ c, ci }) => {
      const items = byCat[c] || [];
      const cDone = items.filter(i => i.done).length;
      return `<div class="tf-cat-block">
        <div class="tf-cat-head"><strong>${esc(c)}</strong><span>${cDone} / ${items.length}</span>
          <span class="tf-cat-move">
            <button type="button" class="tf-btn mini" data-cat-up="${esc(c)}" ${ci > 0 ? "" : "disabled"}>↑</button>
            <button type="button" class="tf-btn mini" data-cat-down="${esc(c)}" ${ci < doc.categories.length - 1 ? "" : "disabled"}>↓</button>
          </span>
        </div>
        ${items.map((i, idx) => `
          <div class="tf-item-row${i.done ? " done" : ""}">
            <label class="tf-check"><input type="checkbox" data-toggle="${i.id}" ${i.done ? "checked" : ""}> </label>
            <div class="tf-item-main">
              <span class="tf-item-name">${esc(i.name)}${i.qty ? " ×" + esc(i.qty) : ""}</span>
              ${i.note ? `<span class="tf-item-note">${esc(i.note)}</span>` : ""}
            </div>
            <button type="button" class="tf-btn mini" data-up="${i.id}" ${idx > 0 ? "" : "disabled"}>↑</button>
            <button type="button" class="tf-btn mini" data-down="${i.id}" ${idx < items.length - 1 ? "" : "disabled"}>↓</button>
            <button type="button" class="tf-btn" data-edit="${i.id}">編輯</button>
            <button type="button" class="tf-btn danger" data-del="${i.id}">刪除</button>
          </div>`).join("")}
      </div>`;
    }).join("");
    list.querySelectorAll("[data-up]").forEach(b => b.addEventListener("click", () => moveItem(b.dataset.up, -1)));
    list.querySelectorAll("[data-down]").forEach(b => b.addEventListener("click", () => moveItem(b.dataset.down, 1)));
    list.querySelectorAll("[data-cat-up]").forEach(b => b.addEventListener("click", () => moveCategory(b.dataset.catUp, -1)));
    list.querySelectorAll("[data-cat-down]").forEach(b => b.addEventListener("click", () => moveCategory(b.dataset.catDown, 1)));
    list.querySelectorAll("[data-toggle]").forEach(cb => cb.addEventListener("change", async e => {
      const it = doc.items.find(x => x.id === e.target.dataset.toggle);
      if (it) { it.done = e.target.checked; await window.TFSync.push(docId(), doc); render(); }
    }));
    list.querySelectorAll("[data-edit]").forEach(b => b.addEventListener("click", () => {
      const it = doc.items.find(x => x.id === b.dataset.edit);
      if (!it) return;
      editId = it.id;
      fillCats();
      catSel.value = it.category;
      root.querySelector("#packing-name").value = it.name;
      root.querySelector("#packing-qty").value = it.qty || "";
      root.querySelector("#packing-note").value = it.note || "";
      root.querySelector("#packing-cancel").hidden = false;
      root.querySelector("#packing-submit").textContent = "儲存修改";
      root.querySelector("#packing-name").focus();
    }));
    list.querySelectorAll("[data-del]").forEach(b => b.addEventListener("click", async () => {
      if (!confirm("刪除這個項目？")) return;
      doc.items = doc.items.filter(x => x.id !== b.dataset.del);
      await window.TFSync.push(docId(), doc);
      render();
    }));
  }
  return { render: render };
})();