// Public, cached CMS content for the site (posts, testimonials, stats, notice, site overrides).
const R = require('./_redis.js');
const C = require('./_cms.js');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'public, s-maxage=30, stale-while-revalidate=300');
  if (!R.enabled) return res.status(200).json({ enabled: false });
  const b = await C.bundle();
  const posts = (b.posts || []).filter(C.live).map(({ body, hidden, ...rest }) => rest);
  const testimonials = b.testimonials ? b.testimonials.filter((t) => !t.hidden) : null;
  const notice = b.notice && b.notice.on && b.notice.text ? b.notice : null;
  res.status(200).json({ enabled: true, posts, testimonials, stats: b.stats, notice, hideStatic: b.hideStatic || [], site: b.site || {} });
};
