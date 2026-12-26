// 東京・富士 12 日 - 渲染與互動（v0.9）
// 功能：Day 渲染、Day7↔8 對調（含標題）、per-day 雨備切換、景點備注欄（收合/編輯/儲存、noteDraft 草稿）、
//       飯店訂單展開、折價券分類卡片（rabbitfunaround 券圖，點圖放大＋領取/說明連結）、nav 折價券 TAB
// 注意：bindEvents 只綁一次（container 事件委派），renderAll 不重綁，避免監聽器疊加
(function () {
  "use strict";

  const LS_KEY = "tokyo2027_state";
  const LS_NOTE_PREFIX = "tnote:";
  const ACCESS_CODE = "fuji2027";

  // ---------- State ----------
  const viewScroll = {}; // v0.9.30 各分頁捲動位置記憶（session 內）
  let state = {
    swapped: false,
    rainDays: {},  // { day1: true, ... } per-day rain mode
    person: null,  // current viewer participant id (A/B/C/D); null = gated
    view: "days"   // v0.9.27 外層分頁：days/ledger/packing/certs
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state.swapped = !!parsed.swapped;
        state.rainDays = (parsed.rainDays && typeof parsed.rainDays === "object") ? parsed.rainDays : {};
        state.person = parsed.person || null;
        if (parsed.view && ["days", "ledger", "packing", "certs"].indexOf(parsed.view) > -1) state.view = parsed.view;
      }
    } catch (e) { /* ignore */ }
  }

  function saveState() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  // ---------- User notes (per attraction; noteDraft = 資料內建草稿) ----------
  let noteUi = { expanded: null, editing: null };

  function getSavedNote(uid) {
    try {
      const v = localStorage.getItem(LS_NOTE_PREFIX + uid);
      return v === null ? null : v;
    } catch (e) { return null; }
  }
  function saveUserNote(uid, text) {
    try { localStorage.setItem(LS_NOTE_PREFIX + uid, text); } catch (e) { /* ignore */ }
  }
  function focusNoteEditor(uid) {
    const ta = document.querySelector('.note-edit[data-uid="' + uid + '"]');
    if (ta) {
      ta.focus();
      try { const len = ta.value.length; ta.setSelectionRange(len, len); } catch (e) { /* ignore */ }
    }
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
    ticket: "門票", shop: "購物", sight: "景點", bike: "腳踏車", bus: "巴士",
    free: "自由行"
  };
  const TYPE_CLASS = {
    flight: "badge-flight", transport: "badge-transport", hotel: "badge-hotel", meal: "badge-meal",
    ticket: "badge-ticket", shop: "badge-shop", sight: "badge-sight", bike: "badge-bike", bus: "badge-bus",
    free: "badge-free"
  };

  // stable id per item (swap-proof)
  function assignUids() {
    TRIP_DATA.days.forEach(d => {
      d.items.forEach((it, i) => { it.uid = d.id + "#" + i; });
      if (d.rainItems) d.rainItems.forEach((it, i) => { it.uid = d.id + "#r" + i; });
    });
    (TRIP_DATA.participants || []).forEach(p => {
      Object.keys(p.timeline || {}).forEach(date => {
        p.timeline[date].forEach((it, i) => { it.uid = p.id + "#t" + date + "#" + i; });
      });
    });
  }

  // ---------- Day card rendering ----------
  function getItemHtml(item, dayId) {
    const badge = item.type ? `<span class="badge ${TYPE_CLASS[item.type] || "badge-sight"}">${esc(TYPE_LABEL[item.type] || item.type)}</span>` : "";
    const stay = item.stay ? `<span class="stay">停留 ${esc(item.stay)}</span>` : "";
    const ticket = item.ticket ? `<span class="ticket-tag">需門票</span>` : "";
    const note = item.note ? `<span class="note">${esc(item.note)}</span>` : "";
    const mapLink = item.map && !item.hideUi ? `<a class="map-link" href="${mapUrl(item.map)}" target="_blank" rel="noopener">📍 地圖</a>` : "";

    // 備注欄：有內容預設收合（pill）；編輯中顯示 textarea＋儲存/取消
    const savedNote = getSavedNote(item.uid);
    const noteText = savedNote !== null ? savedNote : (item.noteDraft || "");
    let noteHtml = "";
    if (item.hideUi) {
      // A／B 個人時間軸為固定內容：不顯示地圖／備注按鈕
    } else if (noteUi.editing === item.uid) {
      noteHtml = `
          <textarea class="note-edit" data-uid="${esc(item.uid)}" rows="2" placeholder="輸入備注，編輯完點 💾 儲存">${esc(noteText)}</textarea>
          <button class="note-save-btn" data-uid="${esc(item.uid)}" type="button">💾 儲存</button>
          <button class="note-cancel-btn" data-uid="${esc(item.uid)}" type="button">✕ 取消</button>`;
    } else if (noteText) {
      const expanded = noteUi.expanded === item.uid;
      noteHtml = `<button class="note-pill" data-uid="${esc(item.uid)}" type="button">📝 備注 ${expanded ? "▾" : "▸"}</button>`;
      if (expanded) {
        noteHtml += `
          <span class="user-note-open">
            <span class="user-note-text">${esc(noteText)}</span>
            <button class="note-edit-btn" data-uid="${esc(item.uid)}" type="button">✏️ 編輯</button>
            <button class="note-collapse-btn" data-uid="${esc(item.uid)}" type="button">▾ 收合</button>
          </span>`;
      }
    } else {
      noteHtml = `<button class="note-edit-btn" data-uid="${esc(item.uid)}" type="button">✏️ 備注</button>`;
    }

    // per-day rain mode
    if (state.rainDays[dayId] && item.rainAlt) {
      return `
        <div class="tl-item rain-active">
          <span class="tl-time">${esc(item.time)}</span>
          <span class="tl-place">
            <span class="rain-swap">☔ ${esc(item.name)}</span>
            <span class="note">雨備 → ${esc(item.rainAlt.name)}（${esc(item.rainAlt.note || "")}）</span>
            ${badge}
            ${noteHtml}
          </span>
        </div>`;
    }

    return `
      <div class="tl-item">
        <span class="tl-time">${esc(item.time)}</span>
        <span class="tl-place">
          ${esc(item.name)} ${badge}${ticket}${stay}
          ${note}
          ${mapLink}
          ${noteHtml}
        </span>
      </div>`;
  }

  function bikeHtml(day, rainOn) {
    const rows = TRIP_DATA.bikeShops.map(s => `
      <tr class="${s.rec ? "bike-rec" : ""}">
        <td>${esc(s.name)}${s.rec ? ' <span class="rec-tag">建議</span>' : ""}</td>
        <td>${esc(s.loc)}</td>
        <td>${esc(s.price)}</td>
        <td>${esc(s.hours)}</td>
        <td>${esc(s.note)}</td>
      </tr>`).join("");
    const routes = TRIP_DATA.bikeRoutes.filter(r => !r.day || r.day === day.id).map(r => `
      <div class="bike-route">
        <p class="bike-route-label">${esc(r.label)}</p>
        <p class="bike-route-text">${esc(r.text)}</p>
        <p class="bike-route-dist">📏 ${esc(r.dist)}</p>
        ${r.img ? `<button class="route-img" data-label="${esc(r.label)}" type="button"><img src="${esc(r.img)}" alt="${esc(r.label)}" loading="lazy"></button>` : ""}
      </div>`).join("");
    const rainMaps = (TRIP_DATA.bikeRainMaps || []).filter(r => !r.day || r.day === day.id).map(r => `
      <div class="bike-route">
        <p class="bike-route-label">${esc(r.label)}</p>
        ${r.img ? `<button class="route-img" data-label="${esc(r.label)}" type="button"><img src="${esc(r.img)}" alt="${esc(r.label)}" loading="lazy"></button>` : ""}
      </div>`).join("");
    // 雨備模式切換：關→騎車路線規劃；開→太冷／下雨替代方案（單一顯示）
    const subHtml = rainOn
      ? `<details class="bike-sub-collapse">
              <summary>🥶 太冷／下雨替代方案</summary>
              <p>${esc(TRIP_DATA.bikeColdAlt)}</p>
              ${rainMaps}
            </details>`
      : `<details class="bike-sub-collapse">
              <summary>🚲 騎車路線規劃</summary>
              ${routes}
            </details>`;
    const headLabel = rainOn ? "租車店比較・太冷／下雨替代" : "租車店比較・騎車路線";
    return `
      <details class="bike-collapse" ${day.bikeOpen ? "open" : ""}>
        <summary>🚲 河口湖腳踏車資訊（${headLabel}）</summary>
        <div class="bike-inner">
          <table class="bike-table">
            <thead><tr><th>店</th><th>位置</th><th>過夜價</th><th>營業時間</th><th>評語</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
          <div class="bike-routes">
            ${subHtml}
          </div>
        </div>
      </details>`;
  }

  function presentHtml(day) {
    const present = (TRIP_DATA.participants || []).filter(p => day.date >= p.from && day.date <= p.to);
    if (!present.length) return "";
    return `<div class="day-participants">👥 閃亮登場：${present.map(p => p.iconImg ? `<img class="p-icon-img" src="${esc(p.iconImg)}" alt="${esc(p.name)}" title="${esc(p.name)}">` : `<span class="p-icon" title="${esc(p.name)}">${esc(p.icon || "👥")}</span>`).join(" ")}</div>`;
  }

  function renderDayCard(day, dayNum) {
    const rainOn = !!state.rainDays[day.id];
    const rainPlan = (day.rainItems && day.rainItems.length) ? day.rainItems : null;
    // 個人邊界日過濾： arrival 日只留 >= arrive、departure 日只留 <= depart 的行程
    const person = (TRIP_DATA.participants || []).find(x => x.id === state.person);
    const inWindow = (it) => {
      if (!person) return true;
      if (day.date === person.from && person.arrive) return it.time >= person.arrive;
      if (day.date === person.to && person.depart) return it.time <= person.depart;
      return true;
    };
    // A／B 邊界日改用個人時間軸（機場＋自由行版）
    const personTimeline = person && person.timeline ? person.timeline[day.date] : null;
    const sourceItems = personTimeline ? personTimeline : ((rainOn && rainPlan) ? rainPlan : day.items).filter(inWindow);
    // 騎車資訊收合區錨定在「腳踏車環湖行程」項目下方；雨備開時錨定替代它的巴士／計程車項目（bikeAnchor）
    const bikeBlock = day.bikeSection ? bikeHtml(day, rainOn) : "";
    const itemsHtml = sourceItems.map(it => {
      const h = getItemHtml(it, day.id);
      return (bikeBlock && it.bikeAnchor) ? h + bikeBlock : h;
    }).join("");
    const rainBanner = (rainOn && rainPlan)
      ? `<div class="rain-banner">☔ 雨備模式：已切換為本日雨天行程</div>`
      : "";

    const flightHtml = day.flight
      ? `<div class="flight-box"><div class="flight-row"><span class="flight-code">${esc(day.flight.split(" ")[0])}</span><span class="flight-route">${esc(day.flight.slice(day.flight.indexOf(" ") + 1))}</span></div></div>`
      : "";
    const hotelNote = day.hotelNote ? `<div class="hotel-move">🧳 ${esc(day.hotelNote)}</div>` : "";
    const metroPass = day.metroPass ? `<div class="metro-pass">🎫 ${esc(day.metroPass)}</div>` : "";
    const notesHtml = (day.notes && day.notes.length)
      ? `<div class="day-notes">${day.notes.map(n => `<div>· ${esc(n)}</div>`).join("")}</div>`
      : "";

    // A／B 個人航班：from 日顯示抵達班機、to 日顯示返程班機＋移動備註
    let personFlightStr = "";
    if (person) {
      if (day.date === person.from && person.flightIn) personFlightStr = person.flightIn;
      else if (day.date === person.to && person.flightOut) personFlightStr = person.flightOut;
    }
    const personFlightHtml = personFlightStr
      ? `<div class="flight-box"><div class="flight-row"><span class="flight-code">${esc(personFlightStr.split(" ")[0])}</span><span class="flight-route">${esc(personFlightStr.slice(personFlightStr.indexOf(" ") + 1))}</span></div></div>`
      : "";


    const hasRainPlan = (day.rainItems && day.rainItems.length) || day.items.some(i => i.rainAlt);
    const rainBtn = hasRainPlan
      ? `<button class="rain-toggle ${state.rainDays[day.id] ? "on" : ""}" data-rain="${day.id}" type="button">☔ 雨備模式：${state.rainDays[day.id] ? "開" : "關"}</button>`
      : "";
    const swapBtn = day.swapGroup
      ? `<button class="swap-toggle ${state.swapped ? "on" : ""}" data-swap="ab" type="button">⇄ 對調 Day 7↔8：${state.swapped ? "已對調" : "未對調"}</button>`
      : "";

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
          ${presentHtml(day)}
          ${flightHtml}${personFlightHtml}${hotelNote}${metroPass}${rainBtn}${swapBtn}
          ${rainBanner}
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

  function doRainDay(dayId) {
    state.rainDays[dayId] = !state.rainDays[dayId];
    saveState();
    renderAll();
  }

  // ---------- Sections ----------
  function renderNav() {
    const p = (TRIP_DATA.participants || []).find(x => x.id === state.person);
    const days = p ? TRIP_DATA.days.filter(d => d.date >= p.from && d.date <= p.to) : TRIP_DATA.days;
    const btns = days.map((d, i) =>
      `<button class="nav-btn" data-target="${d.id}" type="button"><span class="nav-day">Day ${i + 1}</span><span class="nav-date">${esc(d.date)}</span></button>`
    ).join("");
    const extra = `<button class="nav-btn nav-extra" data-target="sec-coupons" type="button">🎟 折價券</button>`;
    document.getElementById("day-nav").innerHTML = btns + extra;
  }

  function renderDays() {
    const container = document.getElementById("days-container");
    const days = TRIP_DATA.days.map(d => Object.assign({}, d, { items: d.items.slice() }));

    // Day 7 <-> Day 8 swap (contents swap, dates/titles stay)
    if (state.swapped) {
      const i7 = days.findIndex(d => d.swapGroup === "ab" && d.date === "02/20");
      const i8 = days.findIndex(d => d.swapGroup === "ab" && d.date === "02/21");
      if (i7 !== -1 && i8 !== -1) {
        const a = days[i7], b = days[i8];
        let t;
        t = a.items; a.items = b.items; b.items = t;
        t = a.title; a.title = b.title; b.title = t;
        t = a.area; a.area = b.area; b.area = t;
        t = a.notes; a.notes = b.notes; b.notes = t;
        t = a.rainItems; a.rainItems = b.rainItems; b.rainItems = t;
      }
    }
    // 依目前身分過濾可見天（A/B 僅 02/18–02/24；C/D 全程）；Day 編號依可見順序重編（A/B Day1＝02/18）
    const p = (TRIP_DATA.participants || []).find(x => x.id === state.person);
    const visible = p ? days.filter(d => d.date >= p.from && d.date <= p.to) : days;
    container.innerHTML = visible.map((d, i) => renderDayCard(d, i + 1)).join("");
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

  function renderCoupons() {
    const cats = TRIP_DATA.couponCategories.map(cat => {
      const cards = cat.coupons.map(c => {
        const expiry = c.expiry ? `<span class="coupon-expiry">效期 ${esc(c.expiry)}</span>` : "";
        const claim = c.claim ? `<a class="coupon-claim" href="${esc(c.claim)}" target="_blank" rel="noopener">🎟 領取券</a>` : "";
        const src = c.source ? `<a class="coupon-src" href="${esc(c.source)}" target="_blank" rel="noopener">📖 使用說明</a>` : "";
        return `
        <div class="coupon-card" data-name="${esc(c.name)}">
          <div class="coupon-card-imgwrap">
            <img class="coupon-img" src="${esc(c.img)}" alt="${esc(c.name)} 優惠券" loading="lazy">
            ${claim}
          </div>
          <div class="coupon-card-body">
            <span class="coupon-name">${esc(c.name)}</span>
            <span class="coupon-disc">${esc(c.discount)}</span>
            ${expiry}
            ${src}
          </div>
        </div>`;
      }).join("");
      return `
      <details class="coupon-cat-collapse">
        <summary>${esc(cat.name)}（${cat.coupons.length} 張）</summary>
        <div class="coupon-grid">${cards}</div>
      </details>`;
    }).join("");
    document.getElementById("coupons-content").innerHTML = cats + `
      <p class="coupon-source">優惠券圖片與整理：${esc(TRIP_DATA.couponSourceName)}（<a href="${esc(TRIP_DATA.couponSourceUrl)}" target="_blank" rel="noopener">rabbitfunaround.com ↗</a>）。點「領取券」開啟官方領券頁，「使用說明」開啟詳細用法。</p>`;
  }

  function renderHero() {
    const m = TRIP_DATA.meta;
    document.getElementById("hero-title").innerHTML = `${esc(m.title)}<span>${esc(m.subtitle)}</span>`;
    document.getElementById("hero-dates").textContent = m.dates;
    document.getElementById("hero-tags").innerHTML = m.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("");
    renderHeroParticipants();
  }

  function renderHeroParticipants() {
    const el = document.getElementById("hero-participants");
    if (!el) return;
    const p = (TRIP_DATA.participants || []).find(x => x.id === state.person);
    if (!p) { el.innerHTML = ""; return; }
    el.innerHTML = `<span class="hero-people">${p.iconImg ? `<img class="p-icon-img" src="${esc(p.iconImg)}" alt="${esc(p.name)}">` : `<span class="p-icon">${esc(p.icon || "👥")}</span>`} ${esc(p.name)}（${esc(p.from)}–${esc(p.to)}）</span> ` +
      `<button class="hero-switch" id="btn-switch" type="button">切換身分</button>`;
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

  function openCouponImg(name, src, claimHref, srcHref) {
    let html = `
      <h4 class="modal-title">🎟 ${esc(name)} 優惠券</h4>
      <img class="modal-img" src="${esc(src)}" alt="${esc(name)} 優惠券">`;
    if (claimHref) html += `<p class="modal-link"><a href="${esc(claimHref)}" target="_blank" rel="noopener">🎟 開啟領取頁面 ↗</a></p>`;
    if (srcHref) html += `<p class="modal-link"><a href="${esc(srcHref)}" target="_blank" rel="noopener">📖 開啟使用說明 ↗</a></p>`;
    showModal(html);
  }

  function openMapImg(label, src) {
    showModal(`<h4 class="modal-title">🗺 ${esc(label)}</h4><img class="modal-img" src="${esc(src)}" alt="${esc(label)}">`);
  }

  // ---------- Events (bound ONCE at init; delegated on containers) ----------
  function bindEvents() {
    const specList = document.getElementById("special-list");
    if (specList) specList.addEventListener("click", function (e) {
      const im = e.target.closest(".special-img");
      if (im) openMapImg("不加蔥、香菜", im.src);
    });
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
      const rain = e.target.closest(".rain-toggle");
      if (rain) { doRainDay(rain.dataset.rain); return; }
      const routeImg = e.target.closest(".route-img");
      if (routeImg) {
        const im = routeImg.querySelector("img");
        openMapImg(routeImg.dataset.label, im ? (im.currentSrc || im.src) : "");
        return;
      }
      const pill = e.target.closest(".note-pill");
      if (pill) {
        noteUi.expanded = (noteUi.expanded === pill.dataset.uid) ? null : pill.dataset.uid;
        noteUi.editing = null;
        renderDays();
        return;
      }
      const editBtn = e.target.closest(".note-edit-btn");
      if (editBtn) {
        noteUi.editing = editBtn.dataset.uid;
        noteUi.expanded = editBtn.dataset.uid;
        renderDays();
        focusNoteEditor(editBtn.dataset.uid);
        return;
      }
      const saveBtn = e.target.closest(".note-save-btn");
      if (saveBtn) {
        const uid = saveBtn.dataset.uid;
        const ta = document.querySelector('.note-edit[data-uid="' + uid + '"]');
        if (ta) saveUserNote(uid, ta.value);
        noteUi.editing = null;
        noteUi.expanded = null;
        renderDays();
        return;
      }
      const cancelBtn = e.target.closest(".note-cancel-btn");
      if (cancelBtn) {
        noteUi.editing = null;
        renderDays();
        return;
      }
      const collapseBtn = e.target.closest(".note-collapse-btn");
      if (collapseBtn) {
        noteUi.expanded = null;
        renderDays();
        return;
      }
    });

    document.getElementById("hotel-table").addEventListener("click", function (e) {
      const btn = e.target.closest(".hotel-detail-btn");
      if (!btn) return;
      const row = document.getElementById("hotel-detail-" + btn.dataset.h);
      if (row) row.hidden = !row.hidden;
    });

    // 住宿總覽預設收合；保留上次展開狀態
    try {
      const collapse = document.querySelector(".hotel-collapse");
      if (collapse && localStorage.getItem("hotelCollapsed") === "open") collapse.open = true;
    } catch (e) { /* ignore */ }
    document.querySelector(".hotel-collapse").addEventListener("toggle", function (e) {
      try { localStorage.setItem("hotelCollapsed", e.target.open ? "open" : "closed"); } catch (err) { /* ignore */ }
    });

    // 折價券改為各類別獨立收合（預設收合），無整體收合狀態需記憶
    document.getElementById("coupons-content").addEventListener("click", function (e) {
      const img = e.target.closest(".coupon-img");
      if (!img) return;
      const card = img.closest(".coupon-card");
      openCouponImg(
        card.dataset.name,
        img.currentSrc || img.src,
        card.querySelector(".coupon-claim") ? card.querySelector(".coupon-claim").href : "",
        card.querySelector(".coupon-src") ? card.querySelector(".coupon-src").href : ""
      );
    });

    document.getElementById("tf-tabs").addEventListener("click", async function (e) {
      const b = e.target.closest(".tf-tab");
      if (!b || b.dataset.view === state.view) return;
      viewScroll[state.view] = window.scrollY;
      state.view = b.dataset.view;
      saveState();
      const p = renderView();
      // 等新頁面渲染完成再計算高度（內容非同步填充）
      if (p && p.then) { try { await p; } catch (err) { /* ignore */ } }
      // v0.9.30：維持各分頁捲動位置；新頁太短時 clamp 到最大值
      const saved = viewScroll[state.view];
      const maxTop = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const base = (saved != null) ? saved : window.scrollY;
      window.scrollTo({ top: Math.min(base, maxTop), behavior: "instant" });
    });

    document.getElementById("gate-submit").addEventListener("click", submitGate);
    document.getElementById("gate-code").addEventListener("keydown", function (e) { if (e.key === "Enter") submitGate(); });
    document.getElementById("hero-participants").addEventListener("click", function (e) {
      if (!e.target.closest(".hero-switch")) return;
      state.person = null;
      saveState();
      renderAll();
      renderHero();
      showGate();
    });
  }

  // ---------- Access gate ----------
  function renderGatePeople() {
    const el = document.getElementById("gate-people");
    el.innerHTML = (TRIP_DATA.participants || []).map(p =>
      `<label class="gate-person"><input type="radio" name="gate-person" value="${esc(p.id)}"> ${esc(p.name)}<span class="gate-period">${esc(p.from)}–${esc(p.to)}</span></label>`
    ).join("");
  }
  function showGate() {
    renderGatePeople();
    document.getElementById("gate").classList.add("open");
  }
  function hideGate() {
    document.getElementById("gate").classList.remove("open");
    loadPrivateData();
  }
  // v0.9.26：敏感資料二段載入——gate 解鎖後才 fetch private-data.js（初始 payload 不含）
  function loadPrivateData() {
    if (window.TRIP_PRIVATE) return;
    const s = document.createElement("script");
    s.src = "js/private-data.js";
    document.head.appendChild(s);
  }
  function submitGate() {
    const code = document.getElementById("gate-code").value.trim();
    const sel = document.querySelector('input[name="gate-person"]:checked');
    const err = document.getElementById("gate-err");
    if (code !== ACCESS_CODE) { err.hidden = false; err.textContent = "代碼不正確"; return; }
    if (!sel) { err.hidden = false; err.textContent = "請選擇身分"; return; }
    state.person = sel.value;
    saveState();
    err.hidden = true;
    hideGate();
    renderAll();
    renderHero();
    jumpToToday();
  }
  function jumpToToday() {
    const now = new Date();
    const mmdd = String(now.getMonth() + 1).padStart(2, "0") + "/" + String(now.getDate()).padStart(2, "0");
    const today = TRIP_DATA.days.find(d => d.date === mmdd);
    if (today) {
      const el = document.getElementById(today.id);
      if (el) el.scrollIntoView({ block: "start" });
    }
  }

  function renderSpecialRequests() {
    const el = document.getElementById("special-list");
    if (!el) return;
    const list = TRIP_DATA.specialRequests || [];
    el.innerHTML = list.map(r => `
      <div class="special-card">
        <div class="special-texts">
          <p class="special-ja">${esc(r.ja)}</p>
          <p class="special-zh">中文：${esc(r.zh)}</p>
          <p class="special-kata">空耳：${esc(r.mnemonic)}</p>
        </div>
        ${r.img ? `<img class="special-img" src="${esc(r.img)}" alt="${esc(r.zh)}" loading="lazy">` : ""}
      </div>`).join("");
  }

  // ---------- Init ----------
  function renderTabs() {
    const el = document.getElementById("tf-tabs");
    if (!el) return;
    el.querySelectorAll(".tf-tab").forEach(b => b.classList.toggle("active", b.dataset.view === state.view));
  }

  function renderView() {
    renderTabs();
    ["days", "ledger", "packing", "certs"].forEach(v => {
      const p = document.getElementById("page-" + v);
      if (p) p.classList.toggle("active", v === state.view);
    });
    window.TF_PERSON = state.person;
    if (state.view !== "days" && state.person) {
      const fn = window.TFViews && window.TFViews[state.view];
      // v0.9.35：進入分頁＝fresh（打包清單全收合）；頁內操作自行呼叫 render() 保留狀態
      if (fn) return fn.render(state.view === "packing");
    }
  }

  function renderAll() {
    renderNav();
    renderDays();
    renderHotels();
    renderCoupons();
    renderSpecialRequests();
    renderView();
  }

  document.addEventListener("DOMContentLoaded", function () {
    loadState();
    assignUids();
    renderHero();
    renderAll();
    bindEvents();
    // v0.9.27：外層分頁 sticky 高度 → day-nav sticky 讓位
    function syncTabsHeight() {
      const el = document.getElementById("tf-tabs");
      if (el) document.documentElement.style.setProperty("--tf-tabs-h", el.offsetHeight + "px");
    }
    syncTabsHeight();
    window.addEventListener("resize", syncTabsHeight);
    const bt = document.getElementById("back-top");
    if (bt) {
      window.addEventListener("scroll", function () {
        bt.classList.toggle("show", window.scrollY > 400);
      }, { passive: true });
      bt.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    if (state.person) {
      hideGate();
      jumpToToday();
    } else {
      showGate();
    }
  });
})();
