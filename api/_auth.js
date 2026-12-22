// One admin password for every private tool. Header: x-pass.
// Uses ADMIN_PASSWORD (falls back to the old INSIGHTS_PASSWORD until it's set).
const crypto = require('crypto');
const R = require('./_redis.js');

const secret = () => process.env.ADMIN_PASSWORD || process.env.INSIGHTS_PASSWORD || '';
const h = x => crypto.createHash('sha256').update(String(x)).digest();
const match = got => { const s = secret(); return !!s && crypto.timingSafeEqual(h(got), h(s)); };

// returns true if allowed; otherwise sends the error response and returns false
async function requireAdmin(req, res) {
    if (!secret()) { res.status(503).json({ error: 'Set ADMIN_PASSWORD in Vercel first.' }); return false; }
    const ip = R.ipOf(req);
    const got = String(req.headers['x-pass'] || '');
    if (match(got)) return true;
    if (await R.limited('admfail:' + ip, 10, 900)) { res.status(429).json({ error: 'Too many wrong tries. Wait 15 minutes.' }); return false; }
    res.status(401).json({ error: 'Wrong password.' });
    return false;
}

module.exports = { requireAdmin, match };
