/* Shared Firebase bootstrap for the site and /admin. Loads the compat SDK on demand. */
window.DAZ = (() => {
  const V = '10.12.5', BASE = `https://www.gstatic.com/firebasejs/${V}/`;
  function cfg() {
    try { const o = JSON.parse(localStorage.getItem('daz.fbconfig') || 'null'); if (o && o.firebase && o.firebase.apiKey) return o; } catch {}
    const c = window.DAZ_CONFIG || {}; return c.firebase && c.firebase.apiKey ? c : null;
  }
  const load = src => new Promise((res, rej) => { if (document.querySelector(`script[src="${src}"]`)) return res(); const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('Could not load ' + src)); document.head.appendChild(s); });
  let ready = null;
  function init(c = cfg()) {
    if (ready) return ready;
    if (!c) return (ready = Promise.resolve(null));
    ready = (async () => {
      await load(BASE + 'firebase-app-compat.js');
      await Promise.all([load(BASE + 'firebase-firestore-compat.js'), load(BASE + 'firebase-auth-compat.js')]);
      const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(c.firebase);
      const db = firebase.firestore(), auth = firebase.auth();
      await new Promise(r => { const u = auth.onAuthStateChanged(() => { u(); r(); }); });
      const isAdmin = () => !!auth.currentUser && (!c.adminEmail || (auth.currentUser.email || '').toLowerCase() === c.adminEmail.toLowerCase());
      return { app, db, auth, cfg: c, isAdmin, FieldValue: firebase.firestore.FieldValue };
    })().catch(e => { console.warn('[DAZ] Firebase unavailable:', e); return null; });
    return ready;
  }
  function device() { try { let d = localStorage.getItem('daz.device'); if (!d) { d = (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2)); localStorage.setItem('daz.device', d); } return d; } catch { return 'anon'; } }
  return { cfg, init, device };
})();
