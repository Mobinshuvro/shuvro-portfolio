// Research Topic Finder (projects page). Talks to /api/research.
(function () {
  var form = document.getElementById('rfForm'); if (!form) return;
  var out = document.getElementById('rfOut'), btn = document.getElementById('rfGo'), last = null, seen = [];
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var gs = function (k) { return 'https://scholar.google.com/scholar?q=' + encodeURIComponent(k); };
  var COPY = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';

  var timers = [];
  function clearT() { timers.forEach(clearTimeout); timers = []; }
  // Staged "research" loader: runs for at least `ms`, narrating each stage with the user's own inputs.
  function loading(body, ms) {
    clearT();
    var F = String(body.field || 'your field').trim().slice(0, 60), A = String(body.interest || '').trim().slice(0, 60),
      C = String(body.country || body.context || '').trim().slice(0, 40), L = String(body.level || 'project').replace("'", '’');
    var lines = [
      'Reading your brief: a ' + L + ' in ' + F,
      'Mapping the main branches of ' + F,
      A ? 'Narrowing in on ' + A : 'Narrowing to the most promising sub-topics',
      'Building Google Scholar search angles for ' + F,
      'Weighing what recent studies already cover',
      'Comparing the methods and samples used so far',
      C ? 'Finding the gap in the ' + C + ' context' : 'Finding the gap that fits your context',
      'Testing each gap: brand new, or not done in depth?',
      'Checking what is feasible for a ' + L,
      'Writing exact titles and ranking the best one'
    ];
    out.innerHTML = '<div class="rf-load card" role="status" aria-live="polite"><div class="rl-top"><div class="rl-radar" aria-hidden="true"><i></i><i></i><i></i><b></b></div>' +
      '<div class="rl-head"><p class="rl-kick">Researching</p><p class="rl-now" id="rlNow">' + esc(lines[0]) + '</p>' +
      '<div class="rl-bar"><i id="rlBar"></i></div><p class="rl-meta"><span id="rlPct">0%</span><span id="rlEta"></span></p></div></div>' +
      '<ol class="rl-log">' + lines.map(function (l, i) { return '<li id="rl' + i + '"><span class="rl-ic" aria-hidden="true"></span>' + esc(l) + '</li>'; }).join('') + '</ol></div>';
    var t0 = performance.now(), bar = document.getElementById('rlBar'), pct = document.getElementById('rlPct'), eta = document.getElementById('rlEta'), now = document.getElementById('rlNow');
    lines.forEach(function (l, i) {
      timers.push(setTimeout(function () {
        var li = document.getElementById('rl' + i); if (!li) return;
        if (i) { var prev = document.getElementById('rl' + (i - 1)); prev && prev.classList.replace('on', 'ok'); }
        li.classList.add('on'); now.textContent = l; now.classList.remove('swap'); void now.offsetWidth; now.classList.add('swap');
      }, i * ms / lines.length));
    });
    (function tick() {
      if (!document.getElementById('rlBar')) return;
      var f = Math.min(1, (performance.now() - t0) / ms), p = Math.round(f * 96);
      bar.style.width = p + '%'; pct.textContent = p + '%'; eta.textContent = f < 1 ? 'about ' + Math.max(1, Math.ceil((ms - (performance.now() - t0)) / 1000)) + 's left' : 'almost there';
      if (f < 1) timers.push(setTimeout(tick, 200));
    })();
  }
  function finishLoad(cb) {
    clearT();
    var box = out.querySelector('.rf-load'); if (!box) return cb();
    box.querySelectorAll('.rl-log li').forEach(function (li) { li.classList.remove('on'); li.classList.add('ok'); });
    var bar = document.getElementById('rlBar'); if (bar) bar.style.width = '100%'; var p = document.getElementById('rlPct'); if (p) p.textContent = '100%';
    box.classList.add('found'); var n = document.getElementById('rlNow'); if (n) n.textContent = 'Found it! Here are your best topics.';
    timers.push(setTimeout(cb, 1300));
  }
  function message(kind, title, text) {
    out.innerHTML = '<div class="rf-msg card rf-' + kind + '" role="alert"><span class="rf-msg-ic" aria-hidden="true">' + (kind === 'off' ? '⏻' : '!') + '</span><div><h3>' + esc(title) + '</h3><p>' + esc(text) + '</p></div></div>';
  }
  function render(d, more) {
    var b = d.breakdown || {}, best = d.best_pick || {};
    var html = '<div class="rf-res" tabindex="-1">' +
      '<div class="rf-chain card"><span class="rf-lbl">Your path: area → topic → gap</span><ol>' +
      '<li><small>Area</small><b>' + esc(b.area) + '</b></li><li><small>Topic</small><b>' + esc(b.topic) + '</b></li><li><small>Gap</small><b>' + esc(b.gap) + '</b></li></ol></div>' +
      '<div class="rf-ideas">' + d.ideas.map(function (it, i) {
        var isBest = i === best.index;
        return '<article class="rf-idea card' + (isBest ? ' best' : '') + '" style="--i:' + i + '">' +
          (isBest ? '<span class="rf-badge">★ Best pick</span>' : '') +
          '<div class="rf-ih"><span class="rf-n">' + (i + 1) + '</span><h3>' + esc(it.title) + '</h3>' +
          '<button type="button" class="rf-copy" data-t="' + esc(it.title) + '" aria-label="Copy title ' + (i + 1) + '">' + COPY + '<span>Copy</span></button></div>' +
          (isBest && best.reason ? '<p class="rf-why-best"><b>Why this one:</b> ' + esc(best.reason) + '</p>' : '') +
          '<dl><div><dt>Gap it fills</dt><dd>' + esc(it.gap) + '</dd></div>' +
          '<div><dt>Why it is new</dt><dd>' + esc(it.why_new) + '</dd></div>' +
          '<div><dt>Suggested method</dt><dd>' + esc(it.method) + '</dd></div>' +
          '<div><dt>Feasibility</dt><dd>' + esc(it.feasibility) + '</dd></div></dl>' +
          '<div class="rf-kw">' + (it.keywords || []).map(function (k) { return '<a href="' + gs(k) + '" target="_blank" rel="noopener">' + esc(k) + ' ↗</a>'; }).join('') + '</div></article>';
      }).join('') + '</div>' +
      '<div class="rf-foot"><button type="button" class="btn btn-primary" id="rfMore">More ideas ↻</button>' +
      '<p class="rf-disc">AI suggestions, not a literature review. Search each title on Google Scholar and check recent papers before you commit, a gap can close fast.</p></div></div>';
    out.innerHTML = html;
    var r = out.querySelector('.rf-res'); if (r) { r.focus({ preventScroll: true }); if (more || window.innerWidth < 900) r.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }

  function send(more) {
    var fd = new FormData(form), body = {};
    fd.forEach(function (v, k) { body[k] = v; });
    if (!String(body.field || '').trim()) { form.field.focus(); form.field.setAttribute('aria-invalid', 'true'); return; }
    form.field.removeAttribute('aria-invalid');
    if (more) body.avoid = seen.slice(-15); else seen = [];
    btn.disabled = true; btn.classList.add('busy'); var mb = document.getElementById('rfMore'); if (mb) mb.disabled = true;
    var ms = (more ? 18 : 24) * 1000 + Math.random() * 14000, t0 = Date.now();
    loading(body, ms);
    var wait = function (min) { return new Promise(function (r) { setTimeout(r, Math.max(0, min - (Date.now() - t0))); }); };
    fetch('/api/research', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { s: r.status, j: j }; }); })
      .then(function (x) { return wait(x.s === 200 ? ms : 2500).then(function () { return x; }); })
      .then(function (x) {
        if (x.s === 200 && x.j.ideas) { last = x.j; x.j.ideas.forEach(function (i) { seen.push(i.title); }); finishLoad(function () { render(x.j, more); }); return; }
        clearT();
        if (x.s === 503 && x.j.code === 'not_configured') message('off', 'Almost ready', x.j.error || 'The research tool is not switched on yet.');
        else message('err', 'Hmm, that did not work', x.j.error || 'Please try again in a moment.');
      })
      .catch(function () { clearT(); message('err', 'You seem to be offline', 'Check your connection and try again.'); })
      .then(function () { btn.disabled = false; btn.classList.remove('busy'); });
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); send(false); });
  out.addEventListener('click', function (e) {
    var c = e.target.closest('.rf-copy');
    if (c) {
      var t = c.getAttribute('data-t'), done = function () { c.classList.add('ok'); c.querySelector('span').textContent = 'Copied'; setTimeout(function () { c.classList.remove('ok'); c.querySelector('span').textContent = 'Copy'; }, 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, done); else { var ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (er) {} ta.remove(); done(); }
    }
    if (e.target.closest('#rfMore')) send(true);
  });
})();
