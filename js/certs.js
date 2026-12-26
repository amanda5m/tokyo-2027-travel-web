// 憑證集中區（v0.9.27）：per-person 文件；圖片上傳（canvas 壓縮 Base64）或外部連結＋分類篩選＋預覽
window.TFViews = window.TFViews || {};
window.TFViews.certs = (function () {
  const DEF_CATS = ["機票／登機證", "交通票券", "住宿訂單", "景點門票", "保險／簽證", "其他"];
  let doc = null;
  let filterCat = "all";
  let editId = null;
  let pendingFile = null; // { kind, data } 表單暫存的上傳結果
  function docId() { return window.TFSync.docId("certs", window.TF_PERSON || "A"); }
  function esc(s) { return window.TFUI.esc(s); }
  function blank() { return { categories: DEF_CATS.slice(), items: [] }; }

  function compressImage(file) {
    return new Promise(function (resolve, reject) {
      const fr = new FileReader();
      fr.onload = function () {
        const img = new Image();
        img.onload = function () {
          const MAX = 1280;
          let w = img.width, h = img.height;
          if (w > MAX) { h = Math.round(h * MAX / w); w = MAX; }
          const cv = document.createElement("canvas");
          cv.width = w; cv.height = h;
          cv.getContext("2d").drawImage(img, 0, 0, w, h);
          resolve(cv.toDataURL("image/jpeg", 0.72));
        };
        img.onerror = function () { reject(new Error("圖片解析失敗")); };
        img.src = fr.result;
      };
      fr.onerror = function () { reject(new Error("檔案讀取失敗")); };
      fr.readAsDataURL(file);
    });
  }
  function fileToDataUrl(file) {
    return new Promise(function (resolve, reject) {
      const fr = new FileReader();
      fr.onload = function () { resolve(fr.result); };
      fr.onerror = function () { reject(new Error("檔案讀取失敗")); };
      fr.readAsDataURL(file);
    });
  }
  function dataUrlToBlobUrl(dataUrl) {
    const parts = dataUrl.split(",");
    const mime = (parts[0].match(/data:([^;]+)/) || [])[1] || "application/octet-stream";
    const bin = atob(parts[1]);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return URL.createObjectURL(new Blob([arr], { type: mime }));
  }

  async function render() {
    const root0 = document.getElementById("certs-root");
    if (root0) root0.innerHTML = '<div class="tf-empty">載入中…</div>';
    doc = await window.TFSync.pull(docId()) || blank();
    if (!doc.categories) doc.categories = DEF_CATS.slice();
    if (!doc.items) doc.items = [];
    const root = document.getElementById("certs-root");
    if (!root) return;
    const cats = doc.categories;
    root.innerHTML = `
      <div class="tf-filter-row">
        <label>分類篩選<select id="certs-filter">
          <option value="all">全部</option>
          ${cats.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join("")}
        </select></label>
        <span class="tf-filter-count">共 ${doc.items.filter(i => filterCat === "all" || i.category === filterCat).length} 張</span>
      </div>
      <form id="certs-form" class="tf-form">
        <div class="tf-form-row">
          <label>標題<input id="certs-title" type="text" required></label>
          <label>分類<select id="certs-category">${cats.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join("")}</select></label>
        </div>
        <div class="tf-form-row">
          <label>自訂新分類<input id="certs-newcat" type="text" placeholder="填了就新增分類"></label>
          <label>備註（訂單編號／PIN）<input id="certs-note" type="text"></label>
          <label>有效／使用日期<input id="certs-valid" type="date"></label>
        </div>
        <div class="tf-form-row">
          <label>外部連結 URL<input id="certs-url" type="url" placeholder="https://…"></label>
          <label>或上傳圖片／PDF<input id="certs-file" type="file" accept="image/*,.pdf"></label>
        </div>
        <p class="tf-form-hint" id="certs-file-hint"></p>
        <div class="tf-form-row">
          <button type="submit" id="certs-submit" class="tf-btn primary">新增憑證</button>
          <button type="button" id="certs-cancel" class="tf-btn" hidden>取消編輯</button>
        </div>
      </form>
      <div id="certs-list" class="tf-cert-grid"></div>`;
    const fileInput = root.querySelector("#certs-file");
    const hint = root.querySelector("#certs-file-hint");
    fileInput.addEventListener("change", async function () {
      const f = fileInput.files && fileInput.files[0];
      pendingFile = null; hint.textContent = "";
      if (!f) return;
      try {
        if (/^image\//.test(f.type)) {
          pendingFile = { kind: "image", data: await compressImage(f) };
          hint.textContent = "已壓縮圖片：" + Math.round(pendingFile.data.length / 1024) + " KB";
        } else {
          pendingFile = { kind: "pdf", data: await fileToDataUrl(f) };
          hint.textContent = "已載入 PDF：" + Math.round(pendingFile.data.length / 1024) + " KB（大檔建議改走 URL）";
        }
      } catch (e) { hint.textContent = e.message; }
    });
    function resetForm() {
      editId = null; pendingFile = null;
      ["#certs-title", "#certs-newcat", "#certs-note", "#certs-valid", "#certs-url"].forEach(s => { root.querySelector(s).value = ""; });
      fileInput.value = ""; hint.textContent = "";
      root.querySelector("#certs-cancel").hidden = true;
      root.querySelector("#certs-submit").textContent = "新增憑證";
    }
    root.querySelector("#certs-cancel").addEventListener("click", resetForm);
    root.querySelector("#certs-filter").value = filterCat;
    root.querySelector("#certs-filter").addEventListener("change", function (e) { filterCat = e.target.value; render(); });
    root.querySelector("#certs-form").addEventListener("submit", async function (e) {
      e.preventDefault();
      const title = root.querySelector("#certs-title").value.trim();
      if (!title) return;
      let category = root.querySelector("#certs-category").value;
      const newcat = root.querySelector("#certs-newcat").value.trim();
      if (newcat) { category = newcat; if (doc.categories.indexOf(newcat) < 0) doc.categories.push(newcat); }
      const url = root.querySelector("#certs-url").value.trim();
      const prev = editId ? doc.items.find(x => x.id === editId) : null;
      const item = {
        id: editId || ("C" + Date.now() + Math.random().toString(36).slice(2, 6)),
        title: title, category: category,
        note: root.querySelector("#certs-note").value.trim(),
        validDate: root.querySelector("#certs-valid").value || null,
        kind: pendingFile ? pendingFile.kind : (url ? "url" : ((prev && prev.kind) || "url")),
        url: pendingFile ? null : (url || ((prev && prev.kind === "url") ? prev.url : null)),
        imgB64: pendingFile ? pendingFile.data : ((prev && prev.imgB64) || null),
        done: prev ? prev.done : false,
        createdAt: prev ? (prev.createdAt || new Date().toISOString()) : new Date().toISOString()
      };
      if (!item.url && !item.imgB64) { alert("請填外部連結或上傳檔案"); return; }
      if (editId) { const i = doc.items.findIndex(x => x.id === editId); if (i > -1) doc.items[i] = item; }
      else doc.items.push(item);
      await window.TFSync.push(docId(), doc);
      resetForm();
      render();
    });
    const list = root.querySelector("#certs-list");
    const visible = doc.items.filter(i => filterCat === "all" || i.category === filterCat)
      .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
    if (!visible.length) { list.innerHTML = '<div class="tf-empty">還沒有憑證</div>'; return; }
    list.innerHTML = visible.map(i => `
      <div class="tf-cert-card${i.done ? " done" : ""}" data-view-cert="${i.id}">
        <div class="tf-cert-thumb">${i.kind === "image" && i.imgB64 ? `<img src="${i.imgB64}" alt="${esc(i.title)}" loading="lazy">` : `<span class="tf-cert-kind">${i.kind === "pdf" ? "📄 PDF" : "🔗 連結"}</span>`}</div>
        <div class="tf-cert-body">
          <div class="tf-cert-title">${esc(i.title)} <span class="tf-cert-cat">${esc(i.category)}</span></div>
          ${i.note ? `<div class="tf-cert-note">${esc(i.note)}</div>` : ""}
          ${i.validDate ? `<div class="tf-cert-date">有效／使用：${esc(i.validDate)}</div>` : ""}
          <label class="tf-check"><input type="checkbox" data-cert-done="${i.id}" ${i.done ? "checked" : ""}> 已確認／已使用／已列印</label>
        </div>
        <div class="tf-cert-ops">
          <button type="button" class="tf-btn" data-cert-edit="${i.id}">編輯</button>
          <button type="button" class="tf-btn danger" data-cert-del="${i.id}">刪除</button>
        </div>
      </div>`).join("");
    list.addEventListener("click", async function (e) {
      const edit = e.target.closest("[data-cert-edit]");
      if (edit) {
        const it = doc.items.find(x => x.id === edit.dataset.certEdit);
        if (!it) return;
        editId = it.id;
        root.querySelector("#certs-title").value = it.title;
        root.querySelector("#certs-category").value = doc.categories.indexOf(it.category) > -1 ? it.category : doc.categories[doc.categories.length - 1];
        root.querySelector("#certs-note").value = it.note || "";
        root.querySelector("#certs-valid").value = it.validDate || "";
        root.querySelector("#certs-url").value = (it.kind === "url" && it.url) ? it.url : "";
        root.querySelector("#certs-cancel").hidden = false;
        root.querySelector("#certs-submit").textContent = "儲存修改";
        hint.textContent = it.imgB64 ? "（既有圖片-upload 檔可覆蓋）" : "";
        root.querySelector("#certs-title").focus();
        return;
      }
      const del = e.target.closest("[data-cert-del]");
      if (del) {
        if (!confirm("刪除這張憑證？")) return;
        doc.items = doc.items.filter(x => x.id !== del.dataset.certDel);
        await window.TFSync.push(docId(), doc);
        render();
        return;
      }
      const cb = e.target.closest("[data-cert-done]");
      if (cb) return; // change 事件處理
      const card = e.target.closest("[data-view-cert]");
      if (card && !e.target.closest("label")) {
        const it = doc.items.find(x => x.id === card.dataset.viewCert);
        if (!it) return;
        if (it.kind === "image" && it.imgB64) previewImage(it.title, it.imgB64);
        else if (it.kind === "pdf" && it.imgB64) window.open(dataUrlToBlobUrl(it.imgB64), "_blank");
        else if (it.url) window.open(it.url, "_blank", "noopener");
      }
    });
    list.querySelectorAll("[data-cert-done]").forEach(cb => cb.addEventListener("change", async function (e) {
      const it = doc.items.find(x => x.id === e.target.dataset.certDone);
      if (it) { it.done = e.target.checked; await window.TFSync.push(docId(), doc); render(); }
    }));
  }

  function previewImage(title, src) {
    let ov = document.getElementById("tf-cert-overlay");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "tf-cert-overlay";
      ov.className = "tf-cert-overlay";
      document.body.appendChild(ov);
      ov.addEventListener("click", function (e) { if (e.target === ov || e.target.closest(".tf-cert-close")) ov.classList.remove("open"); });
    }
    ov.innerHTML = `<div class="tf-cert-modal"><button class="tf-cert-close" type="button">✕ 關閉</button>
      <h4 class="modal-title">🎫 ${esc(title)}</h4><img class="tf-cert-modal-img" src="${src}" alt="${esc(title)}"></div>`;
    ov.classList.add("open");
  }
  return { render: render };
})();