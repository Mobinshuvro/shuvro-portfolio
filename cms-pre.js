/* cms-pre.js: applies the last-seen admin edits before the page renders (no flash on repeat visits). */
(() => {
  const ext = (n) => /^(https?:|\/)/.test(String(n || ''));
  window.gi = (n, w) => ext(n) ? n : '/img/gallery/' + n + '-' + w + '.webp';
  window.li = (n) => ext(n) ? n : '/img/logos/' + n + '.webp';
  const strip = (v) => Array.isArray(v) ? v.filter((x) => !(x && typeof x === 'object' && x._hide)).map(strip) : (v && typeof v === 'object') ? Object.fromEntries(Object.entries(v).filter(([k, x]) => !(x && typeof x === 'object' && !Array.isArray(x) && x._hide)).map(([k, x]) => [k, strip(x)])) : v;
  window.__applySite = (site) => { const S = window.SITE; if (!S || !site) return; Object.keys(site).forEach((k) => { if (site[k] != null) S[k] = strip(site[k]); }); };
  try { const c = JSON.parse(localStorage.getItem('ms-site') || 'null'); if (c && c.site) { window.__siteSeen = JSON.stringify(c.site); window.__applySite(c.site); } } catch (e) {}
})();
