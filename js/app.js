// 東京・富士 12 日 - 渲染與互動
// 功能：Day 渲染、Day7↔8 對調、Day9 能見度排序、Day11 雨備切換
(function () {
  "use strict";

  const LS_KEY = "tokyo2027_state";

  // ---------- State ----------
  let state = {
    swapped: false,      // day7 <-> day8
    visOrder: null,      // day9 vis item order (array of item indices)
    rainMode: false      // day11 rain toggle
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state.swapped = !!parsed.swapped;
        state.visOrder = Array.isArray(parsed.visOrder) ? parsed.visOrder : null;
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
    flight: "航班",
    transport: "交通",
    hotel: "住宿",
    meal: "餐飲",
    ticket: "門票",
    shop: "購物",
    sight: "景點",
    bike: "腳踏車",
    bus: "巴士"
  };

  const TYPE_CLASS = {
    flight: "badge-flight",
    transport: "badge-transport",
    hotel: "badge-hotel",
    meal: "badge-meal",
    ticket: "badge-ticket",
    shop: "badge-shop",
    sight: "badge-sight",
    bike: "badge-bike",
    bus: "badge-bus"
  };

  // ---------- Day card rendering ----------
  function getItemHtml(item, dayId, idx) {
    const badge = item.type ? `<span class="badge ${TYPE_CLASS[item.type] || "badge-sight"}">${esc(TYPE_LABEL[item.type] || item.type)}</span>` : "";
    const stay = item.stay ? `<span class="stay">停留 ${esc(item.stay)}</span>` : "";
    const moved = item.moved ? `<span class="moved-tag">自 Day 11 移入</span>` : "";
    const ticket = item.ticket ? `<span class="ticket-tag">需門票</span>` : "";
    const note = item.note ? `<span class="note">${esc(item.note)}</span>` : "";
    const mapLink = item.map ? `<a class="map-link" href="${mapUrl(item.map)}" target="_blank" rel="noopener">📍 地圖</a>` : "";

    // Rain mode (day11): show alternative instead
    if (state.rainMode && item.rainAlt) {
      return `
        <div class="tl-item rain-active" data-idx="${idx}">
          <span class="tl-time">${esc(item.time)}</span>
          <span class="tl-place">
            <span class="rain-swap">☔ ${esc(item.name)}</span>
            <span class="note">雨備 → ${esc(item.rainAlt.name)}（${esc(item.rainAlt.note || "")}）</span>
            ${badge}
          </span>
        </div>`;
    }

    // Visibility reorder controls (day9) - use stable visId
    let visControls = "";
    if (item.vis) {
      visControls = `
        <span class="vis-ctrl">
          <button class="vis-btn" data-day="${dayId}" data-vis="${item.visId}" data-dir="-1" title="上移">↑</button>
          <button class="vis-btn" data-day="${dayId}" data-vis="${item.visId}" data-dir="1" title="下移">↓</button>
        </span>`;
    }

    return `
      <div class="tl-item" data-idx="${idx}">
        <span class="tl-time">${esc(item.time)}</span>
        <span class="tl-place">
          ${esc(item.name)} ${badge}${ticket}${moved}${stay}
          ${note}
          ${mapLink}
          ${visControls}
        </span>
      </div>`;
  }

  function getDayItems(day) {
    let items = day.items.slice();
    if (!day.visibilityDay) return items;

    // Assign stable visId (0,1,2) to each visibility item, in original data order
    const visItems = items.filter(i => i.vis);
    visItems.forEach((it, k) => { it.visId = k; });

    if (!state.visOrder) return items;

    // Reorder vis slots according to saved order (array of visIds)
    const ordered = state.visOrder.map(k => visItems[k]).filter(Boolean);
    let vi = 0;
    items = items.map(it => (it.vis ? ordered[vi++] : it));
    return items;
  }

  function renderDayCard(day, dayNum) {
    const items = getDayItems(day);
    const itemsHtml = items.map((it, i) => getItemHtml(it, day.id, i)).join("");

    const flightHtml = day.flight
      ? `<div class="flight-box"><div class="flight-row"><span class="flight-code">${esc(day.flight.split(" ")[0])}</span><span class="flight-route">${esc(day.flight.slice(day.flight.indexOf(" ") + 1))}</span></div></div>`
      : "";

    const hotelNote = day.hotelNote
      ? `<div class="hotel-move">🧳 ${esc(day.hotelNote)}</div>`
      : "";

    const metroPass = day.metroPass
      ? `<div class="metro-pass">🎫 ${esc(day.metroPass)}</div>`
      : "";

    const notesHtml = (day.notes && day.notes.length)
      ? `<div class="day-notes">${day.notes.map(n => `<div>· ${esc(n)}</div>`).join("")}</div>`
      : "";

    const rainBtn = day.rainDay
      ? `<button class="rain-toggle ${state.rainMode ? "on" : ""}" data-rain="${day.id}">☔ 雨備模式：${state.rainMode ? "開" : "關"}</button>`
      : "";

    const swapBtn = day.swapGroup
      ? `<button class="swap-toggle ${state.swapped ? "on" : ""}" data-swap="ab">⇄ 對調 Day 7↔8：${state.swapped ? "已對調" : "未對調"}</button>`
      : "";

    const visHint = day.visibilityDay
      ? `<div class="vis-hint">↕ 用 ↑↓ 按鈕依當天富士山能見度調整「遊覽船／纜車／天上山公園」順序（新倉山淺間公園優先固定）</div>`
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
          ${flightHtml}${hotelNote}${metroPass}${rainBtn}${swapBtn}${visHint}
          <div class="timeline">${itemsHtml}</div>
          ${notesHtml}
        </div>
      </div>`;
  }

  // ---------- Swap / Reorder / Rain actions ----------
  function doSwap() {
    state.swapped = !state.swapped;
    saveState();
    renderAll();
  }

  function doVisMove(dayId, visId, dir) {
    const day = TRIP_DATA.days.find(d => d.id === dayId);
    if (!day) return;
    const visItems = day.items.filter(i => i.vis);
    let order = state.visOrder || visItems.map((_, k) => k);
    const pos = order.indexOf(visId);
    if (pos === -1) return;
    const target = pos + dir;
    if (target < 0 || target >= order.length) return;
    const tmp = order[pos];
    order[pos] = order[target];
    order[target] = tmp;
    state.visOrder = order;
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
      `<button class="nav-btn" data-target="${d.id}"><span class="nav-day">Day ${i + 1}</span><span class="nav-date">${esc(d.date)}</span></button>`
    ).join("");
    const extra =
      `<button class="nav-btn nav-extra" data-target="sec-pass">🎫 票券</button>` +
      `<button class="nav-btn nav-extra" data-target="sec-bike">🚲 腳踏車</button>` +
      `<button class="nav-btn nav-extra" data-target="sec-info">📋 實用</button>`;
    document.getElementById("day-nav").innerHTML = btns + extra;
  }

  function renderDays() {
    const container = document.getElementById("days-container");
    const days = TRIP_DATA.days.map(d => Object.assign({}, d, { items: d.items.slice() }));

    // Apply Day 7 <-> Day 8 swap (content swaps, dates/titles stay)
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

  function renderPasses() {
    const rows = TRIP_DATA.passes.map(p => {
      const cls = p.verdict === "buy" ? "pass-buy" : "pass-skip";
      const tag = p.verdict === "buy" ? "✅ 買" : "❌ 不買";
      return `
        <tr class="${cls}">
          <td>${esc(p.name)}<div class="pass-note">${esc(p.note)}</div></td>
          <td>${esc(p.price)}</td>
          <td>${esc(p.cover)}</td>
          <td>${esc(p.raw)}</td>
          <td>${esc(p.after)}</td>
          <td class="pass-save">${esc(p.save)}</td>
          <td>${tag}</td>
        </tr>`;
    }).join("");
    document.getElementById("pass-table").innerHTML = `
      <table class="pass-table">
        <thead><tr><th>票券</th><th>票券價</th><th>涵蓋</th><th>原始單程</th><th>用票券後</th><th>省／貴</th><th>結論</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="pass-summary">
        <strong>最終建議：</strong>只買 Tokyo Metro 72h 券（¥2,000）＋ 富士急 2 日券（¥2,500）。
        其他單程（川越、吉卜力、河口湖特急、成田接駁）用 Suica/PASMO 儲值票逐段付費。
      </div>`;
  }

  function renderBike() {
    const rows = TRIP_DATA.bikeShops.map(s => `
      <tr class="${s.rec ? "bike-rec" : ""}">
        <td>${esc(s.name)}${s.rec ? ' <span class="rec-tag">建議</span>' : ""}</td>
        <td>${esc(s.loc)}</td>
        <td>${esc(s.price)}</td>
        <td>${esc(s.hours)}</td>
        <td>${esc(s.note)}</td>
      </tr>`).join("");
    document.getElementById("bike-table").innerHTML = `
      <table class="bike-table">
        <thead><tr><th>店</th><th>位置</th><th>過夜價</th><th>營業時間</th><th>評語</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="bike-routes">
        <h4>🚲 騎車路線</h4>
        <p><strong>02/22 下午</strong>：河口湖站 → 沿湖南岸西行（經河口湖大橋北、Ubuyagasaki）→ 湖東北岸 → 大石公園（approx 6.5km，30-40 分）</p>
        <p><strong>02/23 早上</strong>：河口湖站附近短環湖（approx 8-10km，1-1.5h），起終點都站附近</p>
        <h4>🥶 太冷替代方案</h4>
        <p>改搭 <strong>Red Line 環湖巴士</strong>：河口湖站 ↔ 大石公園 單程 ¥570、approx 27 分、15 分一班。往返 ¥1,140，免租車。</p>
        <p class="warn">⚠️ 末班車：大石公園 18:12 回河口湖站 18:39。要趕 16:48 富士急特急回東京，15:00 前就要從大石公園出發。</p>
      </div>`;
  }

  function renderInfo() {
    const em = TRIP_DATA.practical.emergency.map(e =>
      `<div class="em-row"><span>${esc(e.label)}</span><strong>${esc(e.num)}</strong></div>`
    ).join("");
    const tips = TRIP_DATA.practical.tips.map(t => `<div>· ${esc(t)}</div>`).join("");
    const coupons = TRIP_DATA.coupons.map(c => `<span class="coupon">${esc(c)}</span>`).join("");
    document.getElementById("info-content").innerHTML = `
      <div class="info-grid">
        <div class="info-card">
          <h4>🆘 緊急電話</h4>
          ${em}
        </div>
        <div class="info-card">
          <h4>💡 旅行提示</h4>
          ${tips}
        </div>
      </div>
      <div class="info-card coupons-card">
        <h4>🎟 折價券（Funliday 日本必備）</h4>
        <div class="coupon-list">${coupons}</div>
      </div>`;
  }

  function renderHero() {
    const m = TRIP_DATA.meta;
    document.getElementById("hero-title").innerHTML = `${esc(m.title)}<span>${esc(m.subtitle)}</span>`;
    document.getElementById("hero-dates").textContent = m.dates;
    document.getElementById("hero-tags").innerHTML = m.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("");
  }

  function renderHotels() {
    const rows = TRIP_DATA.hotels.map(h => `
      <tr class="${h.status === "待定" ? "hotel-tbd" : ""}">
        <td>${esc(h.night)}</td>
        <td>${esc(h.name)}</td>
        <td>${esc(h.area)}</td>
        <td>${h.nights} 晚</td>
        <td>${esc(h.status)}</td>
      </tr>`).join("");
    document.getElementById("hotel-table").innerHTML = `
      <table class="hotel-table">
        <thead><tr><th>晚</th><th>飯店</th><th>位置</th><th>晚數</th><th>狀態</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>`;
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

      const rain = e.target.closest(".rain-toggle");
      if (rain) { doRainToggle(); return; }

      const vis = e.target.closest(".vis-btn");
      if (vis) {
        doVisMove(vis.dataset.day, parseInt(vis.dataset.vis, 10), parseInt(vis.dataset.dir, 10));
      }
    });
  }

  // ---------- Init ----------
  function renderAll() {
    renderNav();
    renderDays();
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", function () {
    loadState();
    renderHero();
    renderDays();
    renderNav();
    renderPasses();
    renderBike();
    renderInfo();
    renderHotels();
    bindEvents();
  });
})();
