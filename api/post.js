// Renders a CMS blog post with the same template as the built posts.
const R = require('./_redis.js');
const C = require('./_cms.js');
const TPL = require('./_tpl.js');
const BASE = 'https://mobinshuvro.com';
module.exports = async (req, res) => {
  const slug = C.slugify(req.query.slug || '');
  const notFound = () => { res.setHeader('Cache-Control', 'no-store'); res.writeHead(302, { Location: '/404' }); res.end(); };
  if (!slug || !R.enabled) return notFound();
  const b = await C.bundle();
  const p = (b.posts || []).find((x) => x.slug === slug && C.live(x));
  if (!p) return notFound();
  const d = new Date(p.date + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  let cover = p.cover || '/img/og.jpg';
  if (/^https:\/\/images\.unsplash\.com\/photo-/.test(cover) && !/[?&]w=/.test(cover)) cover += (cover.includes('?') ? '&' : '?') + 'auto=format&fit=crop&w=1400&h=735&q=75';
  const abs = /^https?:/.test(cover) ? cover : BASE + cover;
  const html = TPL.split(BASE + '__COVER__').join(abs).split('__COVER__').join(cover).split('__OG__').join('/img/og.jpg')
    .split('__SEO__').join(C.esc(p.seo || p.title + ' | Mobin Shuvro')).split('__TITLE__').join(C.esc(p.title)).split('__DESC__').join(C.esc(p.seoDesc || p.excerpt || p.title))
    .split('__SLUG__').join(p.slug).split('__CAT__').join(C.esc(p.cat)).split('__DATEH__').join(d).split('__DATE__').join(p.date).split('__READ__').join(String(p.read))
    .split('__BODY__').join(p.body);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=600');
  res.status(200).send(html);
};
