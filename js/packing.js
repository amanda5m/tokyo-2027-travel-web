// 打包清單（v0.9.35 版面重構）：分類管理面板＋卡片式分類（預設收合）＋卡片＋快速新增＋拖曳排序/換類＋圖示編輯刪除
window.TFViews = window.TFViews || {};
window.TFViews.packing = (function () {
  const DEF_CATS = ["清潔用品", "隨身物品", "電器相關"];
  const OLD_CATS = ["證件與金錢", "電子產品", "衣物穿搭", "個人藥品／盥洗", "其他"];
  const SEED_ITEMS = [
    ["牙刷牙膏", "清潔用品"], ["衛生棉", "清潔用品"], ["洗面乳", "清潔用品"], ["卸妝", "清潔用品"],
    ["隱形眼鏡+清潔", "清潔用品"], ["衛生紙", "清潔用品"], ["濕紙巾", "清潔用品"], ["酒精", "清潔用品"], ["錢包(分兩帶)", "清潔用品"],
    ["護照（含影本）+身分證正反面影本", "隨身物品"], ["身分證", "隨身物品"], ["雨傘", "隨身物品"], ["保溫瓶", "隨身物品"],
    ["口罩", "隨身物品"], ["行動電源", "隨身物品"], ["帽子", "隨身物品"], ["牙線棒", "隨身物品"],
    ["手機+充電器", "電器相關"]
  ];
  let doc = null;
  let editId = null;        // 編輯中的項目 id
  let quickAddCat = null;   // 展開快速新增表單的分類
  let renaming = null;      // 改名中的分類
  let rootBound = false;
  const expandedSet = {};   // session 內卡片收合記憶；進頁面（fresh）清空
  let mgmtOpen = false;

  // ---- drag state ----
  let drag = null;

  function docId() { return window.TFSync.docId("packing", window.TF_PERSON || "A"); }
  function esc(s) { return window.TFUI.esc(s); }
  function blank() { return { categories: DEF_CATS.slice(), items: [] }; }
  function genId() { return "P" + Date.now() + "_" + Math.random().toString(36).slice(2, 8); }
  function catItems(c) { return doc.items.filter(i => i.category === c); }

  async function persist() { await window.TFSync.push(docId(), doc); }

  async function render(fresh) {
    if (fresh) {
      Object.keys(expandedSet).forEach(k => { delete expandedSet[k]; });
      editId = null; quickAddCat = null; renaming = null; mgmtOpen = false;
    }
    const root = document.getElementById("packing-root");
    if (!root) return;
    root.innerHTML = '<div class="tf-empty">載入中…</div>';
    doc = await window.TFSync.pull(docId()) || blank();
    if (!doc.categories) doc.categories = DEF_CATS.slice();
    if (!doc.items) doc.items = [];
    if (!doc.catsMigrated) {
      doc.categories = (doc.categories || []).filter(c => OLD_CATS.indexOf(c) < 0 || doc.items.some(i => i.category === c));
      DEF_CATS.forEach(c => { if (doc.categories.indexOf(c) < 0) doc.categories.push(c); });
      doc.catsMigrated = true;
      await persist();
    }
    if (!doc.seeded) {
      const now = new Date().toISOString();
      DEF_CATS.forEach(c => { if (doc.categories.indexOf(c) < 0) doc.categories.push(c); });
      SEED_ITEMS.forEach(pair => doc.items.push({ id: genId(), name: pair[0], category: pair[1], qty: "", note: "", done: false, createdAt: now }));
      doc.seeded = true;
      await persist();
    }
    const total = doc.items.length;
    const done = doc.items.filter(i => i.done).length;
    const pct = total ? Math.round(done / total * 100) : 0;

    root.innerHTML = `
      <div class="tf-progress-row">
        <div class="tf-progress-bar"><div class="tf-progress-fill" style="width:${pct}%"></div></div>
        <span class="tf-progress-text">已完成 ${done} / ${total}</span>
      </div>
      <details class="tf-mgmt"${mgmtOpen ? " open" : ""}>
        <summary class="tf-mgmt-summary">🗂 分類管理<span class="tf-mgmt-hint">新增／改名／排序／刪除</span></summary>
        <div class="tf-mgmt-inner">
          <div class="tf-mgmt-add">
            <input id="mgmt-newcat" type="text" placeholder="新分類名稱">
            <button type="button" class="tf-btn primary" data-mgmt-add>新增</button>
          </div>
          <div class="tf-mgmt-list">${renderMgmtList()}</div>
        </div>
      </details>
      <div class="tf-cats">${renderCats()}</div>`;

    bindDetailsToggle(root);
    if (!rootBound) {
      rootBound = true;
      root.addEventListener("click", onRootClick);
      root.addEventListener("change", onRootChange);
      root.addEventListener("keydown", onRootKeydown);
      root.addEventListener("pointerdown", onRootPointerDown);
    }
  }

  function renderMgmtList() {
    return doc.categories.map((c, ci) => {
      if (c === renaming) {
        return `<div class="tf-mgmt-row editing">
          <input id="mgmt-rename-input" type="text" value="${esc(c)}">
          <button type="button" class="tf-btn primary mini" data-rename-save="${esc(c)}">儲存</button>
          <button type="button" class="tf-btn mini" data-rename-cancel>取消</button>
        </div>`;
      }
      const items = catItems(c);
      return `<div class="tf-mgmt-row">
        <span class="tf-mgmt-name">${esc(c)} <em>${items.filter(i => i.done).length}/${items.length}</em></span>
        <span class="tf-mgmt-ops">
          <button type="button" class="tf-btn mini" data-cat-up="${esc(c)}" ${ci > 0 ? "" : "disabled"}>↑</button>
          <button type="button" class="tf-btn mini" data-cat-down="${esc(c)}" ${ci < doc.categories.length - 1 ? "" : "disabled"}>↓</button>
          <button type="button" class="tf-btn mini icon" data-rename="${esc(c)}" title="改名">✏️</button>
          <button type="button" class="tf-btn mini icon danger" data-cat-del="${esc(c)}" title="刪除">🗑</button>
        </span>
      </div>`;
    }).join("");
  }

  function renderCats() {
    if (!doc.categories.length) return '<div class="tf-empty">還沒有分類，到「分類管理」新增</div>';
    return doc.categories.map(c => {
      const items = catItems(c);
      const st = { done: items.filter(i => i.done).length, total: items.length };
      const open = !!expandedSet[c];
      return `<details class="tf-cat-card" data-cat="${esc(c)}"${open ? " open" : ""}>
        <summary class="tf-cat-head">
          <span class="tf-cat-name">${esc(c)}</span>
          <span class="tf-cat-count">${st.done} / ${st.total}</span>
          <button type="button" class="tf-cat-add" data-add="${esc(c)}" title="新增項目">＋</button>
        </summary>
        <div class="tf-cat-body">
          ${quickAddCat === c ? quickAddHtml(c) : ""}
          <div class="tf-cat-items">
            ${items.length ? items.map(i => itemRowHtml(i)).join("") : '<div class="tf-empty tf-empty-sm">這個分類還沒有項目，點右上角＋新增</div>'}
          </div>
        </div>
      </details>`;
    }).join("");
  }

  function quickAddHtml(c) {
    return `<div class="tf-quick-add">
      <input id="qa-name" type="text" placeholder="新項目名稱（必填）">
      <input id="qa-qty" type="text" placeholder="數量（選填）">
      <input id="qa-note" type="text" placeholder="備註（選填）">
      <span class="tf-quick-ops">
        <button type="button" class="tf-btn primary" data-qa-save="${esc(c)}">新增</button>
        <button type="button" class="tf-btn" data-qa-cancel>取消</button>
      </span>
    </div>`;
  }

  function itemRowHtml(i) {
    if (i.id === editId) {
      return `<div class="tf-item-row editing" data-id="${i.id}">
        <input class="tf-edit-name" type="text" value="${esc(i.name)}" placeholder="名稱">
        <input class="tf-edit-qty" type="text" value="${esc(i.qty || "")}" placeholder="數量">
        <input class="tf-edit-note" type="text" value="${esc(i.note || "")}" placeholder="備註">
        <select class="tf-edit-cat">${doc.categories.map(c => `<option value="${esc(c)}"${c === i.category ? " selected" : ""}>${esc(c)}</option>`).join("")}</select>
        <span class="tf-edit-ops">
          <button type="button" class="tf-btn primary mini" data-edit-save="${i.id}">儲存</button>
          <button type="button" class="tf-btn mini" data-edit-cancel>取消</button>
        </span>
      </div>`;
    }
    return `<div class="tf-item-row${i.done ? " done" : ""}" data-id="${i.id}">
      <span class="tf-drag-handle" data-drag="${i.id}" title="拖曳排序／換分類">⠿</span>
      <label class="tf-check"><input type="checkbox" data-toggle="${i.id}" ${i.done ? "checked" : ""}></label>
      <div class="tf-item-main">
        <span class="tf-item-name">${esc(i.name)}${i.qty ? " ×" + esc(i.qty) : ""}</span>
        ${i.note ? `<span class="tf-item-note">${esc(i.note)}</span>` : ""}
      </div>
      <button type="button" class="tf-btn mini icon" data-edit="${i.id}" title="編輯">✏️</button>
      <button type="button" class="tf-btn mini icon danger" data-del="${i.id}" title="刪除">🗑</button>
    </div>`;
  }

  function bindDetailsToggle(root) {
    root.querySelectorAll("details.tf-cat-card").forEach(d => {
      d.addEventListener("toggle", () => { expandedSet[d.dataset.cat] = d.open; });
    });
    const mgmt = root.querySelector("details.tf-mgmt");
    if (mgmt) mgmt.addEventListener("toggle", () => { mgmtOpen = mgmt.open; });
  }

  // ---------- click delegation ----------
  function onRootClick(e) {
    const t = e.target;
    const hit = sel => t.closest(sel);

    // 分類管理：新增分類
    if (hit("[data-mgmt-add]")) {
      const inp = document.getElementById("mgmt-newcat");
      const v = inp ? inp.value.trim() : "";
      if (!v) { alert("請輸入分類名稱"); return; }
      if (doc.categories.indexOf(v) > -1) { alert("已有相同分類"); return; }
      doc.categories.push(v);
      persist().then(() => render());
      return;
    }
    // 分類排序
    let b = hit("[data-cat-up]");
    if (b) { swapCat(b.dataset.catUp, -1); return; }
    b = hit("[data-cat-down]");
    if (b) { swapCat(b.dataset.catDown, 1); return; }
    // 分類改名
    b = hit("[data-rename]");
    if (b) { renaming = b.dataset.rename; render(); focusRename(); return; }
    b = hit("[data-rename-cancel]");
    if (b) { renaming = null; render(); return; }
    b = hit("[data-rename-save]");
    if (b) { saveRename(b.dataset.renameSave); return; }
    // 分類刪除（Q1：連同項目一併刪，confirm 取消/確認）
    b = hit("[data-cat-del]");
    if (b) { delCategory(b.dataset.catDel); return; }

    // 卡片＋：展開卡片＋快速新增表單
    b = hit("[data-add]");
    if (b) {
      e.preventDefault(); e.stopPropagation();
      const c = b.dataset.add;
      expandedSet[c] = true;
      quickAddCat = (quickAddCat === c) ? null : c;
      render().then(() => { const inp = document.getElementById("qa-name"); if (inp) inp.focus(); });
      return;
    }
    // 快速新增
    b = hit("[data-qa-save]");
    if (b) { saveQuickAdd(b.dataset.qaSave); return; }
    b = hit("[data-qa-cancel]");
    if (b) { quickAddCat = null; render(); return; }

    // 項目編輯
    b = hit("[data-edit]");
    if (b) { editId = b.dataset.edit; render().then(() => { const inp = document.querySelector(".tf-edit-name"); if (inp) inp.focus(); }); return; }
    b = hit("[data-edit-cancel]");
    if (b) { editId = null; render(); return; }
    b = hit("[data-edit-save]");
    if (b) { saveEdit(b.dataset.editSave); return; }
    // 項目刪除
    b = hit("[data-del]");
    if (b) {
      if (!confirm("刪除這個項目？")) return;
      doc.items = doc.items.filter(x => x.id !== b.dataset.del);
      persist().then(() => render());
      return;
    }
  }

  function onRootChange(e) {
    const cb = e.target.closest("[data-toggle]");
    if (!cb) return;
    const it = doc.items.find(x => x.id === cb.dataset.toggle);
    if (it) { it.done = cb.checked; persist().then(() => render()); }
  }

  function onRootKeydown(e) {
    if (e.key !== "Enter") return;
    if (e.target.id === "mgmt-newcat") { e.preventDefault(); const btn = document.querySelector("[data-mgmt-add]"); if (btn) btn.click(); return; }
    if (e.target.id === "mgmt-rename-input") { e.preventDefault(); const inp = document.getElementById("mgmt-rename-input"); if (inp && renaming) saveRename(renaming, inp.value); return; }
    if (e.target.id === "qa-name") { e.preventDefault(); const btn = document.querySelector("[data-qa-save]"); if (btn) btn.click(); return; }
  }

  function focusRename() {
    const inp = document.getElementById("mgmt-rename-input");
    if (inp) { inp.focus(); inp.select(); }
  }

  function swapCat(c, dir) {
    const pos = doc.categories.indexOf(c);
    const t = pos + dir;
    if (pos < 0 || t < 0 || t >= doc.categories.length) return;
    const tmp = doc.categories[pos]; doc.categories[pos] = doc.categories[t]; doc.categories[t] = tmp;
    persist().then(() => render());
  }

  function saveRename(old, val) {
    const inp = document.getElementById("mgmt-rename-input");
    const next = (val != null ? val : (inp ? inp.value : "")).trim();
    if (!next) { alert("分類名稱不可空白"); return; }
    if (next !== old) {
      if (doc.categories.indexOf(next) > -1) { alert("已有相同分類"); return; }
      const pos = doc.categories.indexOf(old);
      if (pos > -1) doc.categories[pos] = next;
      doc.items.forEach(i => { if (i.category === old) i.category = next; });
      if (quickAddCat === old) quickAddCat = next;
      if (expandedSet[old] != null) { expandedSet[next] = expandedSet[old]; delete expandedSet[old]; }
    }
    renaming = null;
    persist().then(() => render());
  }

  function delCategory(c) {
    if (doc.categories.length === 1) { alert("至少需要保留一個分類"); return; }
    const n = catItems(c).length;
    const msg = n ? `刪除分類「${c}」，連同裡面 ${n} 個項目一併刪除？` : `刪除分類「${c}」？`;
    if (!confirm(msg)) return;
    doc.categories = doc.categories.filter(x => x !== c);
    doc.items = doc.items.filter(i => i.category !== c);
    if (quickAddCat === c) quickAddCat = null;
    delete expandedSet[c];
    persist().then(() => render());
  }

  function saveQuickAdd(c) {
    const name = (document.getElementById("qa-name") || {}).value;
    if (!name || !name.trim()) { alert("請輸入項目名稱"); return; }
    const qty = (document.getElementById("qa-qty") || {}).value || "";
    const note = (document.getElementById("qa-note") || {}).value || "";
    doc.items.push({ id: genId(), name: name.trim(), category: c, qty: qty.trim(), note: note.trim(), done: false, createdAt: new Date().toISOString() });
    persist().then(() => render().then(() => { const inp = document.getElementById("qa-name"); if (inp) inp.focus(); }));
  }

  function saveEdit(id) {
    const it = doc.items.find(x => x.id === id);
    if (!it) return;
    const name = (document.querySelector(".tf-edit-name") || {}).value;
    if (!name || !name.trim()) { alert("請輸入項目名稱"); return; }
    it.name = name.trim();
    it.qty = ((document.querySelector(".tf-edit-qty") || {}).value || "").trim();
    it.note = ((document.querySelector(".tf-edit-note") || {}).value || "").trim();
    const catSel = document.querySelector(".tf-edit-cat");
    if (catSel) it.category = catSel.value;
    editId = null;
    persist().then(() => render());
  }

  // ---------- drag & drop（Q5：按住 ⠿ 把手才拖） ----------
  function onRootPointerDown(e) {
    const h = e.target.closest("[data-drag]");
    if (!h || drag) return;
    if (e.button !== undefined && e.button !== 0) return;
    const it = doc.items.find(x => x.id === h.dataset.drag);
    if (!it) return;
    e.preventDefault();
    drag = { id: it.id, fromCat: it.category, ghost: null, target: null, moved: false, startX: e.clientX, startY: e.clientY };
    document.addEventListener("pointermove", onDragMove);
    document.addEventListener("pointerup", onDragUp);
    document.addEventListener("pointercancel", onDragCancel);
  }

  function clearDropHints() {
    document.querySelectorAll(".drop-above, .drop-below, .drop-into").forEach(el => el.classList.remove("drop-above", "drop-below", "drop-into"));
  }

  function onDragMove(e) {
    if (!drag) return;
    if (!drag.ghost) {
      if (Math.abs(e.clientY - drag.startY) < 4 && Math.abs(e.clientX - drag.startX) < 4) return;
      drag.moved = true;
      const it = doc.items.find(x => x.id === drag.id);
      const g = document.createElement("div");
      g.className = "tf-drag-ghost";
      g.textContent = it ? it.name : "";
      document.body.appendChild(g);
      drag.ghost = g;
      document.body.classList.add("tf-dragging");
    }
    e.preventDefault();
    drag.ghost.style.left = e.clientX + "px";
    drag.ghost.style.top = e.clientY + "px";
    // 邊緣自動捲動
    const M = 60;
    if (e.clientY < M) window.scrollBy(0, -14);
    else if (e.clientY > window.innerHeight - M) window.scrollBy(0, 14);
    // 落點判定
    clearDropHints();
    const el = document.elementFromPoint(e.clientX, e.clientY);
    if (!el) { drag.target = null; return; }
    const row = el.closest(".tf-item-row:not(.editing)");
    const card = el.closest(".tf-cat-card");
    if (row && row.dataset.id !== drag.id) {
      const r = row.getBoundingClientRect();
      const after = e.clientY > r.top + r.height / 2;
      row.classList.add(after ? "drop-below" : "drop-above");
      const rc = row.closest(".tf-cat-card");
      drag.target = { cat: rc ? rc.dataset.cat : drag.fromCat, id: row.dataset.id, after: after };
    } else if (card) {
      card.classList.add("drop-into");
      drag.target = { cat: card.dataset.cat, id: null, after: true };
    } else {
      drag.target = null;
    }
  }

  function endDragListeners() {
    document.removeEventListener("pointermove", onDragMove);
    document.removeEventListener("pointerup", onDragUp);
    document.removeEventListener("pointercancel", onDragCancel);
  }

  function onDragCancel() {
    if (!drag) return;
    if (drag.ghost) drag.ghost.remove();
    document.body.classList.remove("tf-dragging");
    clearDropHints();
    drag = null;
    endDragListeners();
  }

  function onDragUp() {
    if (!drag) return;
    const d = drag;
    if (d.ghost) d.ghost.remove();
    document.body.classList.remove("tf-dragging");
    clearDropHints();
    drag = null;
    endDragListeners();
    const t = d.target;
    if (!t || !d.moved) return;
    const item = doc.items.find(x => x.id === d.id);
    if (!item) return;
    const from = doc.items.indexOf(item);
    doc.items.splice(from, 1);
    item.category = t.cat;
    let insertAt;
    if (t.id) {
      const ti = doc.items.findIndex(x => x.id === t.id);
      insertAt = t.after ? ti + 1 : ti;
    } else {
      let last = -1;
      doc.items.forEach((x, i) => { if (x.category === t.cat) last = i; });
      insertAt = last + 1;
    }
    doc.items.splice(insertAt, 0, item);
    expandedSet[t.cat] = true;
    if (d.fromCat !== t.cat) expandedSet[d.fromCat] = true;
    persist().then(() => render());
  }

  return { render: render };
})();