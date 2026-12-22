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
    cover: okImg(p.cover) ? str(p.cover, 400) : '', body: cleanHtml(p.body), hidden: !!p.hidden
  };
}
function cleanTesti(t) {
  return { q: str(t.q, 600).trim(), who: str(t.who, 80).trim(), role: str(t.role, 120).trim(), img: okImg(t.img) ? str(t.img, 400) : '', hidden: !!t.hidden };
}
const j = (raw, d) => { try { return raw ? JSON.parse(raw) : d; } catch (e) { return d; } };

async function bundle() {
  const [posts, testi, stats, notice, hide] = (await R.pipeline([['GET', 'cms:posts'], ['GET', 'cms:testimonials'], ['GET', 'cms:stats'], ['GET', 'cms:notice'], ['GET', 'cms:hidestatic']])) || [];
  return { posts: j(posts, []), testimonials: j(testi, null), stats: j(stats, null), notice: j(notice, null), hideStatic: j(hide, []) };
}
module.exports = { str, esc, slugify, okImg, cleanHtml, cleanPost, cleanTesti, bundle, j };
