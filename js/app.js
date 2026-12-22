// 東京・富士 12 日 - 渲染與互動（v0.7）
// 功能：Day 渲染、Day7↔8 對調、全域雨備切換、飯店訂單展開、折價券 modal、行前筆記
(function () {
  "use strict";

  const LS_KEY = "tokyo2027_state";

  // ---------- State ----------
  let state = {
    swapped: false,
    rainMode: false
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state.swapped = !!parsed.swapped;
        state.rainMode = !!parsed.rainMode;
      }
    } catch (e) { /* ignore */ }
  }

  function saveState() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(state));
    } catch (e) { /* ignore */ }
  }

  // ---------- Helpers ----------
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function mapUrl(query) {
    if (!query) return "";
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
  }

  const TYPE_LABEL = {
    flight: "航班", transport: "交通", hotel: "住宿", meal: "餐飲",
    ticket: "門票", shop: "購物", sight: "景點", bike: "腳踏車", bus: "巴士"
  };
  const TYPE_CLASS = {
    flight: "badge-flight", transport: "badge-transport", hotel: "badge-hotel", meal: "badge-meal",
    ticket: "badge-ticket", shop: "badge-shop", sight: "badge-sight", bike: "badge-bike", bus: "badge-bus"
  };

  // ---------- Day card rendering ----------
  function getItemHtml(item) {
    const badge = item.type ? `<span class="badge ${TYPE_CLASS[item.type] || "badge-sight"}">${esc(TYPE_LABEL[item.type] || item.type)}</span>` : "";
    const stay = item.stay ? `<span class="stay">停留 ${esc(item.stay)}</span>` : "";
    const moved = item.moved ? `<span class="moved-tag">自 Day 11 移入</span>` : "";
    const ticket = item.ticket ? `<span class="ticket-tag">需門票</span>` : "";
    const note = item.note ? `<span class="note">${esc(item.note)}</span>` : "";
    const mapLink = item.map ? `<a class="map-link" href="${mapUrl(item.map)}" target="_blank" rel="noopener">📍 地圖</a>` : "";

    // 全域雨備模式：顯示雨備替代
    if (state.rainMode && item.rainAlt) {
      return `
        <div class="tl-item rain-active">
          <span class="tl-time">${esc(item.time)}</span>
          <span class="tl-place">
            <span class="rain-swap">☔ ${esc(item.name)}</span>
            <span class="note">雨備 → ${esc(item.rainAlt.name)}（${esc(item.rainAlt.note || "")}）</span>
            ${badge}
          </span>
        </div>`;
    }

    return `
      <div class="tl-item">
        <span class="tl-time">${esc(item.time)}</span>
        <span class="tl-place">
          ${esc(item.name)} ${badge}${ticket}${moved}${stay}
          ${note}
          ${mapLink}
        </span>
      </div>`;
  }

  function bikeHtml() {
    const rows = TRIP_DATA.bikeShops.map(s => `
      <tr class="${s.rec ? "bike-rec" : ""}">
        <td>${esc(s.name)}${s.rec ? ' <span class="rec-tag">建議</span>' : ""}</td>
        <td>${esc(s.loc)}</td>
        <td>${esc(s.price)}</td>
        <td>${esc(s.hours)}</td>
        <td>${esc(s.note)}</td>
      </tr>`).join("");
    const routes = TRIP_DATA.bikeRoutes.map(r => `<p>${esc(r)}</p>`).join("");
    return `
      <details class="bike-collapse">
        <summary>🚲 河口湖腳踏車資訊（租車店・路線・太冷／下雨替代）</summary>
        <div class="bike-inner">
          <table class="bike-table">
            <thead><tr><th>店</th><th>位置</th><th>過夜價</th><th>營業時間</th><th>評語</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
          <div class="bike-routes">
            <h4>🚲 騎車路線</h4>
            ${routes}
            <h4>🥶 太冷／下雨替代方案</h4>
            <p>${esc(TRIP_DATA.bikeColdAlt)}</p>
          </div>
        </div>
      </details>`;
  }

  function renderDayCard(day, dayNum) {
    const itemsHtml = day.items.map(it => getItemHtml(it)).join("");

    const flightHtml = day.flight
      ? `<div class="flight-box"><div class="flight-row"><span class="flight-code">${esc(day.flight.split(" ")[0])}</span><span class="flight-route">${esc(day.flight.slice(day.flight.indexOf(" ") + 1))}</span></div></div>`
      : "";
    const hotelNote = day.hotelNote ? `<div class="hotel-move">🧳 ${esc(day.hotelNote)}</div>` : "";
    const metroPass = day.metroPass ? `<div class="metro-pass">🎫 ${esc(day.metroPass)}</div>` : "";
    const notesHtml = (day.notes && day.notes.length)
      ? `<div class="day-notes">${day.notes.map(n => `<div>· ${esc(n)}</div>`).join("")}</div>`
      : "";
    const swapBtn = day.swapGroup
      ? `<button class="swap-toggle ${state.swapped ? "on" : ""}" data-swap="ab" type="button">⇄ 對調 Day 7↔8：${state.swapped ? "已對調" : "未對調"}</button>`
      : "";
    const bike = day.bikeSection ? bikeHtml() : "";

    return `
      <div class="day-card" id="${day.id}">
        <div class="day-number">
          <span class="day-label">Day</span>
          <span class="day-num">${dayNum}</span>
          <span class="day-date">${esc(day.date)}</span>
          <span class="day-week">${esc(day.weekday)}</span>
        </div>
        <div class="day-content">
          <h3>${esc(day.title)}</h3>
          <div class="day-meta">
            <span class="area">${esc(day.area)}</span>
            ${day.hotel ? `<span class="hotel-tag">🏨 ${esc(day.hotel)}</span>` : ""}
          </div>
          ${flightHtml}${hotelNote}${metroPass}${swapBtn}${bike}
          <div class="timeline">${itemsHtml}</div>
          ${notesHtml}
        </div>
      </div>`;
  }

  // ---------- Actions ----------
  function doSwap() {
    state.swapped = !state.swapped;
    saveState();
    renderAll();
  }

  function doRainToggle() {
    state.rainMode = !state.rainMode;
    saveState();
    renderAll();
  }

  // ---------- Sections ----------
  function renderNav() {
    const btns = TRIP_DATA.days.map((d, i) =>
      `<button class="nav-btn" data-target="${d.id}" type="button"><span class="nav-day">Day ${i + 1}</span><span class="nav-date">${esc(d.date)}</span></button>`
    ).join("");
    document.getElementById("day-nav").innerHTML = btns;
  }

  function renderDays() {
    const container = document.getElementById("days-container");
    const days = TRIP_DATA.days.map(d => Object.assign({}, d, { items: d.items.slice() }));

    // Day 7 <-> Day 8 對調（內容互換，日期／標題不动）
    if (state.swapped) {
      const i7 = days.findIndex(d => d.swapGroup === "ab" && d.date === "02/20");
      const i8 = days.findIndex(d => d.swapGroup === "ab" && d.date === "02/21");
      if (i7 !== -1 && i8 !== -1) {
        const tmp = days[i7].items;
        days[i7].items = days[i8].items;
        days[i8].items = tmp;
      }
    }
    container.innerHTML = days.map((d, i) => renderDayCard(d, i + 1)).join("");
  }

  function renderHotels() {
    const rows = TRIP_DATA.hotels.map((h, i) => `
      <tr class="hotel-row ${h.status === "預設（可改）" ? "hotel-tbd" : ""}">
        <td>${esc(h.night)}</td>
        <td>${esc(h.name)}</td>
        <td>${esc(h.area)}</td>
        <td>${h.nights} 晚</td>
        <td>${esc(h.status)}</td>
        <td><button class="hotel-detail-btn" data-h="${i}" type="button">訂單 ▾</button></td>
      </tr>
      <tr class="hotel-detail-row" id="hotel-detail-${i}" hidden>
        <td colspan="6">
          <div class="hotel-detail-grid">
            <span>預訂確認碼：<strong>${esc(h.ref || "—")}</strong></span>
            <span>PIN 碼：<strong>${esc(h.pin || "—")}</strong></span>
            <span>入住／退房：${esc(h.checkin || "—")}</span>
            <span>價格：¥${esc(h.priceJpy || "—")}／TWD ${esc(h.priceTwd || "—")}</span>
          </div>
        </td>
      </tr>`).join("");
    document.getElementById("hotel-table").innerHTML = `
      <table class="hotel-table">
        <thead><tr><th>晚</th><th>飯店</th><th>位置</th><th>晚數</th><th>狀態</th><th></th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <p class="hotel-hint">點「訂單 ▾」看預訂確認碼／PIN／入住時間／價格</p>`;
  }

  function renderNotes() {
    const n = TRIP_DATA.notes;
    const travelers = n.travelers.map(t => `
      <div class="note-traveler">
        <strong>${esc(t.name)}</strong>（${esc(t.booking)}）
        <span class="note-sub">发音 ${esc(t.read)}・${esc(t.baggage)}</span>
      </div>`).join("");
    const status = n.bookingStatus.map(b => `
      <div class="note-status-row">
        <span class="note-status-icon ${b.done ? "done" : ""}">${b.done ? "✅" : "⬜"}</span>
        <span>${esc(b.item)}${b.note ? `<span class="note-sub">（${esc(b.note)}）</span>` : ""}</span>
      </div>`).join("");
    const packing = n.packing.map(g => `
      <details class="pack-group">
        <summary>${esc(g.group)}（${g.items.length}）</summary>
        <div class="pack-items">${g.items.map(x => `<span>· ${esc(x)}</span>`).join("")}</div>
      </details>`).join("");
    document.getElementById("notes-content").innerHTML = `
      <div class="notes-grid">
        <div class="note-card">
          <h4>✈️ 航班訂位</h4>
          <div class="note-kv"><span>訂位代號（PNR）</span><strong>${esc(n.flight.pnr)}</strong></div>
          <div class="note-kv"><span>狀態</span><strong>${esc(n.flight.status)}</strong></div>
          <div class="note-kv"><span>金額</span><strong>${esc(n.flight.price)}</strong></div>
          <div class="note-kv"><span>付款</span><strong>${esc(n.flight.payment)}</strong></div>
          <div class="note-img-btns">
            <button class="note-img-btn" data-img="${esc(n.flight.img1)}" type="button">🖼 訂票確認圖 1</button>
            <button class="note-img-btn" data-img="${esc(n.flight.img2)}" type="button">🖼 訂票確認圖 2</button>
          </div>
        </div>
        <div class="note-card">
          <h4>👥 旅客</h4>
          ${travelers}
        </div>
        <div class="note-card">
          <h4>📋 訂票／行前狀態</h4>
          ${status}
        </div>
        <div class="note-card">
          <h4>🎒 行李清單</h4>
          ${packing}
          <p class="note-sub">退稅：<a href="${esc(n.taxRefund.url)}" target="_blank" rel="noopener">${esc(n.taxRefund.label)} ↗</a></p>
        </div>
      </div>
      <p class="note-source">笔记來源：<a href="${esc(TRIP_DATA.meta.notionUrl)}" target="_blank" rel="noopener">Notion 規劃頁 ↗</a>（2026-12-22 擷取；更新請改 js/data.js）</p>`;
  }

  function renderCoupons() {
    const chips = TRIP_DATA.coupons.map((c, i) => `
      <button class="coupon-chip" data-c="${i}" type="button">
        <span class="coupon-name">${esc(c.name)}</span>
        <span class="coupon-disc">${esc(c.discount)}</span>
      </button>`).join("");
    document.getElementById("coupons-content").innerHTML = `
      <div class="coupon-list">${chips}</div>
      <p class="coupon-source">資料來源：<a href="${esc(TRIP_DATA.couponSourceUrl)}" target="_blank" rel="noopener">Funliday 日本折價券 ↗</a>・點折價券看原始折價券頁面圖片</p>`;
  }

  function renderHero() {
    const m = TRIP_DATA.meta;
    document.getElementById("hero-title").innerHTML = `${esc(m.title)}<span>${esc(m.subtitle)}</span>`;
    document.getElementById("hero-dates").textContent = m.dates;
    document.getElementById("hero-tags").innerHTML = m.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("");
  }

  function updateRainBtn() {
    const b = document.getElementById("rain-toggle-global");
    if (!b) return;
    b.textContent = "☔ 雨備模式：" + (state.rainMode ? "開" : "關");
    b.classList.toggle("on", state.rainMode);
  }

  // ---------- Modal ----------
  function showModal(html) {
    let ov = document.getElementById("modal-overlay");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "modal-overlay";
      ov.className = "modal-overlay";
      ov.innerHTML = `<div class="modal-box"><button class="modal-close" type="button">✕ 關閉</button><div class="modal-body"></div></div>`;
      document.body.appendChild(ov);
      ov.addEventListener("click", function (e) {
        if (e.target === ov || e.target.closest(".modal-close")) ov.classList.remove("open");
      });
    }
    ov.querySelector(".modal-body").innerHTML = html;
    ov.classList.add("open");
  }

  function openCouponModal(idx) {
    const c = TRIP_DATA.coupons[idx];
    if (!c) return;
    showModal(`
      <h4 class="modal-title">🎟 ${esc(c.name)} — ${esc(c.discount)}</h4>
      <img class="modal-img" src="img/coupons/coupons-p${c.page}.png" alt="折價券頁面 p${c.page}">
      <p class="modal-link"><a href="${esc(TRIP_DATA.couponSourceUrl)}" target="_blank" rel="noopener">開啟 Funliday 折價券頁面 ↗</a></p>`);
  }

  function openFlightModal(src) {
    showModal(`<h4 class="modal-title">✈️ 訂票確認</h4><img class="modal-img" src="${esc(src)}" alt="訂票確認圖">`);
  }

  // ---------- Events ----------
  function bindEvents() {
    document.getElementById("day-nav").addEventListener("click", function (e) {
      const btn = e.target.closest(".nav-btn");
      if (!btn) return;
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      const navH = document.getElementById("day-nav").offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navH - 12;
      window.scrollTo({ top, behavior: "smooth" });
    });

    document.getElementById("days-container").addEventListener("click", function (e) {
      const swap = e.target.closest(".swap-toggle");
      if (swap) { doSwap(); return; }
    });

    document.getElementById("rain-toggle-global").addEventListener("click", function () { doRainToggle(); });

    document.getElementById("hotel-table").addEventListener("click", function (e) {
      const btn = e.target.closest(".hotel-detail-btn");
      if (!btn) return;
      const row = document.getElementById("hotel-detail-" + btn.dataset.h);
      if (row) row.hidden = !row.hidden;
    });

    document.getElementById("coupons-content").addEventListener("click", function (e) {
      const chip = e.target.closest(".coupon-chip");
      if (chip) openCouponModal(parseInt(chip.dataset.c, 10));
    });

    document.getElementById("notes-content").addEventListener("click", function (e) {
      const imgBtn = e.target.closest(".note-img-btn");
      if (imgBtn) openFlightModal(imgBtn.dataset.img);
    });
  }

  // ---------- Init ----------
  function renderAll() {
    renderNav();
    renderDays();
    renderHotels();
    renderNotes();
    renderCoupons();
    updateRainBtn();
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", function () {
    loadState();
    renderHero();
    renderAll();
  });
})();
