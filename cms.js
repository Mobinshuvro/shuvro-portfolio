/* cms.js: merges live CMS content (from /admin) into the static site, and counts page views. */
(() => {
  const S = window.SITE; if (!S) return;
  try { if (!/^\/admin/.test(location.pathname)) fetch('/api/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ p: location.pathname, r: document.referrer, n: (() => { try { if (sessionStorage.getItem('ms-v')) return 0; sessionStorage.setItem('ms-v', '1'); return 1; } catch (e) { return 0; } })() }), keepalive: true }).catch(() => {}); } catch (e) {}
  fetch('/api/content').then((r) => (r.ok ? r.json() : null)).then((c) => {
    if (!c || !c.enabled) return;
    const R = window.__R || {}, $$ = (s) => [...document.querySelectorAll(s)];
    const redo = (name) => $$('[data-render="' + name + '"]').forEach((el) => { if (!R[name]) return; el.innerHTML = R[name](el); el.querySelectorAll('.reveal').forEach((x) => x.classList.add('in')); });
    // posts: add CMS posts, hide static ones the admin hid
    // full-site overrides from the admin panel
    const site = c.site || {}, sj = JSON.stringify(site);
    try { localStorage.setItem('ms-site', JSON.stringify({ site })); } catch (e) {}
    if (sj !== (window.__siteSeen || '{}') && window.__applySite) {
      window.__applySite(site);
      Object.keys(R).forEach((n) => { if (n !== 'posts') redo(n); });
    }
    const hero = () => { const m = document.querySelector('.hero-mission'); if (m && S.mission) m.textContent = S.mission;
      const h = document.querySelector('.hero-name'); if (h && site.name) { const w = S.name.trim().split(/\s+/), last = w.pop(), pre = w.join(' ');
        h.setAttribute('aria-label', S.name); h.innerHTML = (pre ? '<span class="pre">' + pre.replace(/</g, '&lt;') + '</span> ' : '') + '<span class="it shimmer">' + last.replace(/</g, '&lt;') + '</span>'; }
      if (site.email) document.querySelectorAll('a[href^="mailto:"]').forEach((a) => { const old = a.getAttribute('href').slice(7); a.href = 'mailto:' + S.email; a.childNodes.forEach((n) => { if (n.nodeType === 3 && n.textContent.includes(old)) n.textContent = n.textContent.replace(old, S.email); }); }); };
    hero();
    const hide = new Set(c.hideStatic || []);
    const extra = (c.posts || []).map((p) => ({ slug: p.slug, title: p.title, cat: p.cat, date: p.date, read: p.read, excerpt: p.excerpt, photo: p.cover || '' }));
    if (extra.length || hide.size) {
      S.posts = extra.concat(S.posts.filter((p) => !hide.has(p.slug) && !extra.some((e) => e.slug === p.slug))).sort((a, b) => (a.date < b.date ? 1 : -1));
      redo('posts');
      const kr = document.getElementById('keepReading');
      if (kr && window.postCard) { const cur = kr.dataset.slug; kr.innerHTML = S.posts.filter((p) => p.slug !== cur).slice(0, 3).map(window.postCard).join(''); kr.querySelectorAll('.reveal').forEach((x) => x.classList.add('in')); }
    }
    if (c.testimonials && c.testimonials.length && !site.testimonials) { S.testimonials = c.testimonials; redo('testimonials'); }
    if (c.stats && c.stats.length && !site.stats) {
      S.stats = c.stats;
      $$('[data-render="stats"]').forEach((el) => { const nums = el.querySelectorAll('[data-count]');
        if (nums.length === c.stats.length) c.stats.forEach((s, i) => { const n = nums[i]; n.dataset.count = s.n; if (n.textContent !== '0') n.textContent = s.n.toLocaleString('en-US'); const st = n.closest('.stat'); const lab = st && st.querySelector('.lbl'); if (lab && lab !== n) lab.textContent = s.label; });
        else { el.innerHTML = R.stats ? R.stats(el) : el.innerHTML; } });
    }
    if (c.notice && c.notice.text && !sessionStorage.getItem('ms-notice-x')) {
      const b = document.createElement('div'); b.className = 'site-notice';
      b.innerHTML = (c.notice.link ? '<a href="' + c.notice.link + '">' : '<span>') + c.notice.text.replace(/</g, '&lt;') + (c.notice.link ? ' →</a>' : '</span>') + '<button aria-label="Dismiss">×</button>';
      b.querySelector('button').onclick = () => { b.remove(); try { sessionStorage.setItem('ms-notice-x', '1'); } catch (e) {} };
      document.body.appendChild(b); requestAnimationFrame(() => b.classList.add('in'));
    }
  }).catch(() => {});
})();
