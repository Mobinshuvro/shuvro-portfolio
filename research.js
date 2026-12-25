// Research Topic Finder (projects page). Talks to /api/research.
(function () {
  var form = document.getElementById('rfForm'); if (!form) return;
  var out = document.getElementById('rfOut'), btn = document.getElementById('rfGo'), last = null, seen = [];
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var gs = function (k) { return 'https://scholar.google.com/scholar?q=' + encodeURIComponent(k); };
  var COPY = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';

  function loading() {
    var steps = ['Picking the broad area', 'Narrowing to a topic', 'Scanning what is already studied', 'Hunting for the gap', 'Writing exact titles'];
    out.innerHTML = '<div class="rf-load card" role="status"><div class="rf-orb" aria-hidden="true"></div><p class="rf-load-t">Finding your research gap…</p><ol class="rf-load-s">' +
      steps.map(function (s, i) { return '<li style="--d:' + (i * 1.6) + 's">' + s + '</li>'; }).join('') + '</ol>' +
      '<div class="rf-skel" aria-hidden="true"><i></i><i></i><i></i></div></div>';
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
    loading();
    fetch('/api/research', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { s: r.status, j: j }; }); })
      .then(function (x) {
        if (x.s === 200 && x.j.ideas) { last = x.j; x.j.ideas.forEach(function (i) { seen.push(i.title); }); render(x.j, more); }
        else if (x.s === 503 && x.j.code === 'not_configured') message('off', 'Almost ready', x.j.error || 'The research tool is not switched on yet.');
        else message('err', 'Hmm, that did not work', x.j.error || 'Please try again in a moment.');
      })
      .catch(function () { message('err', 'You seem to be offline', 'Check your connection and try again.'); })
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
