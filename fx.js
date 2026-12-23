/* fx.js: visual extras (loader, hero scroll, typing, map, ripples, timeline draw, tilt, previews, confetti, wheel progress, page transitions) */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const ss = { get: (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} } };

  /* 14 + 1. SDG ring veil: page transitions and first-visit intro */
  const veil = $("#pageVeil");
  const pct = veil && veil.querySelector(".pv-pct");
  const count = (ms) => { if (!pct) return; const t0 = performance.now(); const f = (t) => { const p = Math.min((t - t0) / ms, 1); pct.textContent = Math.round(100 * (1 - Math.pow(1 - p, 2))) + "%"; if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  const vOut = (delay) => setTimeout(() => { veil.classList.add("out"); setTimeout(() => (veil.className = "page-veil"), 420); }, delay);
  const ld = $("#introLoader"); if (ld) ld.remove();
  if (veil && reduce) document.documentElement.classList.remove("intro-in");
  if (veil && !reduce) {
    const isHome = location.pathname === "/" || /index(\.html)?$/.test(location.pathname);
    if (ss.get("pt") === "1" || document.documentElement.classList.contains("pt-in")) { ss.set("pt", ""); veil.className = "page-veil on full"; if (pct) pct.textContent = "100%"; document.documentElement.classList.remove("pt-in"); vOut(40); }
    else if (isHome && !ss.get("intro")) { ss.set("intro", "1"); veil.className = "page-veil on"; document.documentElement.classList.remove("intro-in"); const sp = new Image(); let go = false; const play = () => { if (go) return; go = true; veil.className = "page-veil on pv-play"; count(750); vOut(1000); }; sp.onload = play; sp.src = "/img/sdg/sdg-sprite.webp"; if (sp.complete) play(); setTimeout(play, 400); }
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a"); if (!a || reduce || !veil || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    const u = new URL(a.href, location.href); if (a.target === "_blank" || a.hasAttribute("download") || u.origin !== location.origin || (u.pathname === location.pathname && u.hash)) return;
    if (/\.(pdf|webp|jpg|png|mp4)$/i.test(u.pathname)) return;
    e.preventDefault(); ss.set("pt", "1"); veil.className = "page-veil on pv-play"; count(260); setTimeout(() => (location.href = u.href), 280);
  });
  addEventListener("pageshow", (e) => { if (e.persisted && veil) veil.className = "page-veil"; });

  /* 3. typing roles */
  const ht = $(".hero-title");
  if (ht && !reduce) {
    const roles = ["Marketer", "Entrepreneur", "CEO, Electro Tech", "CAD Specialist", "Speaker", "Youth leader", "Public Image Chair"];
    ht.innerHTML = 'Rotaractor · <span class="typed"></span><span class="caret" aria-hidden="true"></span>'; ht.setAttribute("aria-label", "Rotaractor, Marketer, Entrepreneur");
    const tEl = ht.querySelector(".typed"); let ri = 0, ci = 0, del = false;
    const tick = () => { const w = roles[ri]; ci += del ? -1 : 1; tEl.textContent = w.slice(0, ci); let d = del ? 45 : 85;
      if (!del && ci === w.length) { del = true; d = 1700; } else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; d = 300; } setTimeout(tick, d); };
    setTimeout(tick, 1400);
  }

  /* 2. hero card swings away on scroll, nav name glows past hero */
  const hero = $(".hero"), card = $("#heroCard"), nav = $(".nav");
  if (hero && card && !reduce) {
    let ticking = false;
    const upd = () => { ticking = false; const h = hero.offsetHeight || 1, p = Math.min(Math.max(scrollY / h, 0), 1);
      card.style.transform = p ? `translate3d(${p * 40}px,${-p * 60}px,0) rotate(${p * 14}deg) scale(${1 - p * .15})` : ""; card.style.opacity = 1 - p * .9;
      nav && nav.classList.toggle("past-hero", p > .55); };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true }); upd();
  }

  /* 4. impact map */
  const map = $("#impactMap");
  if (map) {
    const P = (lon, lat) => [(lon - 76) * 34, (30 - lat) * 34];
    const home = { n: "Dhaka", lon: 90.41, lat: 23.81, d: "Home club: Rotaract Club of Dhaka Dynamic. 50+ projects" };
    const pts = [
      { n: "Sylhet", lon: 91.87, lat: 24.9, d: "Club tour, Jan 2025: tea gardens & Rotary pioneers" },
      { n: "Cox's Bazar", lon: 91.98, lat: 21.43, d: "Rotasia Bangladesh 2023, as Co-ordinator" },
      { n: "Kathmandu", lon: 85.32, lat: 27.71, d: "Partner club: Rotaract Club of Kopundol, Nepal" },
      { n: "Kolkata", lon: 88.36, lat: 22.57, d: "Partner club: Rotaract Club of Geetanjali Kolkata" },
      { n: "Colombo", lon: 79.86, lat: 6.93, d: "Letterhead exchange with Sri Lankan Rotaractors" }];
    const [hx, hy] = P(home.lon, home.lat);
    let dots = ""; for (let x = 0; x <= 680; x += 17) for (let y = 0; y <= 800; y += 17) dots += `<circle cx="${x}" cy="${y}" r="1.4"/>`;
    const arcs = pts.map((p, i) => { const [x, y] = P(p.lon, p.lat), mx = (hx + x) / 2, my = (hy + y) / 2 - Math.hypot(x - hx, y - hy) * .35;
      return `<path class="arc" style="--i:${i}" d="M${hx},${hy} Q${mx},${my} ${x},${y}" pathLength="1"/>`; }).join("");
    const pin = (p, i, hm) => { const [x, y] = P(p.lon, p.lat); const left = x > 470; return `<g class="pin${hm ? " home" : ""}" style="--i:${i}" tabindex="0" transform="translate(${x},${y})"><circle class="pulse" r="10"/><circle class="core" r="${hm ? 8 : 6}"/><text x="${left ? -14 : 14}" y="5" text-anchor="${left ? "end" : "start"}">${p.n}</text><title>${p.n}: ${p.d}</title></g>`; };
    map.innerHTML = `<svg viewBox="0 0 680 800" role="img" aria-label="Map of places Shuvro's Rotaract work reached"><g class="dots">${dots}</g>${arcs}${pts.map((p, i) => pin(p, i)).join("")}${pin(home, 0, true)}</svg>`;
    const list = $("#impactList"); if (list) list.innerHTML = [home, ...pts].map((p, i) => `<li style="--i:${i}"><b>${p.n}</b><span>${p.d}</span></li>`).join("");
    new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { map.closest("section").classList.add("map-in"); o.disconnect(); } }), { threshold: .25 }).observe(map);
  }

  /* 5. ripple when counters finish */
  $$(".stat [data-count]").forEach((el) => { const mo = new MutationObserver(() => { if (el.textContent.replace(/,/g, "") === el.dataset.count) { mo.disconnect(); const s = el.closest(".stat"); s.classList.add("ripple"); } }); mo.observe(el, { childList: true, characterData: true, subtree: true }); });

  /* 6. timeline line draws with scroll */
  const tl = $(".timeline");
  if (tl) { tl.classList.add("tl-draw"); let tk = false; const up = () => { tk = false; const r = tl.getBoundingClientRect(), vh = innerHeight; const p = Math.min(Math.max((vh * .65 - r.top) / r.height, 0), 1); tl.style.setProperty("--tlp", p.toFixed(3));
      $$(".tl-item", tl).forEach((it) => { const ir = it.getBoundingClientRect(); it.classList.toggle("lit", ir.top < vh * .65); }); };
    addEventListener("scroll", () => { if (!tk) { tk = true; requestAnimationFrame(up); } }, { passive: true }); up(); }

  /* 8. 3D tilt cards (mouse) */
  if (fine && !reduce) {
    const sel = ".grid:not(.stack-cards) .card, .award, .event-card, .card.quote";
    document.addEventListener("pointermove", (e) => { const c = e.target.closest(sel); if (!c) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.classList.add("tilting"); c.style.transform = `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg) translateY(-4px)`; c.style.setProperty("--gx", (x + .5) * 100 + "%"); c.style.setProperty("--gy", (y + .5) * 100 + "%"); });
    document.addEventListener("pointerout", (e) => { const c = e.target.closest(sel); if (c && !c.contains(e.relatedTarget)) { c.style.transform = ""; c.classList.remove("tilting"); } });
  }

  /* 9. cursor photo preview on event cards (desktop) */
  if (fine) {
    const map2 = { "ryla-2024": "ryla-2024-group", "rotasia-2023": "rotasia-stage-group", delight: "delight-best-promising", "debut-2023": "debut-2023", dikkha: "dikkha-team", ecclesia: "ecclesia-handshake", "spark-2025": "spark-2025-awards" };
    const fp = document.createElement("div"); fp.className = "cursor-prev"; fp.innerHTML = "<img alt=''>"; document.body.appendChild(fp); const im = fp.firstChild;
    let tx = 0, ty = 0, cx = 0, cy = 0, on = false, raf = 0;
    const loop = () => { cx += (tx - cx) * .18; cy += (ty - cy) * .18; fp.style.transform = `translate3d(${cx + 22}px,${cy - 90}px,0) rotate(${(tx - cx) * .04}deg)`; raf = on || Math.abs(tx - cx) > .5 ? requestAnimationFrame(loop) : 0; };
    $$(".event-card").forEach((c) => { const lg = (c.querySelector(".event-logo img") || {}).src || ""; const k = (lg.match(/logos\/([^.]+)\.webp/) || [])[1]; const g = map2[k]; if (!g) return;
      c.addEventListener("pointerenter", (e) => { im.src = `/img/gallery/${g}-600.webp`; on = true; fp.classList.add("on"); cx = tx = e.clientX; cy = ty = e.clientY; if (!raf) raf = requestAnimationFrame(loop); });
      c.addEventListener("pointermove", (e) => { tx = e.clientX; ty = e.clientY; });
      c.addEventListener("pointerleave", () => { on = false; fp.classList.remove("on"); }); });
  }

  /* 12. confetti when awards appear */
  const aw = $("[data-render=awards]");
  if (aw && !reduce) new IntersectionObserver((es, o) => es.forEach((e) => { if (!e.isIntersecting) return; o.disconnect();
    const cv = document.createElement("canvas"); cv.className = "confetti"; document.body.appendChild(cv); const dpr = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; const ctx = cv.getContext("2d"); ctx.scale(dpr, dpr);
    const cols = ["#F7A81B", "#FFD27A", "#D91B5C", "#FF0A78", "#4DA3FF", "#ffffff"], N = innerWidth < 600 ? 70 : 130;
    const ps = Array.from({ length: N }, () => ({ x: innerWidth * (.2 + Math.random() * .6), y: innerHeight * .55, vx: (Math.random() - .5) * 12, vy: -8 - Math.random() * 9, s: 5 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: cols[(Math.random() * cols.length) | 0] }));
    const t0 = performance.now(); const fr = (t) => { const el = t - t0; ctx.clearRect(0, 0, innerWidth, innerHeight); ps.forEach((p) => { p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = Math.max(0, 1 - el / 2600); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore(); }); if (el < 2600) requestAnimationFrame(fr); else cv.remove(); }; requestAnimationFrame(fr);
  }), { threshold: .35 }).observe(aw);

  /* 13. Rotary wheel scroll progress */
  const wb = document.createElement("a"); wb.href = "#main"; wb.className = "wheel-prog"; wb.setAttribute("aria-label", "Back to top");
  wb.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true"><circle class="trk" cx="24" cy="24" r="21"/><circle class="bar" cx="24" cy="24" r="21" pathLength="100"/><g class="wh"><circle cx="24" cy="24" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="24" cy="24" r="3" fill="currentColor"/>${Array.from({ length: 6 }, (_, i) => `<rect x="22.6" y="11" width="2.8" height="5" rx="1" fill="currentColor" transform="rotate(${i * 60} 24 24)"/>`).join("")}${Array.from({ length: 6 }, (_, i) => `<line x1="24" y1="24" x2="24" y2="15.5" stroke="currentColor" stroke-width="1.6" transform="rotate(${i * 60 + 30} 24 24)"/>`).join("")}</g></svg>`;
  document.body.appendChild(wb);
  wb.addEventListener("click", (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });
  let wt = false; const wu = () => { wt = false; const m = document.documentElement.scrollHeight - innerHeight, p = m > 0 ? scrollY / m : 0; wb.style.setProperty("--p", (p * 100).toFixed(1)); wb.style.setProperty("--rot", (scrollY * .25).toFixed(1) + "deg"); wb.classList.toggle("show", scrollY > 300); };
  addEventListener("scroll", () => { if (!wt) { wt = true; requestAnimationFrame(wu); } }, { passive: true }); wu();

  /* 2. magnetic buttons */
  if (fine && !reduce) $$(".btn-primary, .btn-gold, .nav-cta, .hero-ctas .btn").forEach((b) => {
    b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); b.style.translate = `${((e.clientX - r.left) / r.width - .5) * 14}px ${((e.clientY - r.top) / r.height - .5) * 10}px`; });
    b.addEventListener("pointerleave", () => { b.style.translate = ""; }); b.classList.add("magnet"); });

  /* 3. text scramble on eyebrows and section titles */
  if (!reduce) {
    const CH = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz#%&*+=?";
    const scr = (el) => { const nodes = []; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (n.nodeValue.trim()) nodes.push([n, n.nodeValue]);
      if (!nodes.length) return; const t0 = performance.now(), dur = 900;
      const f = (t) => { const p = Math.min((t - t0) / dur, 1); nodes.forEach(([nd, orig]) => { const k = Math.floor(orig.length * p); nd.nodeValue = orig.slice(0, k) + orig.slice(k).replace(/[^\s·,&.'’]/g, () => CH[(Math.random() * CH.length) | 0]); }); if (p < 1) requestAnimationFrame(f); else nodes.forEach(([nd, o]) => (nd.nodeValue = o)); };
      requestAnimationFrame(f); };
    const so = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { so.unobserve(e.target); scr(e.target); } }), { threshold: .6 });
    $$(".eyebrow").forEach((el) => so.observe(el));
    $$(".h-sec").forEach((el) => { if (!el.querySelector(".ch") && !el.classList.contains("lettered")) so.observe(el); });
  }

  /* 4. stacking project cards */
  const stack = $(".stack-cards");
  if (stack) { const cs = $$(":scope > .card", stack); cs.forEach((c, i) => { c.style.setProperty("--si", i); c.style.zIndex = i + 1; });
    if (!reduce) { let st = false; const su = () => { st = false; const vh = innerHeight;
        cs.forEach((c, i) => { const nx = cs[i + 1]; let ov = 0; if (nx) { const a = c.getBoundingClientRect(), b = nx.getBoundingClientRect(); ov = Math.min(Math.max((a.bottom - b.top) / (a.height * .9), 0), 1); }
          const sp = ov * ov * (3 - 2 * ov); c.style.setProperty("--sp", sp.toFixed(4)); c.classList.toggle("is-behind", sp > .5); }); };
      addEventListener("scroll", () => { if (!st) { st = true; requestAnimationFrame(su); } }, { passive: true }); addEventListener("resize", su); su(); } }

  /* 5. spotlight testimonials: cycle focus, highlight words */
  const tg = $(".t-spot");
  if (tg) { const qs = $$(".quote", tg); qs.forEach((q) => { const qq = q.querySelector("q"); if (qq) qq.innerHTML = qq.textContent.split(/(\s+)/).map((w) => (w.trim() ? `<span class="w">${w}</span>` : w)).join(""); });
    if (qs.length > 1 && !reduce) { let i = 0, tmr = 0, vis = false; const show = () => { qs.forEach((q, k) => q.classList.toggle("spot", k === i)); tg.classList.add("spotting"); const ws = $$(".w", qs[i]); ws.forEach((w) => w.classList.remove("lit")); ws.forEach((w, k) => setTimeout(() => w.classList.add("lit"), 200 + k * 140)); tmr = setTimeout(() => { i = (i + 1) % qs.length; if (vis) show(); }, Math.max(4500, 600 + ws.length * 140 + 1800)); };
      new IntersectionObserver((es) => es.forEach((e) => { vis = e.isIntersecting; clearTimeout(tmr); if (vis) show(); else { tg.classList.remove("spotting"); qs.forEach((q) => q.classList.remove("spot")); } }), { threshold: .3 }).observe(tg);
      qs.forEach((q, k) => q.addEventListener("pointerenter", () => { if (k !== i) { clearTimeout(tmr); i = k; show(); } })); }
    else qs.forEach((q) => $$(".w", q).forEach((w) => w.classList.add("lit"))); }

  /* 6. polaroid pile that fans out */
  const pol = $("#polaroids");
  if (pol && typeof SITE !== "undefined") { const pick = ["ryla-best-camper-award", "rotasia-team-beach", "polio-rally-2026", "victory-day-art-group", "be-clean-team", "sylhet-tour-river", "mr-conference-award"];
    const G = SITE.gallery.filter((g) => pick.includes(g.img)).sort((a, b) => pick.indexOf(a.img) - pick.indexOf(b.img));
    pol.innerHTML = G.map((g, i) => `<button class="pol" style="--k:${i - (G.length - 1) / 2}" data-lb="${g.cap.replace(/"/g, "&quot;")}" data-full="/img/gallery/${g.img}-1200.webp" aria-label="View photo: ${g.cap.replace(/"/g, "&quot;")}"><img src="/img/gallery/${g.img}-600.webp" alt="${g.cap.replace(/"/g, "&quot;")}" loading="lazy" decoding="async"><span>${g.cap.replace(/</g, "&lt;")}</span></button>`).join("");
    new IntersectionObserver((es) => es.forEach((e) => pol.classList.toggle("fanned", e.isIntersecting)), { threshold: .55 }).observe(pol); }

  /* 9. club banner: reveal, mouse spotlight, tilt */
  const bb = $(".brand-band");
  if (bb) { new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { bb.classList.add("bb-in"); o.disconnect(); } }), { threshold: .3 }).observe(bb);
    if (!reduce && matchMedia("(hover:hover)").matches) { const a = bb.querySelector("a"); let raf = 0, mx = 0, my = 0;
      a.addEventListener("pointermove", (ev) => { const r = a.getBoundingClientRect(); mx = (ev.clientX - r.left) / r.width; my = (ev.clientY - r.top) / r.height;
        if (!raf) raf = requestAnimationFrame(() => { raf = 0; a.style.setProperty("--mx", (mx * 100).toFixed(1) + "%"); a.style.setProperty("--my", (my * 100).toFixed(1) + "%"); a.style.setProperty("--tx", ((mx - .5) * 2).toFixed(3)); a.style.setProperty("--ty", ((my - .5) * 2).toFixed(3)); }); });
      a.addEventListener("pointerleave", () => { a.style.setProperty("--tx", 0); a.style.setProperty("--ty", 0); }); } }

  /* ===== Gallery albums ===== */
  const AL = $("#albums");
  if (AL && typeof SITE !== "undefined" && SITE.albums) {
    const e = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
    const ph = document.querySelector(".page-head");
    if (ph) { ph.classList.add("has-mosaic"); ph.insertAdjacentHTML("afterbegin", '<div class="mosaic" aria-hidden="true"><div class="mo-track"></div></div>'); }
    const albums = SITE.albums.map((a) => ({ ...a, items: SITE.gallery.filter((g) => a.m.some((m) => g.img.startsWith(m))) })).filter((a) => a.items.length);
    const tile = (g, i) => g.video
      ? `<button class="g-item is-video alb-v" style="--k:${i}" data-lb="${e(g.cap)}" data-video="/video/${g.video}.mp4" data-poster="/video/${g.video}-poster.webp"><video muted loop playsinline preload="none" poster="/video/${g.video}-poster.webp" data-src="/video/${g.video}.mp4"></video><span class="play">▶</span><span class="cap">${e(g.cap)}</span></button>`
      : `<button class="g-item" style="--k:${i}" data-lb="${e(g.cap)}" data-full="/img/gallery/${g.img}-1200.webp"><img src="/img/gallery/${g.img}-600.webp" alt="${e(g.cap)}" width="${g.w || 600}" height="${g.h || 600}" loading="lazy" decoding="async"><span class="cap">${e(g.cap)}</span></button>`;
    AL.innerHTML = albums.map((a, n) => { const v = a.items.filter((g) => g.video).length, p = a.items.length - v;
      const cover = a.items.filter((g) => g.img).slice(0, 4);
      return `<article class="alb${n % 2 ? " flip" : ""}" id="album-${a.id}" data-type="${a.type}" data-year="${a.y || "more"}" style="--c:${a.c};view-transition-name:alb-${a.id}">
        <div class="alb-info"><span class="alb-no">${String(n + 1).padStart(2, "0")}</span><h2 class="alb-t">${e(a.t)}</h2><p class="alb-d">${e(a.d)} <i>·</i> ${a.type}</p>
          <span class="alb-count"><b>${p}</b> photo${p === 1 ? "" : "s"}${v ? ` <i>·</i> <b>${v}</b> video` : ""}</span><p class="alb-s">${e(a.s)}</p>
          <button class="btn alb-open" aria-expanded="false">Open album <span>→</span></button></div>
        <button class="alb-stack" aria-label="Open ${e(a.t)} album">${cover.map((g, i) => `<img style="--s:${i}" src="/img/gallery/${g.img}-600.webp" alt="" loading="lazy" decoding="async">`).join("")}<span class="alb-tap">Tap to open</span></button>
        <div class="alb-grid">${a.items.map(tile).join("")}</div></article>`; }).join("");

    /* open / close albums (burst) */
    const toggle = (art, force) => { const open = force !== undefined ? force : !art.classList.contains("open"); art.classList.toggle("open", open);
      const b = art.querySelector(".alb-open"); b.setAttribute("aria-expanded", open); b.firstChild.nodeValue = open ? "Close album " : "Open album ";
      if (open) $$("video[data-src]", art).forEach((v) => vio.observe(v)); else $$("video", art).forEach((v) => v.pause()); };
    AL.addEventListener("click", (ev) => { const t = ev.target.closest(".alb-open, .alb-stack"); if (!t) return; const art = t.closest(".alb"); toggle(art);
      if (art.classList.contains("open") && t.classList.contains("alb-stack")) setTimeout(() => art.querySelector(".alb-grid").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" }), 150); });

    /* 8. muted autoplay when visible */
    const vio = new IntersectionObserver((es) => es.forEach((x) => { const v = x.target; if (x.isIntersecting) { if (!v.src) v.src = v.dataset.src; const pr = v.play(); pr && pr.catch(() => {}); } else v.pause(); }), { threshold: .4 });

    /* 4 + 3. type chips + year rail, with smooth morph */
    const types = ["All", "Projects", "Awards", "Events", "Club life"];
    const years = [...new Set(albums.map((a) => a.y).filter(Boolean))].sort().reverse();
    $("#albTypes").innerHTML = types.map((t, i) => `<button class="chip${i ? "" : " on"}" data-t="${t}">${t}</button>`).join("");
    $("#albYears").innerHTML = `<button class="yr on" data-y="all">All years</button>` + years.map((y) => `<button class="yr" data-y="${y}">${y}</button>`).join("") + `<span class="yr-ink"></span>`;
    let fT = "All", fY = "all";
    const apply = () => { const run = () => { $$(".alb", AL).forEach((a) => { a.hidden = !((fT === "All" || a.dataset.type === fT) && (fY === "all" || a.dataset.year === fY)); });
      let k = 0; $$(".alb:not([hidden]) .alb-no", AL).forEach((n) => (n.textContent = String(++k).padStart(2, "0")));
      const em = $(".alb-empty", AL); if (!k && !em) AL.insertAdjacentHTML("beforeend", '<p class="alb-empty">No albums match these filters yet.</p>'); else if (k && em) em.remove(); };
      if (document.startViewTransition && !reduce) document.startViewTransition(run); else run(); inkTo(); };
    const ink = $(".yr-ink"), inkTo = () => { const on = $(".yr.on"); if (on && ink) { ink.style.width = on.offsetWidth + "px"; ink.style.transform = `translateX(${on.offsetLeft}px)`; } };
    $("#albTypes").addEventListener("click", (ev) => { const b = ev.target.closest(".chip"); if (!b) return; $$("#albTypes .chip").forEach((x) => x.classList.toggle("on", x === b)); fT = b.dataset.t; apply(); });
    $("#albYears").addEventListener("click", (ev) => { const b = ev.target.closest(".yr"); if (!b) return; $$("#albYears .yr").forEach((x) => x.classList.toggle("on", x === b)); fY = b.dataset.y; apply(); b.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }); });
    requestAnimationFrame(inkTo); addEventListener("resize", inkTo);

    /* 2. chapter reveal + parallax titles */
    const cio = new IntersectionObserver((es) => es.forEach((x) => x.isIntersecting && x.target.classList.add("seen")), { threshold: .15 });
    $$(".alb", AL).forEach((a) => cio.observe(a));
    if (!reduce) { let pt = false; const pu = () => { pt = false; const vh = innerHeight; $$(".alb:not([hidden])", AL).forEach((a) => { const r = a.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return; const p = (r.top + r.height / 2 - vh / 2) / vh; a.style.setProperty("--py", (p * -24).toFixed(1) + "px"); a.style.setProperty("--ps", (p * 30).toFixed(1) + "px"); }); };
      addEventListener("scroll", () => { if (!pt) { pt = true; requestAnimationFrame(pu); } }, { passive: true }); pu(); }

    /* deep link: /gallery#album-ryla-2024 opens it */
    const hs = location.hash && $(location.hash); if (hs && hs.classList.contains("alb")) { toggle(hs, true); setTimeout(() => hs.scrollIntoView(), 50); }
  }

  /* ===== Contact page ===== */
  const mc = $("#mailCopy");
  if (mc) {
    const mail = mc.dataset.mail, tag = mc.querySelector(".copied");
    const copy = async () => { try { await navigator.clipboard.writeText(mail); } catch (e) { const t = document.createElement("textarea"); t.value = mail; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); } catch (x) {} t.remove(); }
      tag.textContent = "Copied ✓"; mc.classList.remove("pop"); void mc.offsetWidth; mc.classList.add("pop");
      if (!reduce) { for (let i = 0; i < 14; i++) { const d = document.createElement("i"); d.className = "spark"; d.style.setProperty("--a", (i * 360 / 14) + "deg"); d.style.setProperty("--d", (40 + Math.random() * 50) + "px"); mc.appendChild(d); setTimeout(() => d.remove(), 800); } }
      clearTimeout(copy.t); copy.t = setTimeout(() => (tag.textContent = ""), 1800); };
    mc.addEventListener("click", copy); const m2 = $("#mailCopy2"); m2 && m2.addEventListener("click", copy);
    /* 3. Dhaka clock */
    const dt = $("#dcTime"), dx = $("#dcText");
    const tickC = () => { const now = new Date(); const t = now.toLocaleTimeString("en-US", { timeZone: "Asia/Dhaka", hour: "numeric", minute: "2-digit" }); const h = +now.toLocaleString("en-US", { timeZone: "Asia/Dhaka", hour: "numeric", hour12: false }) % 24;
      dt.textContent = t; dx.innerHTML = h >= 23 || h < 8 ? "in Dhaka · I'm probably asleep, I'll reply in the morning ☾" : "in Dhaka · I usually reply within 24 hours"; };
    tickC(); setInterval(tickC, 15000);
  }
  /* 5. social constellation */
  const orb = $("#orbit");
  if (orb) { const src = $$(".hero-socials a"); const ls = src.length ? src.slice(0, src.length / ($$(".hero-socials").length || 1)) : [];
    ls.forEach((a, i) => { const c = a.cloneNode(true); c.className = "orb-item"; c.style.setProperty("--a", (i * 360 / ls.length) + "deg"); const lab = c.getAttribute("aria-label") || ""; c.insertAdjacentHTML("beforeend", `<span class="orb-lab">${lab}</span>`); orb.appendChild(c); }); }
  /* reveal stagger for intents / faq / duo */
  const ro = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in-view"); ro.unobserve(x.target); } }), { threshold: .15 });
  $$(".intents, .faqs, .ct-duo, .signoff, .ct-hero").forEach((el) => ro.observe(el));
})();
