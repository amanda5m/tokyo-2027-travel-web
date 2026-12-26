// 共同資金記帳（v0.9.27）：KPI＋快速新增＋明細（篩選／編輯／刪除／核銷 toggle）＋雙幣別
window.TFViews = window.TFViews || {};
window.TFViews.ledger = (function () {
  const DOC = 'ledger';
  let doc = { records: [] };
  let filterType = 'all', filterCat = 'all', editId = null;
  const CATS_OUT = ['交通', '餐飲', '門票', '住宿', '購物', '其他'];
  const CATS_IN = ['成員繳費', '其他'];
  function esc(s) { return window.TFUI ? window.TFUI.esc(s) : String(s); }
  function getSettings() { try { return JSON.parse(localStorage.getItem('tokyo2027_settings') || '{}'); } catch (e) { return {}; } }
  function rate() { const r = getSettings().twdPerJpy; return (typeof r === 'number' && r > 0) ? r : ((window.TF_CONFIG || {}).twdPerJpyDefault || 0.21); }
  function fmtDT(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '—';
    const u = new Date(d.getTime() + 8 * 3600 * 1000);
    const p = n => String(n).padStart(2, '0');
    return (u.getUTCMonth() + 1) + '/' + p(u.getUTCDate()) + ' ' + p(u.getUTCHours()) + ':' + p(u.getUTCMinutes());
  }
  function localInputValue(iso) {
    const d = iso ? new Date(iso) : new Date();
    if (isNaN(d.getTime())) return '';
    const p = n => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + 'T' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  function fmtMoney(a, cur) { return cur === 'JPY' ? '¥' + Number(a).toLocaleString('en-US') : 'NT$' + Number(a).toLocaleString('en-US'); }
  function tripData() { return (typeof TRIP_DATA !== "undefined" && TRIP_DATA) || window.TRIP_DATA || { participants: [] }; }
  function personName(id) { const p = (tripData().participants || []).find(x => x.id === id); return p ? p.name : id; }
  function kpi() {
    const t = { inJ: 0, inT: 0, actJ: 0, actT: 0, penJ: 0, penT: 0 };
    (doc.records || []).forEach(r => {
      const a = Number(r.amount) || 0;
      const isJ = r.currency === 'JPY';
      if (r.type === 'in') { if (isJ) t.inJ += a; else t.inT += a; }
      else {
        const deducted = r.paySource === 'shared' || r.settled;
        if (deducted) { if (isJ) t.actJ += a; else t.actT += a; }
        else { if (isJ) t.penJ += a; else t.penT += a; }
      }
    });
    const actJ = t.inJ - t.actJ, actT = t.inT - t.actT;
    const avJ = actJ - t.penJ, avT = actT - t.penT;
    return { t, actJ, actT, avJ, avT, rate: rate() };
  }
  async function render() {
    const root0 = document.getElementById("ledger-root");
    if (root0) root0.innerHTML = '<div class="tf-empty">載入中…</div>';
    doc = await window.TFSync.pull(DOC) || { records: [] };
    if (!doc.records) doc.records = [];
    const root = document.getElementById('ledger-root');
    if (!root) return;
    const k = kpi();
    const eq = (j, t) => Math.round(j * k.rate + t);
    root.innerHTML = `
      <div class="tf-kpi-grid">
        <div class="tf-kpi-card main"><div class="tf-kpi-label">目前實際剩餘資金</div>
          <div class="tf-kpi-value" id="kpi-main-val">¥${k.actJ.toLocaleString('en-US')}／NT$${k.actT.toLocaleString('en-US')}</div>
          <div class="tf-kpi-sub" id="kpi-main-sub">≈ NT$${eq(k.actJ, k.actT).toLocaleString('en-US')}（匯率 ${k.rate}）</div></div>
        <div class="tf-kpi-card warn"><div class="tf-kpi-label">待核銷／待請款</div>
          <div class="tf-kpi-value" id="kpi-warn-val">¥${k.t.penJ.toLocaleString('en-US')}／NT$${k.t.penT.toLocaleString('en-US')}</div>
          <div class="tf-kpi-sub">自己先墊且尚未打勾</div></div>
        <div class="tf-kpi-card"><div class="tf-kpi-label">預估真實可用餘額</div>
          <div class="tf-kpi-value" id="kpi-av-val">¥${k.avJ.toLocaleString('en-US')}／NT$${k.avT.toLocaleString('en-US')}</div>
          <div class="tf-kpi-sub" id="kpi-av-sub">≈ NT$${eq(k.avJ, k.avT).toLocaleString('en-US')}</div></div>
        <div class="tf-kpi-card sub"><div class="tf-kpi-label">累積總儲值</div><div id="kpi-in-val">¥${k.t.inJ.toLocaleString('en-US')}／NT$${k.t.inT.toLocaleString('en-US')}</div></div>
        <div class="tf-kpi-card sub"><div class="tf-kpi-label">累積總花費（已扣公費）</div><div id="kpi-act-val">¥${k.t.actJ.toLocaleString('en-US')}／NT$${k.t.actT.toLocaleString('en-US')}</div></div>
        <div class="tf-kpi-card sub rate"><div class="tf-kpi-label">合成匯率 TWD/JPY</div>
          <input id="ledger-rate" type="number" step="0.01" min="0.01" value="${k.rate}"><button id="ledger-rate-save" type="button">儲存</button></div>
      </div>
      <form id="ledger-form" class="tf-form">
        <div class="tf-type-tabs"><button type="button" id="ledger-tab-in" class="tf-type-tab">＋ 儲值</button><button type="button" id="ledger-tab-out" class="tf-type-tab active">− 記錄花費</button></div>
        <div class="tf-form-row">
          <label>金額<input id="ledger-amount" type="number" min="0.01" step="0.01" required></label>
          <label>幣別<select id="ledger-currency"><option value="JPY">JPY</option><option value="TWD">TWD</option></select></label>
          <label>分類<select id="ledger-category"></select></label>
        </div>
        <div class="tf-form-row">
          <label>項目說明／備註<input id="ledger-note" type="text"></label>
          <label>發生日期時間<input id="ledger-when" type="datetime-local"></label>
          <label>經手人<select id="ledger-operator">${(tripData().participants || []).map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select></label>
        </div>
        <div class="tf-form-row" id="ledger-out-extra">
          <label>付款方式<select id="ledger-pay"><option value="shared">直接扣除共用資金</option><option value="own">自己先墊錢</option></select></label>
          <label class="tf-check"><input id="ledger-settled" type="checkbox"> 已申請取得資金／已從共用資金扣除</label>
        </div>
        <div class="tf-form-row"><button type="submit" id="ledger-submit" class="tf-btn primary">新增花費</button><button type="button" id="ledger-cancel" class="tf-btn" hidden>取消編輯</button></div>
      </form>
      <div class="tf-filter-row">
        <label>類型<select id="ledger-filter-type"><option value="all">全部</option><option value="in">儲值</option><option value="out">花費</option></select></label>
        <label>分類<select id="ledger-filter-cat"><option value="all">全部</option>${CATS_OUT.concat(CATS_IN).map(c => `<option value="${c}">${c}</option>`).join('')}</select></label>
      </div>
      <div id="ledger-list"></div>`;
    let curType = 'out';
    const catSel = root.querySelector('#ledger-category');
    function fillCats() {
      const cats = curType === 'in' ? CATS_IN : CATS_OUT;
      catSel.innerHTML = cats.map(c => `<option value="${c}">${c}</option>`).join('');
    }
    fillCats();
    root.querySelector('#ledger-tab-in').addEventListener('click', () => { curType = 'in'; root.querySelector('#ledger-tab-in').classList.add('active'); root.querySelector('#ledger-tab-out').classList.remove('active'); fillCats(); root.querySelector('#ledger-out-extra').style.display = 'none'; root.querySelector('#ledger-submit').textContent = editId ? '儲存修改' : '新增儲值'; });
    root.querySelector('#ledger-tab-out').addEventListener('click', () => { curType = 'out'; root.querySelector('#ledger-tab-out').classList.add('active'); root.querySelector('#ledger-tab-in').classList.remove('active'); fillCats(); root.querySelector('#ledger-out-extra').style.display = ''; root.querySelector('#ledger-submit').textContent = editId ? '儲存修改' : '新增花費'; });
    root.querySelector('#ledger-out-extra').style.display = 'none';
    const opSel = root.querySelector('#ledger-operator');
    if (window.TF_PERSON && [...opSel.options].some(o => o.value === window.TF_PERSON)) opSel.value = window.TF_PERSON;
    root.querySelector('#ledger-when').value = localInputValue(null);
    root.querySelector('#ledger-filter-type').value = filterType;
    root.querySelector('#ledger-filter-cat').value = filterCat;
    root.querySelector('#ledger-filter-type').addEventListener('change', e => { filterType = e.target.value; renderList(); });
    root.querySelector('#ledger-filter-cat').addEventListener('change', e => { filterCat = e.target.value; renderList(); });
    root.querySelector('#ledger-rate-save').addEventListener('click', () => {
      const v = parseFloat(root.querySelector('#ledger-rate').value);
      if (v > 0) { const s = getSettings(); s.twdPerJpy = v; localStorage.setItem('tokyo2027_settings', JSON.stringify(s)); render(); }
    });
    function resetForm() {
      editId = null;
      root.querySelector('#ledger-amount').value = '';
      root.querySelector('#ledger-note').value = '';
      root.querySelector('#ledger-settled').checked = false;
      root.querySelector('#ledger-when').value = localInputValue(null);
      root.querySelector('#ledger-cancel').hidden = true;
      root.querySelector('#ledger-submit').textContent = curType === 'in' ? '新增儲值' : '新增花費';
    }
    root.querySelector('#ledger-cancel').addEventListener('click', () => { resetForm(); });
    root.querySelector('#ledger-form').addEventListener('submit', async e => {
      e.preventDefault();
      const amount = parseFloat(root.querySelector('#ledger-amount').value);
      if (!(amount > 0)) { alert('金額需大於 0'); return; }
      const rec = {
        id: editId || ('L' + Date.now() + Math.random().toString(36).slice(2, 6)),
        type: curType,
        amount: amount,
        currency: root.querySelector('#ledger-currency').value,
        category: root.querySelector('#ledger-category').value,
        note: root.querySelector('#ledger-note').value.trim(),
        occurredAt: new Date(root.querySelector('#ledger-when').value || Date.now()).toISOString(),
        operator: root.querySelector('#ledger-operator').value,
        paySource: curType === 'out' ? root.querySelector('#ledger-pay').value : null,
        settled: curType === 'out' ? root.querySelector('#ledger-settled').checked : null,
        updatedAt: new Date().toISOString()
      };
      if (editId) {
        const i = doc.records.findIndex(r => r.id === editId);
        if (i > -1) rec.createdAt = doc.records[i].createdAt;
        doc.records[i] = rec;
      } else {
        rec.createdAt = new Date().toISOString();
        doc.records.push(rec);
      }
      await window.TFSync.push(DOC, doc);
      resetForm();
      renderList(); updateKpiDom();
    });
    function updateKpiDom() {
      const k = kpi();
      const eq2 = (j, t) => Math.round(j * k.rate + t);
      const set = (sel, v) => { const el = root.querySelector(sel); if (el) el.textContent = v; };
      set('#kpi-main-val', '¥' + k.actJ.toLocaleString('en-US') + '／NT$' + k.actT.toLocaleString('en-US'));
      set('#kpi-main-sub', '≈ NT$' + eq2(k.actJ, k.actT).toLocaleString('en-US') + '（匯率 ' + k.rate + '）');
      set('#kpi-warn-val', '¥' + k.t.penJ.toLocaleString('en-US') + '／NT$' + k.t.penT.toLocaleString('en-US'));
      set('#kpi-av-val', '¥' + k.avJ.toLocaleString('en-US') + '／NT$' + k.avT.toLocaleString('en-US'));
      set('#kpi-av-sub', '≈ NT$' + eq2(k.avJ, k.avT).toLocaleString('en-US'));
      set('#kpi-in-val', '¥' + k.t.inJ.toLocaleString('en-US') + '／NT$' + k.t.inT.toLocaleString('en-US'));
      set('#kpi-act-val', '¥' + k.t.actJ.toLocaleString('en-US') + '／NT$' + k.t.actT.toLocaleString('en-US'));
    }
    function renderList() {
      const list = (doc.records || [])
        .filter(r => filterType === 'all' || r.type === filterType)
        .filter(r => filterCat === 'all' || r.category === filterCat)
        .sort((a, b) => new Date(b.occurredAt || 0) - new Date(a.occurredAt || 0));
      const el = root.querySelector('#ledger-list');
      if (!list.length) { el.innerHTML = '<div class="tf-empty">尚無紀錄</div>'; return; }
      el.innerHTML = list.map(r => {
        const isIn = r.type === 'in';
        const wait = !isIn && r.paySource === 'own' && !r.settled;
        return `<div class="tf-ledger-row ${isIn ? 'in' : 'out'}${wait ? ' wait' : ''}">
          <div class="tf-ledger-sign">${isIn ? '＋' : '−'}</div>
          <div class="tf-ledger-main">
            <div class="tf-ledger-title">${esc(r.category)} ${esc(fmtMoney(r.amount, r.currency))}
              ${wait ? '<span class="tf-tag-wait">待請款</span>' : ''}
              ${!isIn && r.paySource === 'own' && r.settled ? '<span class="tf-tag-done">已核銷</span>' : ''}</div>
            <div class="tf-ledger-sub">${esc(r.note || '')} ${fmtDT(r.occurredAt)} ${esc(personName(r.operator))}
              ${!isIn ? '・' + (r.paySource === 'shared' ? '公費直接扣' : '先墊') : ''}</div>
          </div>
          <div class="tf-ledger-ops">
            ${!isIn ? `<label class="tf-check"><input type="checkbox" data-settle="${r.id}" ${r.settled ? 'checked' : ''}> 已取得資金</label>` : ''}
            <button type="button" class="tf-btn" data-edit="${r.id}">編輯</button>
            <button type="button" class="tf-btn danger" data-del="${r.id}">刪除</button>
          </div>
        </div>`;
      }).join('');
      el.querySelectorAll('[data-settle]').forEach(cb => cb.addEventListener('change', async e => {
        const r = doc.records.find(x => x.id === e.target.dataset.settle);
        if (r) { r.settled = e.target.checked; r.updatedAt = new Date().toISOString(); await window.TFSync.push(DOC, doc); updateKpiDom(); renderList(); }
      }));
      el.querySelectorAll('[data-edit]').forEach(b => b.addEventListener('click', () => {
        const r = doc.records.find(x => x.id === b.dataset.edit);
        if (!r) return;
        editId = r.id;
        curType = r.type;
        root.querySelector(r.type === 'in' ? '#ledger-tab-in' : '#ledger-tab-out').classList.add('active');
        root.querySelector(r.type === 'in' ? '#ledger-tab-out' : '#ledger-tab-in').classList.remove('active');
        fillCats();
        root.querySelector('#ledger-amount').value = r.amount;
        root.querySelector('#ledger-currency').value = r.currency;
        catSel.value = r.category;
        root.querySelector('#ledger-note').value = r.note || '';
        root.querySelector('#ledger-when').value = localInputValue(r.occurredAt);
        root.querySelector('#ledger-operator').value = r.operator;
        if (r.type === 'out') { root.querySelector('#ledger-pay').value = r.paySource || 'shared'; root.querySelector('#ledger-settled').checked = !!r.settled; }
        root.querySelector('#ledger-out-extra').style.display = r.type === 'out' ? '' : 'none';
        root.querySelector('#ledger-cancel').hidden = false;
        root.querySelector('#ledger-submit').textContent = '儲存修改';
        root.querySelector('#ledger-amount').focus();
      }));
      el.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', async () => {
        if (!confirm('刪除這筆紀錄？')) return;
        doc.records = doc.records.filter(x => x.id !== b.dataset.del);
        await window.TFSync.push(DOC, doc);
        updateKpiDom(); renderList();
      }));
    }
    renderList();
  }
  return { render: render, docId: DOC };
})();