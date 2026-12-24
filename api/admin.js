// Admin CMS API for /admin. Every call needs the admin password (header x-pass).
const R = require('./_redis.js');
const A = require('./_auth.js');
const C = require('./_cms.js');
const body = (req) => { let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } } return b || {}; };

async function log(what, act) {
  const l = C.j((await R.pipeline([['GET', 'cms:log']]) || [])[0], []);
  l.unshift({ t: new Date().toISOString(), what: C.str(what, 120), act });
  await R.pipeline([['SET', 'cms:log', JSON.stringify(l.slice(0, 40))]]);
}
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  if (!(await A.requireAdmin(req, res))) return;
  if (!R.enabled) return res.status(503).json({ error: 'Database not connected. Add Upstash Redis to this Vercel project.' });

  if (req.method === 'GET') {
    const s = req.query.s;
    if (s === 'stats') {
      const z = (a) => { const o = []; for (let i = 0; i < (a || []).length; i += 2) o.push({ k: a[i], n: +a[i + 1] }); return o; };
      const h = (a) => { const o = {}; for (let i = 0; i < (a || []).length; i += 2) o[a[i]] = +a[i + 1]; return o; };
      const day = new Date(Date.now() + 6 * 3600e3).toISOString().slice(0, 10);
      const r = (await R.pipeline([['GET', 'site:views'], ['HGETALL', 'views:days'], ['HGETALL', 'visits:days'], ['ZREVRANGE', 'views:pages', '0', '24', 'WITHSCORES'], ['ZREVRANGE', 'views:cc', '0', '24', 'WITHSCORES'], ['ZREVRANGE', 'views:dev', '0', '5', 'WITHSCORES'], ['ZREVRANGE', 'views:ref', '0', '24', 'WITHSCORES'], ['ZREVRANGE', 'views:land', '0', '14', 'WITHSCORES'], ['ZREVRANGE', 'views:pd:' + day, '0', '9', 'WITHSCORES'], ['GET', 'cms:posts'], ['GET', 'cms:log']])) || [];
      return res.status(200).json({ views: +r[0] || 0, days: h(r[1]), visits: h(r[2]), pages: z(r[3]), cc: z(r[4]), dev: z(r[5]), ref: z(r[6]), land: z(r[7]), today: z(r[8]), posts: C.j(r[9], []).length, log: C.j(r[10], []) });
    }
    if (s === 'overview') {
      const [views, days, pages, posts, testi] = (await R.pipeline([['GET', 'site:views'], ['HGETALL', 'views:days'], ['ZREVRANGE', 'views:pages', '0', '9', 'WITHSCORES'], ['GET', 'cms:posts'], ['GET', 'cms:testimonials']])) || [];
      const d = {}; for (let i = 0; i < (days || []).length; i += 2) d[days[i]] = +days[i + 1];
      const top = []; for (let i = 0; i < (pages || []).length; i += 2) top.push({ p: pages[i], n: +pages[i + 1] });
      return res.status(200).json({ views: +views || 0, days: d, top, posts: C.j(posts, []).length, testimonials: (C.j(testi, null) || []).length });
    }
    if (s === 'lb') { const r = (await R.pipeline([['ZREVRANGE', 'wb:lb', '0', '199', 'WITHSCORES']])) || [[]]; const a = r[0] || [], out = []; for (let i = 0; i < a.length; i += 2) out.push({ n: a[i], s: Math.floor(+a[i + 1]) }); return res.status(200).json({ rows: out }); }
    if (s === 'all') return res.status(200).json(await C.bundle());
    return res.status(400).json({ error: 'Unknown section' });
  }

  if (req.method === 'POST') {
    const b = body(req);
    if (b.action === 'savepost' && b.post) {
      const p = C.cleanPost(b.post);
      if (!p.title || !p.slug || !p.body) return res.status(400).json({ error: 'Title and body are required.' });
      const all = C.j((await R.pipeline([['GET', 'cms:posts']]) || [])[0], []);
      const i = all.findIndex((x) => x.slug === (b.oldSlug || p.slug));
      if (i >= 0) all[i] = p; else { if (all.some((x) => x.slug === p.slug)) return res.status(409).json({ error: 'A post with that link already exists.' }); all.unshift(p); }
      const json = JSON.stringify(all.slice(0, 200));
      if (json.length > 900000) return res.status(413).json({ error: 'Too much content. Shorten posts or remove old ones.' });
      await R.pipeline([['SET', 'cms:posts', json]]); await log('Blog: ' + p.title, p.hidden ? 'Draft saved' : p.publishAt ? 'Scheduled / published' : 'Published');
      return res.status(200).json({ ok: true, slug: p.slug });
    }
    if (b.action === 'delpost' && b.slug) {
      const all = C.j((await R.pipeline([['GET', 'cms:posts']]) || [])[0], []).filter((x) => x.slug !== b.slug);
      await R.pipeline([['SET', 'cms:posts', JSON.stringify(all)]]);
      return res.status(200).json({ ok: true });
    }
    if (b.action === 'hidestatic' && Array.isArray(b.slugs)) {
      await R.pipeline([['SET', 'cms:hidestatic', JSON.stringify(b.slugs.slice(0, 100).map((x) => C.slugify(x)))]]);
      return res.status(200).json({ ok: true });
    }
    if (b.action === 'savetesti' && Array.isArray(b.items)) {
      const items = b.items.slice(0, 40).map(C.cleanTesti).filter((t) => t.q && t.who);
      await R.pipeline([['SET', 'cms:testimonials', JSON.stringify(items)]]);
      return res.status(200).json({ ok: true, count: items.length });
    }
    if (b.action === 'resettesti') { await R.pipeline([['DEL', 'cms:testimonials']]); return res.status(200).json({ ok: true }); }
    if (b.action === 'savestats' && Array.isArray(b.items)) {
      const items = b.items.slice(0, 8).map((s) => ({ n: Math.max(0, Math.min(1e9, parseInt(s.n, 10) || 0)), suffix: C.str(s.suffix, 4), label: C.str(s.label, 40).trim() })).filter((s) => s.label);
      await R.pipeline([['SET', 'cms:stats', JSON.stringify(items)]]);
      return res.status(200).json({ ok: true });
    }
    if (b.action === 'resetstats') { await R.pipeline([['DEL', 'cms:stats']]); return res.status(200).json({ ok: true }); }
    if (b.action === 'savenotice') {
      const n = { on: !!b.on, text: C.str(b.text, 200).trim(), link: /^(https:\/\/|\/)[^\s"'<>]*$/.test(b.link || '') ? C.str(b.link, 300) : '' };
      await R.pipeline([['SET', 'cms:notice', JSON.stringify(n)]]); await log('Notice bar', n.on ? 'Turned on' : 'Turned off');
      return res.status(200).json({ ok: true });
    }
    if (b.action === 'dellb' && b.name) { await R.pipeline([['ZREM', 'wb:lb', C.str(b.name, 40)]]); await log('Game leaderboard', 'Removed ' + C.str(b.name, 20)); return res.status(200).json({ ok: true }); }
    if (b.action === 'clearlb') { await R.pipeline([['DEL', 'wb:lb']]); await log('Game leaderboard', 'Cleared'); return res.status(200).json({ ok: true }); }
    if (b.action === 'savesite' && C.SITE_KEYS.includes(b.key)) {
      const site = C.j((await R.pipeline([['GET', 'cms:site']]) || [])[0], {});
      site[b.key] = C.cleanVal(b.value, 0);
      const json = JSON.stringify(site);
      if (json.length > 900000) return res.status(413).json({ error: 'Too much content in site sections.' });
      await R.pipeline([['SET', 'cms:site', json]]); await log(b.key, 'Saved');
      return res.status(200).json({ ok: true });
    }
    if (b.action === 'resetsite' && C.SITE_KEYS.includes(b.key)) {
      const site = C.j((await R.pipeline([['GET', 'cms:site']]) || [])[0], {}); delete site[b.key];
      await R.pipeline([['SET', 'cms:site', JSON.stringify(site)]]); await log(b.key, 'Reset to original');
      return res.status(200).json({ ok: true });
    }
    return res.status(400).json({ error: 'Unknown action' });
  }
  res.status(405).json({ error: 'Method not allowed' });
};
