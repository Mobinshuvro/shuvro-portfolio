// Shared CMS helpers: sanitising and the public content bundle.
const R = require('./_redis.js');
const str = (v, n) => String(v == null ? '' : v).slice(0, n);
const esc = (t) => str(t, 5000).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slugify = (t) => str(t, 120).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
const okImg = (u) => /^https:\/\/[\w.-]+\/[^\s"'<>]*$/.test(u || '') || /^\/[\w\-./]+\.(jpe?g|png|webp)$/.test(u || '');

// Admin-written HTML: allow a small set of tags, drop scripts, styles, event handlers and javascript: links.
function cleanHtml(h) {
  h = str(h, 120000);
  h = h.replace(/<\s*(script|style|iframe|object|embed|form|input|button|textarea|select|link|meta)[\s\S]*?(<\s*\/\s*\1\s*>|\/?>)/gi, '');
  h = h.replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '');
  h = h.replace(/(href|src)\s*=\s*("|')\s*(javascript|data|vbscript):[^"']*\2/gi, '$1="#"');
  const allowed = /^(p|br|b|strong|i|em|u|a|ul|ol|li|h2|h3|h4|blockquote|img|figure|figcaption|div|span|hr|code|pre|table|thead|tbody|tr|th|td)$/i;
  h = h.replace(/<\/?\s*([a-z0-9]+)([^>]*)>/gi, (m, tag) => (allowed.test(tag) ? m : ''));
  h = h.replace(/<a\s([^>]*?)>/gi, (m, attrs) => (/target=/.test(attrs) ? m : `<a ${attrs} target="_blank" rel="noopener">`));
  return h;
}

function cleanPost(p) {
  const title = str(p.title, 160).replace(/<[^>]*>/g, '').trim();
  return {
    slug: slugify(p.slug || title), title, cat: str(p.cat, 40).trim() || 'Notes', date: /^\d{4}-\d{2}-\d{2}$/.test(p.date || '') ? p.date : new Date().toISOString().slice(0, 10),
    read: Math.max(1, Math.min(30, parseInt(p.read, 10) || 4)), excerpt: str(p.excerpt, 300).trim(), seo: str(p.seo, 70).trim(),
    cover: okImg(p.cover) ? str(p.cover, 400) : '', body: cleanHtml(p.body), hidden: !!p.hidden,
    publishAt: /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(p.publishAt || '') ? str(p.publishAt, 25) : '',
    seoDesc: str(p.seoDesc, 170).trim(), tags: (Array.isArray(p.tags) ? p.tags : String(p.tags || '').split(',')).map((t) => str(t, 30).trim()).filter(Boolean).slice(0, 8),
    updated: new Date().toISOString()
  };
}
function cleanTesti(t) {
  return { q: str(t.q, 600).trim(), who: str(t.who, 80).trim(), role: str(t.role, 120).trim(), img: okImg(t.img) ? str(t.img, 400) : '', hidden: !!t.hidden };
}
const j = (raw, d) => { try { return raw ? JSON.parse(raw) : d; } catch (e) { return d; } };

async function bundle() {
  const [posts, testi, stats, notice, hide, site] = (await R.pipeline([['GET', 'cms:posts'], ['GET', 'cms:testimonials'], ['GET', 'cms:stats'], ['GET', 'cms:notice'], ['GET', 'cms:hidestatic'], ['GET', 'cms:site']])) || [];
  return { posts: j(posts, []), testimonials: j(testi, null), stats: j(stats, null), notice: j(notice, null), hideStatic: j(hide, []), site: j(site, {}) };
}
// A post is public when not hidden and its publish time (Dhaka) has passed.
const live = (p) => !p.hidden && (!p.publishAt || new Date(p.publishAt + '+06:00').getTime() <= Date.now());
// Site keys the admin may override, and a deep cleaner for their values.
const SITE_KEYS = ['name','short','title','mission','email','photo','photoSmall','typing','socials','club','rotaPhotos','stats','roles','ventures','timeline','sdgWork','projects','volunteer','causes','awards','certificates','albums','gallery','testimonials','media','partners','events','speaking','speakingPhotos','experience','education','skills','personal'];
function cleanVal(v, d) {
  if (d > 6) return null;
  if (typeof v === 'string') return str(v, 4000).replace(/<\s*\/?\s*(script|style|iframe|object|embed)[^>]*>/gi, '').replace(/\son\w+\s*=/gi, ' data-x=').replace(/javascript:/gi, '');
  if (typeof v === 'number') return isFinite(v) ? v : 0;
  if (typeof v === 'boolean' || v === null) return v;
  if (Array.isArray(v)) return v.slice(0, 400).map((x) => cleanVal(x, d + 1));
  if (typeof v === 'object') { const o = {}; Object.keys(v).slice(0, 80).forEach((k) => { o[str(k, 60)] = cleanVal(v[k], d + 1); }); return o; }
  return null;
}
module.exports = { live, SITE_KEYS, cleanVal, str, esc, slugify, okImg, cleanHtml, cleanPost, cleanTesti, bundle, j };
