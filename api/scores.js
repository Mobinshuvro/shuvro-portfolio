// White Bridge leaderboard. GET: top 10. POST {n, s, t, w, b}: save a score (best per name).
const R = require('./_redis.js');
const KEY = 'wb:lb';
const BAD = /(fuck|shit|bitch|cunt|nigg|fag|rape|porn|dick|pussy|chod|magi|khanki|bal\b)/i;
const clean = (n) => String(n || '').replace(/[^\p{L}\p{N} ._\-']/gu, '').replace(/\s+/g, ' ').trim().slice(0, 14);
async function top(n = 10) {
  const r = (await R.pipeline([['ZREVRANGE', KEY, '0', String(n - 1), 'WITHSCORES']])) || [[]];
  const a = r[0] || [], out = []; for (let i = 0; i < a.length; i += 2) out.push({ n: a[i], s: Math.floor(+a[i + 1]) }); return out;
}
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!R.enabled) return req.method === 'GET' ? res.status(200).json({ top: [] }) : res.status(503).json({ error: 'Leaderboard offline' });
  if (req.method === 'GET') return res.status(200).json({ top: await top(10) });
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } } b = b || {};
  const name = clean(b.n), s = Math.floor(+b.s || 0), t = Math.floor(+b.t || 0);
  if (!name) return res.status(400).json({ error: 'Type a name first' });
  if (BAD.test(name.replace(/[^a-z]/gi, ''))) return res.status(400).json({ error: 'Please pick a different name' });
  if (s < 1 || s > 5000000) return res.status(400).json({ error: 'Invalid score' });
  if (t < 3 || s > t * 420 + 12000) return res.status(400).json({ error: 'That score looks off' });
  if (await R.limited('wb:' + R.ipOf(req), 12, 3600)) return res.status(429).json({ error: 'Too many saves. Try later.' });
  await R.pipeline([['ZADD', KEY, 'GT', String(s), name]]);
  const rk = (await R.pipeline([['ZREVRANK', KEY, name]])) || [];
  res.status(200).json({ ok: true, name, rank: rk[0] != null ? rk[0] + 1 : null });
};
module.exports.top = top;
