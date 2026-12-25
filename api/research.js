// Research Topic Finder. POST {field, interest, level, country, method, notes, avoid?} -> research topic ideas from xAI Grok.
// Env: GROQ_API_KEY (Groq, free tier) or XAI_API_KEY (xAI Grok). Optional GROQ_MODEL / XAI_MODEL.
const R = require('./_redis.js');

const LEVELS = ['Undergraduate thesis', "Master's thesis", 'PhD', 'Journal paper', 'Class project'];
const METHODS = ['any', 'qualitative', 'quantitative', 'mixed', 'review'];
const TIMEOUT_MS = 45000;

const clip = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const txt = (v, n) => clip(typeof v === 'string' ? v : '', n).replace(/\s*[\u2014\u2013]\s*/g, ', ').replace(/<[^>]*>/g, '').replace(/[<>]/g, '');

function parseBody(req) {
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = null; } }
  return b && typeof b === 'object' ? b : {};
}

function validate(b) {
  const field = clip(b.field, 120);
  if (field.length < 2) return { error: 'Tell us your field or broad area first.' };
  const level = LEVELS.includes(b.level) ? b.level : "Master's thesis";
  const method = METHODS.includes(b.method) ? b.method : 'any';
  const avoid = Array.isArray(b.avoid) ? b.avoid.slice(0, 15).map(x => clip(x, 200)).filter(Boolean) : [];
  return { field, interest: clip(b.interest, 200), level, method, country: clip(b.country, 80), notes: clip(b.notes, 600), avoid };
}

function buildMessages(q) {
  const sys = [
    'You are an experienced research supervisor who helps students find original, feasible research topics.',
    'Method: 1) pick one broad area, 2) narrow to a specific topic, 3) read about it, 4) review the literature, 5) find a gap or loophole in that literature, 6) that gap is the research topic: not done before, or done but not elaborately.',
    'Be concrete and honest. Do not invent citations, authors or statistics. Never use em dashes.',
    'Reply with ONLY a JSON object of this shape:',
    '{"breakdown":{"area":string,"topic":string,"gap":string},"ideas":[{"title":string,"gap":string,"why_new":string,"method":string,"keywords":[string],"feasibility":string}],"best_pick":{"index":number,"reason":string}}',
    'Give 4 ideas (3 minimum, 5 maximum). title: an exact, specific research title. gap: 1-2 sentences on the gap it fills. why_new: why it is new or under-explored. method: suggested method and data. keywords: 3-5 search keywords. feasibility: realistic note on time, data access and difficulty for the level. best_pick.index is 0-based.'
  ].join('\n');
  const user = [
    'Field / broad area: ' + q.field,
    q.interest && 'Interest / angle: ' + q.interest,
    'Level: ' + q.level,
    q.country && 'Country / context: ' + q.country,
    'Method preference: ' + q.method,
    q.notes && 'Notes: ' + q.notes,
    q.avoid.length && 'Give fresh ideas that differ from these earlier titles: ' + q.avoid.join(' | ')
  ].filter(Boolean).join('\n');
  return [{ role: 'system', content: sys }, { role: 'user', content: user }];
}

function sanitize(raw) {
  let j = raw;
  if (typeof j === 'string') {
    const s = j.replace(/^```(?:json)?\s*|\s*```$/g, '');
    try { j = JSON.parse(s); } catch (e) { const m = s.match(/\{[\s\S]*\}/); try { j = m ? JSON.parse(m[0]) : null; } catch (e2) { j = null; } }
  }
  if (!j || typeof j !== 'object') return null;
  const ideas = (Array.isArray(j.ideas) ? j.ideas : []).map(i => i && typeof i === 'object' ? {
    title: txt(i.title, 260), gap: txt(i.gap, 500), why_new: txt(i.why_new, 500), method: txt(i.method, 400),
    keywords: (Array.isArray(i.keywords) ? i.keywords : []).map(k => txt(k, 60)).filter(Boolean).slice(0, 5),
    feasibility: txt(i.feasibility, 400)
  } : null).filter(i => i && i.title && i.gap).slice(0, 5);
  if (ideas.length < 1) return null;
  const b = j.breakdown && typeof j.breakdown === 'object' ? j.breakdown : {};
  let idx = Math.floor(Number(j.best_pick && j.best_pick.index));
  if (!(idx >= 0 && idx < ideas.length)) idx = 0;
  return {
    breakdown: { area: txt(b.area, 160), topic: txt(b.topic, 220), gap: txt(b.gap, 400) },
    ideas,
    best_pick: { index: idx, reason: txt(j.best_pick && j.best_pick.reason, 400) }
  };
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Method not allowed' }); }
  const groq = !!process.env.GROQ_API_KEY, key = process.env.GROQ_API_KEY || process.env.XAI_API_KEY;
  const url = groq ? 'https://api.groq.com/openai/v1/chat/completions' : 'https://api.x.ai/v1/chat/completions';
  const models = groq ? [process.env.GROQ_MODEL, 'openai/gpt-oss-120b', 'openai/gpt-oss-20b', 'qwen/qwen3.8-27b'].filter(Boolean) : [process.env.XAI_MODEL || 'grok-4.7'];
  if (!key) return res.status(503).json({ error: 'The research tool is not switched on yet.', code: 'not_configured' });
  const q = validate(parseBody(req));
  if (q.error) return res.status(400).json({ error: q.error });
  if (R.enabled && await R.limited('rs:' + R.ipOf(req), 8, 3600))
    return res.status(429).json({ error: 'You have asked for a lot of ideas this hour. Please try again a bit later.' });

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    let r;
    for (const model of models) { // try the next model if one is retired or unavailable
      r = await fetch(url, {
        method: 'POST', signal: ctrl.signal,
        headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
        body: JSON.stringify({ model, messages: buildMessages(q), response_format: { type: 'json_object' }, temperature: q.avoid.length ? 0.9 : 0.7, max_tokens: 4000 })
      });
      if (r.ok || ![400, 404].includes(r.status)) break;
      console.error('model failed', model, r.status);
    }
    if (!r.ok) {
      console.error('xai status', r.status);
      if (r.status === 429) return res.status(503).json({ error: 'The idea engine is busy right now. Please try again in a minute.' });
      return res.status(502).json({ error: 'Could not reach the idea engine. Please try again.' });
    }
    const data = await r.json();
    const out = sanitize(data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content);
    if (!out) return res.status(502).json({ error: 'The answer came back garbled. Please try again.' });
    return res.status(200).json(out);
  } catch (e) {
    if (e && e.name === 'AbortError') return res.status(504).json({ error: 'That took too long. Please try again.' });
    console.error('xai error', e && e.message);
    return res.status(502).json({ error: 'Something went wrong. Please try again.' });
  } finally { clearTimeout(timer); }
};
module.exports._sanitize = sanitize;
module.exports._validate = validate;
