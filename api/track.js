// Anonymous page-view counter (no cookies, no IPs stored).
const R = require('./_redis.js');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST' || !R.enabled) return res.status(204).end();
  let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  const path = String((b && b.p) || '/').slice(0, 100).replace(/[^\w\-/]/g, '') || '/';
  if (await R.limited('trk:' + R.ipOf(req), 120, 3600)) return res.status(204).end();
  const day = new Date(Date.now() + 6 * 3600e3).toISOString().slice(0, 10); // Dhaka date
  await R.pipeline([['INCR', 'site:views'], ['HINCRBY', 'views:days', day, '1'], ['ZINCRBY', 'views:pages', '1', path]]);
  res.status(204).end();
};
