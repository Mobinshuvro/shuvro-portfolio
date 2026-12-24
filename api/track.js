// Anonymous analytics (no cookies, no IPs stored): views, visits, pages, countries, devices, referrers.
const R = require('./_redis.js');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST' || !R.enabled) return res.status(204).end();
  let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } } b = b || {};
  const path = String(b.p || '/').slice(0, 100).replace(/[^\w\-/]/g, '') || '/';
  if (await R.limited('trk:' + R.ipOf(req), 120, 3600)) return res.status(204).end();
  const day = new Date(Date.now() + 6 * 3600e3).toISOString().slice(0, 10); // Dhaka date
  const cc = String(req.headers['x-vercel-ip-country'] || 'XX').slice(0, 2).toUpperCase().replace(/[^A-Z]/g, '') || 'XX';
  const ua = String(req.headers['user-agent'] || '');
  if (/bot|crawl|spider|slurp|preview|lighthouse/i.test(ua)) return res.status(204).end();
  const dev = /ipad|tablet/i.test(ua) ? 'Tablet' : /mobi|android|iphone/i.test(ua) ? 'Mobile' : 'Desktop';
  let ref = 'Direct'; try { const h = new URL(String(b.r || '')).hostname.replace(/^www\./, ''); if (h && !/mobinshuvro\.com$/.test(h)) ref = /facebook|fb\./.test(h) ? 'Facebook' : /linkedin|lnkd/.test(h) ? 'LinkedIn' : /google/.test(h) ? 'Google' : /instagram/.test(h) ? 'Instagram' : /t\.co|twitter|x\.com/.test(h) ? 'X / Twitter' : h.slice(0, 60); else if (h) ref = 'Internal'; } catch (e) {}
  const cmds = [['INCR', 'site:views'], ['HINCRBY', 'views:days', day, '1'], ['ZINCRBY', 'views:pages', '1', path], ['ZINCRBY', 'views:pd:' + day, '1', path], ['EXPIRE', 'views:pd:' + day, '8000000']];
  if (b.n) cmds.push(['HINCRBY', 'visits:days', day, '1'], ['ZINCRBY', 'views:cc', '1', cc], ['ZINCRBY', 'views:dev', '1', dev], ['ZINCRBY', 'views:ref', '1', ref], ['ZINCRBY', 'views:land', '1', path]);
  await R.pipeline(cmds);
  res.status(204).end();
};
