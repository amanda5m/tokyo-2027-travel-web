// Supabase 同步層（v0.9.27）：文件級 LWW 同步＋localStorage 離線快取
// 文件模型：tf_docs(id text pk, data jsonb, updated_at timestamptz)；id＝ledger／packing_<person>／certs_<person>
window.TFSync = (function () {
  const CFG = window.TF_CONFIG || {};
  const cloud = !!(CFG.supabaseUrl && CFG.supabaseAnonKey);
  const st = { mode: cloud ? 'cloud' : 'local', status: cloud ? 'connecting' : 'local', pending: 0 };
  function headers() {
    return {
      apikey: CFG.supabaseAnonKey,
      Authorization: 'Bearer ' + CFG.supabaseAnonKey,
      'Content-Type': 'application/json'
    };
  }
  function cacheKey(docId) { return 'tfdoc:' + docId; }
  function loadLocal(docId) {
    try {
      const r = localStorage.getItem(cacheKey(docId));
      return r ? JSON.parse(r) : null;
    } catch (e) { return null; }
  }
  function saveLocal(docId, data) {
    localStorage.setItem(cacheKey(docId), JSON.stringify(data));
  }
  function renderStatus() {
    const el = document.getElementById('sync-chip');
    if (!el) return;
    if (st.mode !== 'cloud') { el.textContent = '本地模式'; el.className = 'sync-chip local'; return; }
    if (st.pending > 0) { el.textContent = '待同步 ' + st.pending; el.className = 'sync-chip pending'; return; }
    el.textContent = st.status === 'synced' ? '已同步' : (st.status === 'offline' ? '離線' : '同步中');
    el.className = 'sync-chip ' + st.status;
  }
  async function pull(docId) {
    const local = loadLocal(docId);
    if (!cloud) { st.status = 'local'; renderStatus(); return local; }
    try {
      const r = await fetch(CFG.supabaseUrl + '/rest/v1/tf_docs?id=eq.' + encodeURIComponent(docId) + '&select=data,updated_at', { headers: headers() });
      if (!r.ok) throw new Error('pull ' + r.status);
      const rows = await r.json();
      if (rows[0]) {
        const remote = rows[0];
        if (!local || remote.updated_at > (local.__updatedAt || '')) {
          saveLocal(docId, remote.data);
          st.status = 'synced'; renderStatus();
          return remote.data;
        }
      }
      st.status = 'synced'; renderStatus();
      return local;
    } catch (e) {
      st.status = 'offline'; renderStatus();
      return local;
    }
  }
  async function push(docId, data) {
    data.__updatedAt = new Date().toISOString();
    saveLocal(docId, data);
    if (!cloud) { st.status = 'local'; renderStatus(); return; }
    st.pending++; renderStatus();
    try {
      const r = await fetch(CFG.supabaseUrl + '/rest/v1/tf_docs?on_conflict=id', {
        method: 'POST',
        headers: Object.assign(headers(), { Prefer: 'resolution=merge-duplicates' }),
        body: JSON.stringify([{ id: docId, data: data, updated_at: data.__updatedAt }])
      });
      if (!r.ok) throw new Error('push ' + r.status);
      st.pending--; st.status = 'synced';
    } catch (e) {
      st.pending--; st.status = 'offline';
    }
    renderStatus();
  }
  return { pull: pull, push: push, state: st, docId: function (kind, person) { return kind === 'ledger' ? 'ledger' : kind + '_' + (person || 'A'); } };
})();