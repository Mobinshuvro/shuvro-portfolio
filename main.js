/* Shared nav, footer, effects and section renderers */
(function () {
  const S = window.SITE, SDG = window.SDGS;
  /* best quality first: sort gallery by resolution (stable) */
  S.gallery = S.gallery.map((g, i) => [g, i]).sort((a, b) => ((b[0].w || 0) * (b[0].h || 0)) - ((a[0].w || 0) * (a[0].h || 0)) || a[1] - b[1]).map((x) => x[0]);
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const sdgColor = (n) => (SDG.find((g) => g[0] === n) || [, , "#999"])[2];
  const sdgName = (n) => (SDG.find((g) => g[0] === n) || [, ""])[1];

  const I = {
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm7 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5Z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.6V4.46A21 21 0 0 0 14.27 4.3c-2.3 0-3.87 1.4-3.87 3.98v2.22H7.8v3h2.6V21h3.1Z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg>',
    medal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="14" r="6"/><path d="M8.5 9 6 3h4l2 4 2-4h4l-2.5 6"/></svg>',
    wheel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><path d="M12 4v5.5M12 14.5V20M4 12h5.5M14.5 12H20M6.3 6.3l4 4M13.7 13.7l4 4M17.7 6.3l-4 4M10.3 13.7l-4 4"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    peace: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M12 12l-6.4 6.4M12 12l6.4 6.4"/></svg>',
    health: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg>',
    water: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z"/><path d="M4 19a2 2 0 0 1 2-2h13"/></svg>',
    growth: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15"/><path d="M5 19 13 11"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>'
  };
  window.ICONS = I;
  const socialLinks = () => Object.entries(S.socials).filter(([, u]) => u)
    .map(([k, u]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${k}">${I[k]}</a>`).join("") +
    `<a href="mailto:${S.email}" aria-label="Email">${I.mail}</a>`;
  const ph = (label, icon = "image") => `<div class="ph">${I[icon]}<span>${esc(label)}</span></div>`;
  const sdgIcon = (n) => `/img/sdg/sdg-${String(n).padStart(2, "0")}.webp`;
  const sdgBadges = (arr) => `<div class="sdg-badges">${(arr || []).map((n) => `<img class="sdg-badge" src="${sdgIcon(n)}" alt="SDG ${n}: ${esc(sdgName(n))}" title="SDG ${n}: ${esc(sdgName(n))}" width="34" height="34" loading="lazy">`).join("")}</div>`;
  const pic = (n, alt, sizes = "(max-width:620px) 92vw, 380px", w = 600, h = 400) => `<img src="${window.gi(n,600)}" srcset="${window.gi(n,600)} 600w, ${window.gi(n,1200)} 1200w" sizes="${sizes}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" style="width:100%;height:100%;object-fit:cover">`;
  const soon = (it) => (it && it.placeholder ? '<span class="soon">Coming soon</span>' : "");

  /* ---------- nav & footer ---------- */
  const links = [["/", "Home"], ["/rotaract", "Rotaract"], ["/volunteer", "Volunteer"], ["/certificates", "Certificates"], ["/gallery", "Gallery"], ["/speaking", "Speaking"], ["/projects", "Projects"], ["/blog", "Blog"], ["/about", "About"], ["/contact", "Contact"]];
  const path = location.pathname.replace(/\.html$/, "").replace(/\/$/, "") || "/";
  const isCur = (h) => (h === "/" ? path === "/" || path === "/index" : path === h || path.startsWith(h + "/"));
  const header = $("#site-nav");
  if (header) header.outerHTML = `
  <header class="nav"><div class="sdg-stripe"></div><div class="wrap nav-in">
    <a class="logo" href="/" aria-label="Ms Mobin Shuvro, home"><span class="logo-mark">M<i>s</i></span><span>Mobin <em>Shuvro</em></span></a>
    <ul class="nav-links" id="navlinks"><span class="nav-pill" aria-hidden="true"></span>${links.map(([h, t], i) => `<li style="--i:${i}"><a href="${h}"${isCur(h) ? ' aria-current="page"' : ""}><em class="mn-num">${String(i + 1).padStart(2, "0")}</em><span>${t}</span></a></li>`).join("")}<li class="mn-foot" style="--i:${links.length}"><a class="mn-mail" href="mailto:${S.email}">${S.email}</a><div class="mn-soc">${socialLinks()}</div><span class="mn-motto">Service Above Self</span></li><div class="mn-blob b1"></div><div class="mn-blob b2"></div></ul>
    <div class="nav-actions">
      <button class="icon-btn theme-toggle" id="themeBtn" aria-label="Switch light and dark theme" title="Light: Rotaract · Dark: Rotary"><svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>
      <a class="btn btn-primary nav-cta" href="/contact" style="padding:10px 18px">Let's talk</a>
      <button class="icon-btn burger" id="burger" aria-label="Menu" aria-expanded="false"><span class="bl"></span><span class="bl"></span><span class="bl"></span></button>
    </div></div></header>`;
  const footer = $("#site-footer");
  if (footer) footer.outerHTML = `
  <footer class="footer"><div class="sdg-stripe"></div><div class="foot-dots" aria-hidden="true"></div><div class="foot-grid-reveal" aria-hidden="true"></div><div class="foot-globe" aria-hidden="true"><canvas id="footGlobe" width="800" height="800"></canvas></div><div class="wrap">
    <div class="foot-top">
      <div class="foot-brand"><a class="logo foot-logo" href="/"><span class="logo-mark">M<i>s</i></span><span>Mobin <em>Shuvro</em></span></a>
        <p class="foot-big">Let's build <em>something good</em> together.</p>
        <a class="foot-mail" href="mailto:${S.email}">${I.mail}<span>${S.email}</span><b>${I.arrow}</b></a>
        <div><span class="proud"><span class="wheel">${I.wheel}</span> Proud Rotaractor · Dhaka</span></div></div>
      <div class="foot-col"><h4>Explore</h4><ul class="foot-links">${links.map(([h, t]) => `<li><a href="${h}"><span>${t}</span></a></li>`).join("")}</ul></div>
      <div class="foot-col"><h4>Connect</h4><div class="socials">${socialLinks()}</div>
        <div class="foot-pair"><div><h4 style="margin-top:28px">Resume</h4><a class="foot-cv" href="/resume.pdf" download>${I.download}<span>Download CV</span></a></div>
        <div><h4 style="margin-top:28px">Home club</h4><a class="foot-club" href="${S.club.facebook}" target="_blank" rel="noopener"><img src="/img/logos/rac-dhaka-dynamic.webp" alt="Rotaract Club of Dhaka Dynamic logo" width="40" height="40" loading="lazy"><span>Rotaract Club of<br>Dhaka Dynamic</span></a></div></div></div>
    </div>
    <div class="foot-bottom"><span>&copy; ${new Date().getFullYear()} ${S.name}</span><span class="foot-motto">Service Above Self</span></div>
    <div class="foot-credit">Made by <a href="https://fardinraafi.com" target="_blank" rel="noopener">fardinraafi</a></div>
  </div></footer>`;

  /* nav: sliding hover pill + shrink on scroll */
  const navEl = $(".nav"), pill = $(".nav-pill"), navUl = $("#navlinks");
  if (navUl && pill) {
    const cur = navUl.querySelector('a[aria-current="page"]');
    const moveTo = (a) => { if (!a || innerWidth <= 1060) { pill.style.opacity = 0; return; } const r = a.getBoundingClientRect(), pr = navUl.getBoundingClientRect();
      pill.style.opacity = 1; pill.style.width = r.width + "px"; pill.style.transform = `translateX(${r.left - pr.left}px)`; };
    navUl.addEventListener("pointerover", (e) => { const a = e.target.closest("a"); if (a) { moveTo(a); navUl.classList.add("hovering"); } });
    navUl.addEventListener("pointerleave", () => { navUl.classList.remove("hovering"); pill.style.opacity = 0; });
  }
  let lastY = 0; addEventListener("scroll", () => { const y = scrollY; navEl && navEl.classList.toggle("scrolled", y > 30); lastY = y; }, { passive: true });

  const burger = $("#burger"), nl = $("#navlinks");
  /* phone: menu lives at body level so it never paints inside the sticky header */
  const navHome = nl && nl.parentNode, navNext = nl && nl.nextSibling;
  const placeMenu = () => { if (!nl) return; const mob = innerWidth <= 1060; if (mob && nl.parentNode !== document.body) { document.body.appendChild(nl); nl.classList.add("mn-detached"); } else if (!mob && nl.parentNode === document.body) { navHome.insertBefore(nl, navNext); nl.classList.remove("mn-detached"); } };
  placeMenu(); addEventListener("resize", placeMenu);
  let menuY = 0;
  const setMenu = (o) => {
    if (!nl || !burger || nl.classList.contains("open") === o) return;
    nl.classList.toggle("open", o); burger.setAttribute("aria-expanded", o);
    const b = document.body;
    if (o) { menuY = scrollY; document.documentElement.classList.add("menu-open"); b.style.position = "fixed"; b.style.top = -menuY + "px"; b.style.left = "0"; b.style.right = "0"; }
    else { document.documentElement.classList.remove("menu-open"); b.style.position = b.style.top = b.style.left = b.style.right = ""; scrollTo(0, menuY); }
  };
  burger && burger.addEventListener("click", (e) => { e.stopPropagation(); setMenu(!nl.classList.contains("open")); });
  nl && nl.addEventListener("click", (e) => { if (e.target.closest("a") || !e.target.closest("li")) setMenu(false); });
  document.addEventListener("click", (e) => { if (nl && nl.classList.contains("open") && !nl.contains(e.target) && !e.target.closest(".theme-toggle")) setMenu(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  addEventListener("resize", () => { if (innerWidth > 1060) setMenu(false); });

  /* ---------- theme toggle (Rotaract / Rotary) ---------- */
  const root = document.documentElement;
  const tb = $("#themeBtn");
  tb && tb.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "" : "dark";
    if (next) root.dataset.theme = next; else delete root.dataset.theme;
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = next ? "#060A18" : "#D91B5C";
    try { localStorage.setItem("theme", next || "light"); } catch (e) {}
  });

  /* ---------- cursor glow ---------- */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && matchMedia("(pointer:fine)").matches) {
    const g = document.createElement("div"); g.className = "cursor-glow"; document.body.prepend(g);
    let x = 0, y = 0, raf;
    addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; document.body.classList.add("glow-on");
      if (!raf) raf = requestAnimationFrame(() => { g.style.transform = `translate(${x - 260}px,${y - 260}px)`; raf = 0; }); }, { passive: true });
    document.addEventListener("mouseleave", () => document.body.classList.remove("glow-on"));
    g.style.left = g.style.top = "0"; g.style.translate = "0 0";
  }

  /* ---------- renderers ---------- */
  const R = {
    socials: () => socialLinks(),
    stats: () => S.stats.map((s) => `<div class="stat"><div class="num"><span data-count="${s.n}">0</span>${s.suffix ? `<sup>${s.suffix}</sup>` : ""}</div><div class="lbl">${esc(s.label)}</div></div>`).join(""),
    timeline: () => S.timeline.map((t) => { const g = t.img && S.gallery.find((x) => x.img === t.img);
      return `<div class="tl-item reveal"><div class="tl-year">${t.y}</div><div class="card no-stripe">${g ? `<button class="tl-media" data-lb="${esc(g.cap)}" data-full="${window.gi(g.img,1200)}" aria-label="View photo: ${esc(g.cap)}"><img src="${window.gi(g.img,600)}" alt="${esc(g.cap)}" width="${g.w}" height="${g.h}" loading="lazy" decoding="async"></button>` : ""}<div class="card-body"><h3>${esc(t.t)}</h3><p>${esc(t.d)}</p></div></div></div>`; }).join(""),
    rotaPhotos: () => S.rotaPhotos.map((n, i) => { const g = S.gallery.find((x) => x.img === n); if (!g) return "";
      return `<button class="rp-item${i === 0 ? " big" : ""}" data-lb="${esc(g.cap)}" data-full="${window.gi(g.img,1200)}"><img src="/img/gallery/${g.img}-${i === 0 ? 1200 : 600}.webp" alt="${esc(g.cap)}, Mobin Shuvro" width="${g.w}" height="${g.h}" loading="lazy" decoding="async"><span>${esc(g.cap)}</span></button>`; }).join(""),
    roles: () => S.roles.map((r) => `<article class="card role reveal" tabindex="0"><div class="card-body"><span class="lvl">${esc(r.lvl)} role</span><h3>${esc(r.title)}</h3><div class="org">${esc(r.org)}</div>${r.yrs ? `<div class="yrs">${esc(r.yrs)}</div>` : ""}<p class="more">${esc(r.more)}</p><span class="role-hint" aria-hidden="true"><i>+</i><b class="h-desk">Hover to read more</b><b class="h-tap">Tap to read more</b></span></div></article>`).join(""),
    sdgs: () => `<div class="sdg-logo"><span class="sdg-orbit" aria-hidden="true"></span><img src="/img/sdg/sdg-wheel.webp" alt="SDG wheel" width="64" height="64"><b>17 goals.<br><span class="it">My share.</span></b><small>Tap a goal in colour to see my work on it.</small></div>` +
      SDG.map(([n, t, c]) => { const on = S.sdgWork[n]; return `<button class="sdg${on ? " on" : ""}" style="--c:${c};--i:${n}" data-sdg="${n}" ${on ? "" : 'aria-disabled="true" tabindex="-1"'} aria-label="SDG ${n}: ${esc(t)}"><img src="${sdgIcon(n)}" alt="SDG ${n} ${esc(t)} icon" loading="lazy" width="300" height="300"></button>`; }).join(""),
    projects: () => S.projects.map((p) => `<article class="card reveal">${soon(p)}<div class="media"${p.pos ? ` style="--pos:${p.pos}"` : ""}>${p.img ? pic(p.img, p.title) : ph("Project photos coming soon")}</div><div class="card-body"><div class="meta"><span class="tag">${esc(p.cause)}</span></div><h3>${esc(p.title)}</h3><p><b>Problem.</b> ${esc(p.problem)}<br><b>Action.</b> ${esc(p.action)}<br><b>Result.</b> ${esc(p.result)}</p>${sdgBadges(p.sdgs)}</div></article>`).join(""),
    causes: () => S.causes.map((c) => `<article class="card cause reveal"><div class="ico">${I[c.ico]}</div><h3>${esc(c.t)}</h3><p>${esc(c.d)}</p>${sdgBadges(c.sdgs)}</article>`).join(""),
    awards: () => S.awards.map((a) => `<article class="card award reveal"><div class="medal">${I.medal}</div><div><h3>${esc(a.t)}</h3><p>${esc(a.by)}${a.y ? " · " + a.y : ""}</p></div></article>`).join(""),
    testimonials: () => S.testimonials.map((t) => `<article class="card quote reveal">${soon(t)}<q>${esc(t.q)}</q><div class="who">${t.img ? `<img class="av av-img" src="${t.img}" alt="${esc(t.who)}" width="44" height="44" loading="lazy">` : `<span class="av">${esc(t.who[0])}</span>`}<div><b>${esc(t.who)}</b><span>${esc(t.role)}</span></div></div></article>`).join(""),
    partners: () => { const chips = S.partners.map((p) => `<div class="logo-chip${p.logo ? " has-logo" : ""}" title="${esc(p.n)}">${p.logo ? `<img src="${window.li(p.logo)}" alt="${esc(p.n)}" loading="lazy">` : ""}<span>${esc(p.n)}</span></div>`).join(""); return `<div class="marquee-track">${chips}${chips.replace(/<div class="logo-chip/g, '<div aria-hidden="true" class="logo-chip')}</div>`; },
    events: () => S.events.map((e) => `<article class="card event-card reveal"><div class="event-logo"><img src="${window.li(e.logo)}" alt="${esc(e.n)} logo" loading="lazy"></div><div class="card-body"><h3>${esc(e.n)}</h3>${e.y ? `<p>${esc(e.y)}</p>` : ""}</div></article>`).join(""),
    media: () => S.media.map((m) => `<a class="card media-card reveal" href="${m.url}" target="_blank" rel="noopener"><div class="media mc-media">${m.img ? `<img src="${m.img}" alt="" loading="lazy">` : `<span class="mc-logo"><img src="${window.li(m.logo)}" alt="${esc(m.by)} logo" loading="lazy"></span>`}<span class="mc-src ${m.src.toLowerCase()}">${esc(m.src)}</span></div><div class="card-body"><div class="meta"><span>${esc(m.by)}</span><span>${esc(m.y)}</span></div><h3>${esc(m.t)}</h3><span class="mc-go">View post ↗</span></div></a>`).join(""),
    posts: (el) => { const n = +el.dataset.limit || 99; return S.posts.slice(0, n).map(postCard).join(""); },
    club: (el) => { const c = S.club; const full = el.dataset.full !== undefined; const W = I.wheel;
      const sparks = Array.from({ length: 14 }, (_, i) => `<i style="left:${(i * 7.3 + 3) % 100}%;animation-duration:${6 + (i % 5) * 1.6}s;animation-delay:${(i * .9) % 7}s;transform:scale(${.5 + (i % 3) * .35})"></i>`).join("");
      return `<div class="club reveal"><div class="club-bg"></div><div class="spot"></div><span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span>
      <span class="gear g1">${W}</span><span class="gear g2">${W}</span><span class="gear g3">${W}</span><div class="sparks">${sparks}</div>
      <div class="club-in"><div class="club-logo-wrap"><div class="club-logo"><img src="${window.gi(c.logo,600)}" alt="${esc(c.name)} logo" width="600" height="600" loading="lazy"></div><span class="club-tag">My home since 2021</span></div>
      <div class="club-text"><span class="eyebrow" style="color:#fff">My home club</span><h2>${esc(c.name)}</h2>
      <p class="club-meta"><span>${esc(c.district)}</span><span>${esc(c.sponsor)}</span><span>Chartered ${esc(c.chartered)}</span></p>
      ${full ? `<p class="club-story">${esc(c.story)}</p>` : ""}
      <ol class="club-path">${c.path.map((x, i) => `<li style="--d:${i}"${i === c.path.length - 1 ? ' class="now"' : ""}><b>${esc(x.y)}</b><span>${esc(x.t)}</span></li>`).join("")}</ol>
      <div class="club-progress"><i></i></div>
      ${full ? `<ul class="club-wins">${c.wins.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      <div class="hero-ctas" style="margin-top:22px">${full ? "" : `<a class="btn btn-gold" href="/rotaract#club">The club story &rarr;</a>`}<a class="btn btn-ghost" href="${c.facebook}" target="_blank" rel="noopener">Club on Facebook</a></div>
      </div></div></div>`; },
    rail: (el) => { const imgs = S.gallery.filter((g) => g.img); const row = +el.dataset.row; const pick = imgs.filter((_, i) => i % 2 === row).slice(0, 16);
      const items = pick.map((g) => `<a class="rail-item" href="/gallery" aria-label="${esc(g.cap)}">${g.video ? '<i class="play">▶</i>' : ""}<img src="${window.gi(g.img,600)}" alt="${esc(g.cap)}" loading="lazy" width="${g.w}" height="${g.h}"><span>${esc(g.cap)}</span></a>`).join("");
      return `<div class="rail-track">${items}${items.replace(/<a /g, '<a aria-hidden="true" tabindex="-1" ')}</div>`; },
    hobbies: () => S.personal.hobbies.map((h) => `<article class="card reveal">${soon(h)}<div class="media">${h.img ? pic(h.img, h.t) : ph(h.t)}</div><div class="card-body"><h3>${esc(h.t)}</h3><p>${esc(h.d)}</p></div></article>`).join(""),
    ventures: (el) => { const V = S.ventures, e = V.et, full = el.hasAttribute("data-full");
      const lpsTiles = V.lps.imgs.map(([n, c], i) => `<button class="lps-tile${i === 0 ? " big" : ""}" data-lb="${esc(V.lps.t + ": " + c)}" data-full="/img/work/${n}-full.webp" aria-label="View drawing: ${esc(c)}"><img src="/img/work/${n}-${i === 0 ? 1200 : 600}.webp" alt="${esc(c)}" loading="lazy" decoding="async"><span>${esc(c)}</span></button>`).join("");
      return `<div class="vent reveal">
        <div class="vent-main card no-stripe"><div class="vent-head"><img class="vent-banner" src="/img/work/electro-tech-card-1200.webp" srcset="/img/work/electro-tech-card-800.webp 800w, /img/work/electro-tech-card-1200.webp 1200w, /img/work/electro-tech-card-2400.webp 2400w" sizes="(max-width:900px) 92vw, 760px" width="1200" height="420" alt="${esc(e.name)} logo: electrical and electronics supply" loading="lazy" decoding="async"><div><span class="tag gold">${esc(e.role)} · since ${esc(e.since)}</span></div></div>
          <p class="vent-intro">${esc(e.intro)}</p>
          <dl class="vent-facts">${e.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
          ${full ? `<h3 class="vent-h">What we supply</h3><ul class="vent-prod">${e.products.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><p class="vent-trust"><span aria-hidden="true">✓</span> ${esc(e.trust)}</p>` : `<ul class="vent-prod mini">${e.products.slice(0, 6).map((x) => `<li>${esc(x)}</li>`).join("")}<li class="more">+${e.products.length - 6} more</li></ul>`}
          <div class="vent-cta">${e.site ? `<a class="btn btn-gold" href="${e.site}" target="_blank" rel="noopener">Visit Electro Tech ↗</a>` : `<span class="soon-pill">Website coming soon</span>`}<a class="btn btn-ghost" href="mailto:${e.email}">${esc(e.email)}</a>${e.li ? `<a class="btn btn-ghost" href="${e.li}" target="_blank" rel="noopener">LinkedIn ↗</a>` : ""}${full ? "" : `<a class="btn btn-ghost" href="/about#ventures">More →</a>`}</div></div>
        <div class="vent-side"><button class="vent-brands card no-stripe" data-lb="Brands Electro Tech Inc supplies" data-full="/img/work/electro-tech-brands-1200.webp" aria-label="View brands Electro Tech supplies"><span class="eyebrow-s">Brands we supply</span><img src="/img/work/electro-tech-brands-${full ? 1200 : 600}.webp" alt="Brands supplied by Electro Tech Inc: KSTAR, Zigor, Vertiv, Vision, APC, Leoch, CSB, Sako, Mingch, Schneider Electric, ABB, Ricardo, Cummins, Perkins, General" loading="lazy"></button>
          <a class="vent-edu card no-stripe" href="${V.edu.url}" target="_blank" rel="noopener"><span class="eyebrow-s">Also co-founded · since ${esc(V.edu.since)}</span><b>${esc(V.edu.name)} ↗</b><span>${esc(V.edu.intro)}</span></a></div>
      </div>
      <div class="lps reveal"><div class="lps-txt"><span class="eyebrow-s">Case study · CAD</span><h3>${esc(V.lps.t)}</h3><p class="lps-sub">${esc(V.lps.sub)}</p><p>${esc(V.lps.d)}</p><p class="lps-role"><b>My role:</b> ${esc(V.lps.role)}</p></div><div class="lps-grid">${lpsTiles}</div></div>`; },
    experience: () => S.experience.map((x) => `<div class="xp"><div class="when">${esc(x.when)}${x.logo ? `<img class="xp-logo" src="${window.li(x.logo)}" alt="${esc(x.at)} logo" width="54" height="54" loading="lazy">` : ""}</div><div><h3>${esc(x.role)}</h3><div class="at">${x.link ? `<a href="${x.link}" target="_blank" rel="noopener">${esc(x.at)} ↗</a>` : esc(x.at)}</div><ul>${x.pts.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div></div>`).join(""),
    education: () => S.education.map((x) => `<div class="xp"><div class="when">${esc(x.when)}${x.logo ? `<img class="xp-logo" src="${window.li(x.logo)}" alt="${esc(x.at)} logo" width="54" height="54" loading="lazy">` : ""}</div><div><h3>${esc(x.role)}</h3><div class="at">${esc(x.at)}</div></div></div>`).join(""),
    skills: () => Object.entries(S.skills).map(([k, v]) => `<div class="card no-stripe reveal"><div class="card-body"><h3>${esc(k)}</h3><div class="skills">${v.map((s) => `<span>${esc(s)}</span>`).join("")}</div></div></div>`).join(""),
    speakingPhotos: () => { const P = (S.speakingPhotos || []).filter((x) => x && x.img); if (!P.length) return "";
      const src = (n, w) => /\.(webp|jpe?g|png|avif|gif)(\?|$)/i.test(n) || /^https?:/.test(n) ? n : `${n}-${w}.webp`;
      const wave = `<span class="spk-wave" aria-hidden="true">${"<i></i>".repeat(9)}</span>`;
      const card = (x, i) => { const main = i === 0;
        return `<figure class="spk-item${main ? " spk-main" : " spk-side"} reveal"><div class="spk-frame spk-tilt"><div class="spk-ph"><img src="${src(x.img, main ? 800 : 600)}" srcset="${src(x.img, 600)} 600w, ${src(x.img, 800)} 800w" sizes="${main ? "(max-width:860px) 92vw, 520px" : "(max-width:860px) 92vw, 300px"}" alt="${esc(x.alt || x.cap || "Mobin Shuvro speaking")}" width="800" height="800" ${main ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"><span class="spk-glare" aria-hidden="true"></span></div><span class="spk-mic" aria-hidden="true">${I.mic}</span>${main ? wave : ""}</div>
          <figcaption class="spk-txt">${main ? `<span class="eyebrow">On the mic</span>` : ""}<h3 class="spk-cap">${esc(x.cap || "")}</h3>${x.text ? `<p>${esc(x.text)}</p>` : ""}${main ? `<div class="spk-cta"><a class="btn btn-primary" href="/contact">Invite me to speak <span aria-hidden="true">→</span></a><a class="btn btn-ghost" href="#past-talks">See past talks</a><a class="btn btn-ghost" href="#upcoming">What's next</a></div>` : ""}</figcaption></figure>`; };
      return `<div class="spk-feat n${Math.min(P.length, 3)}">${P.slice(0, 3).map(card).join("")}</div>`; },
    speakingPast: () => S.speaking.past.map((s) => `<article class="card cause reveal"><div class="ico">${I.mic}</div><h3>${esc(s.t)}</h3><p>${esc(s.role)}${s.y ? " · " + esc(s.y) : ""}</p></article>`).join(""),
    speakingUp: () => S.speaking.upcoming.length ? S.speaking.upcoming.map((s) => `<article class="card cause"><h3>${esc(s.t)}</h3><p>${esc(s.when)}</p></article>`).join("")
      : `<article class="card cause"><span class="soon">Coming soon</span><h3>No public events announced yet</h3><p>Want me at yours? Send an invite below.</p></article>`
  };
  const unsp = (id, w) => /^(https?:|\/)/.test(id) ? id : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${Math.round(w * .525)}&q=72`;
  window.unsp = unsp;
  function postCard(p) {
    const d = new Date(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
    return `<a class="card post-card reveal" href="/blog/${p.slug}" data-search="${esc((p.title + " " + p.excerpt + " " + p.cat).toLowerCase())}"><div class="media">${p.photo ? `<img src="${unsp(p.photo, 700)}" srcset="${unsp(p.photo, 700)} 700w, ${unsp(p.photo, 1200)} 1200w" sizes="(max-width:620px) 92vw, 380px" alt="${esc(p.title)}" width="700" height="368" loading="lazy" onerror="this.onerror=null;this.removeAttribute('srcset');this.src='/blogs/opt/blog-${p.n}-600.webp'">` : `<img src="/blogs/opt/blog-${p.n}-600.webp" srcset="/blogs/opt/blog-${p.n}-600.webp 600w, /blogs/opt/blog-${p.n}-1200.webp 1200w" sizes="(max-width:620px) 92vw, 380px" alt="${esc(p.title)}" width="600" height="315" loading="lazy">`}</div><div class="card-body"><div class="meta"><span class="tag">${esc(p.cat)}</span><span>${d}</span><span>${p.read} min read</span></div><h3>${esc(p.title)}</h3><p>${esc(p.excerpt)}</p></div></a>`;
  }
  window.postCard = postCard;

  $$("[data-render]").forEach((el) => { const f = R[el.dataset.render]; if (f) el.innerHTML = f(el); });
  if (matchMedia("(hover:hover) and (pointer:fine)").matches && !matchMedia("(prefers-reduced-motion:reduce)").matches) $$(".spk-tilt").forEach((t) => {
    t.addEventListener("pointermove", (e) => { const b = t.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
      t.style.setProperty("--rx", (-y * 9).toFixed(2) + "deg"); t.style.setProperty("--ry", (x * 11).toFixed(2) + "deg"); t.style.setProperty("--gx", (x + .5) * 100 + "%"); t.style.setProperty("--gy", (y + .5) * 100 + "%"); t.classList.add("on"); });
    t.addEventListener("pointerleave", () => { t.classList.remove("on"); t.style.setProperty("--rx", "0deg"); t.style.setProperty("--ry", "0deg"); }); });
  window.__R = R;

  /* Volunteer list with filters */
  const vol = $("#volunteerList");
  if (vol) {
    const causes = ["All", ...new Set(S.volunteer.map((v) => v.cause))];
    const fb = $("#volFilters");
    fb.innerHTML = causes.map((c, i) => `<button class="chip${i ? "" : " on"}" data-f="${esc(c)}">${esc(c)}</button>`).join("");
    const draw = (f) => { vol.innerHTML = S.volunteer.filter((v) => f === "All" || v.cause === f).map((v) =>
      `<article class="card reveal in">${soon(v)}<div class="media">${v.video ? `<button class="vid-btn" data-video="/video/${v.video}.mp4" data-poster="/video/${v.video}-poster.webp" data-lb="${esc(v.title)}" aria-label="Play video: ${esc(v.title)}">${pic(v.img, v.title)}<span class="play">▶</span></button>` : v.img ? pic(v.img, v.title) : ph("Photos coming soon")}</div><div class="card-body"><div class="meta"><span class="tag">${esc(v.cause)}</span>${v.yrs ? `<span>${esc(v.yrs)}</span>` : ""}</div><h3>${esc(v.title)}</h3><p><i>${esc(v.org)}</i><br>${esc(v.did)}</p>${sdgBadges(v.sdgs)}</div></article>`).join(""); };
    draw("All");
    fb.addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (!b) return; $$(".chip", fb).forEach((x) => x.classList.toggle("on", x === b)); draw(b.dataset.f); });
  }

  /* Certificates with filters + lightbox */
  const cl = $("#certList");
  if (cl) {
    const cats = ["All", ...new Set(S.certificates.map((c) => c.cat))];
    const fb = $("#certFilters");
    fb.innerHTML = cats.map((c, i) => `<button class="chip${i ? "" : " on"}" data-f="${esc(c)}">${esc(c)}</button>`).join("");
    const draw = (f) => { cl.innerHTML = S.certificates.filter((c) => f === "All" || c.cat === f).map((c) =>
      `<article class="card reveal in"><button class="g-item" style="border:0;border-radius:0;margin:0" data-lb="${esc(c.t)}"${c.doc ? ` data-full="${/^(https?:|\/)/.test(c.doc) ? c.doc : "/img/certs/" + c.doc + "-1600.webp"}"` : ""} aria-label="View ${esc(c.t)}"><div class="media cert-media${c.doc ? " has-doc" : ""}" style="aspect-ratio:4/3">${c.doc ? `<img class="cert-doc" src="${/^(https?:|\/)/.test(c.doc) ? c.doc : "/img/certs/" + c.doc + "-640.webp"}" alt="${esc(c.t)} certificate" loading="lazy"><span class="cert-zoom">View certificate</span>` : c.logo ? `<img class="cert-logo" src="${window.li(c.logo)}" alt="${esc(c.by)} logo" loading="lazy">` : ph("Certificate image")}</div></button><div class="card-body"><div class="meta"><span class="tag gold">${esc(c.cat)}</span>${c.y ? `<span>${c.y}</span>` : ""}</div><h3>${esc(c.t)}</h3><p>${esc(c.by)}</p></div></article>`).join(""); };
    draw("All");
    fb.addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (!b) return; $$(".chip", fb).forEach((x) => x.classList.toggle("on", x === b)); draw(b.dataset.f); });
  }

  /* Gallery with tabs */
  const gl = $("#galleryList");
  if (gl) {
    const fb = $("#galFilters");
    fb.innerHTML = ["All", ...new Set(S.gallery.map((g) => g.cat))].map((c, i) => `<button class="chip${i ? "" : " on"}" data-f="${c}">${c}</button>`).join("");
    const hs = [260, 340, 220, 300, 380, 240];
    const draw = (f) => { gl.innerHTML = S.gallery.filter((g) => f === "All" || g.cat === f).map((g, i) =>
      `<button class="g-item${g.video ? " is-video" : ""}" data-lb="${esc(g.cap)}" data-full="${g.img ? `${window.gi(g.img,1200)}` : ""}"${g.video ? ` data-video="/video/${g.video}.mp4" data-poster="/video/${g.video}-poster.webp"` : ""}>${g.video ? '<span class="play">▶</span>' : ""}${g.img ? `<img src="${window.gi(g.img,600)}" srcset="${window.gi(g.img,600)} 600w, ${window.gi(g.img,1200)} 1200w" sizes="(max-width:620px) 92vw, 380px" alt="${esc(g.cap)}, Mobin Shuvro, Rotaract Club of Dhaka Dynamic" width="${g.w}" height="${g.h}" loading="lazy" decoding="async">` : `<div class="ph" style="height:${hs[i % hs.length]}px">${I.image}<span>${esc(g.cat)} photo coming soon</span></div>`}<span class="cap">${esc(g.cap)}</span></button>`).join(""); };
    draw("All");
    fb.addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (!b) return; $$(".chip", fb).forEach((x) => x.classList.toggle("on", x === b)); draw(b.dataset.f); });
  }

  /* Lightbox */
  if ($("[data-lb], #galleryList, #albums, #certList, #volunteerList")) {
    const lb = document.createElement("div"); lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true");
    lb.innerHTML = `<button class="lb-close" aria-label="Close">&times;</button><figure><div class="lb-media"></div><figcaption></figcaption></figure>`;
    document.body.append(lb);
    const close = () => { lb.classList.remove("open"); const v = lb.querySelector("video"); if (v) { v.pause(); v.remove(); } };
    lb.addEventListener("click", (e) => { if (e.target === lb || e.target.closest(".lb-close")) close(); });
    addEventListener("keydown", (e) => e.key === "Escape" && close());
    document.addEventListener("click", (e) => { const t = e.target.closest("[data-lb]"); if (!t) return;
      const img = t.querySelector("img"); $(".lb-media", lb).innerHTML = t.dataset.video ? `<video src="${t.dataset.video}" poster="${t.dataset.poster || ""}" controls autoplay playsinline style="max-height:78vh;width:100%"></video>` : img ? `<img src="${t.dataset.full || img.currentSrc || img.src}" alt="${esc(img.alt)}">` : ph(t.dataset.lb + " (image coming soon)");
      $("figcaption", lb).textContent = t.dataset.lb; lb.classList.add("open"); });
  }

  /* SDG interactions */
  const sg = $("#sdgGrid"), sp = $("#sdgPanel");
  if (sg && sp) {
    const show = (n) => { const w = S.sdgWork[n]; sp.style.setProperty("--c", sdgColor(n));
      sp.innerHTML = `<img class="sdg-panel-icon" src="${sdgIcon(n)}" alt="UN Sustainable Development Goal ${n} icon: ${esc(sdgName(n))}" width="84" height="84"><div><h3>SDG ${n}: ${esc(sdgName(n))}</h3><ul>${w.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;
      $$(".sdg", sg).forEach((b) => b.classList.toggle("active", +b.dataset.sdg === n)); };
    sg.addEventListener("click", (e) => { const b = e.target.closest(".sdg.on"); if (b) show(+b.dataset.sdg); });
    const first = +Object.keys(S.sdgWork)[0]; first && show(first);
  }

  /* Blog search */
  const bs = $("#blogSearch");
  bs && bs.addEventListener("input", () => { const q = bs.value.trim().toLowerCase();
    $$("#postGrid .post-card").forEach((c) => (c.style.display = c.dataset.search.includes(q) ? "" : "none")); });

  /* Stock cover on post pages */
  const cov = $(".article .cover img");
  if (cov) { const slug = location.pathname.split("/").pop().replace(/\.html$/, ""); const p = S.posts.find((x) => x.slug === slug);
    if (p && p.photo) { const fb = cov.getAttribute("src"); cov.onerror = () => { cov.onerror = null; cov.removeAttribute("srcset"); cov.src = fb; };
      cov.srcset = `${unsp(p.photo, 800)} 800w, ${unsp(p.photo, 1400)} 1400w`; cov.src = unsp(p.photo, 1400);
      cov.insertAdjacentHTML("afterend", '<span class="credit">Photo: <a href="https://unsplash.com" target="_blank" rel="noopener">Unsplash</a></span>'); } }

  /* Keep reading (on posts) */
  const kr = $("#keepReading");
  if (kr) { const cur = kr.dataset.slug; kr.innerHTML = S.posts.filter((p) => p.slug !== cur).slice(0, 3).map(postCard).join(""); }


  /* ---------- section entrance + title styles ---------- */
  if (!reduce) {
    const styles = ["rise", "blur", "flip", "slide"];
    $$("main > section").forEach((sec, i) => {
      if (sec.classList.contains("hero")) return;
      sec.classList.add("fx");
      const t = sec.querySelector(".h-sec, .page-head h1, .club h2, .cta-band h2");
      if (t) t.dataset.anim = sec.classList.contains("page-head") ? "letters" : styles[i % styles.length];
      $$(".grid, .rota-photos, .stats, .club-path, .sdg-grid, .filters, .hero-socials, .skills, .timeline", sec).forEach((g) =>
        [...g.children].forEach((c, k) => c.style.setProperty("--d", Math.min(k, 12))));
    });
    /* page titles: split into letters for a cascade */
    $$("[data-anim='letters']").forEach((h) => {
      let n = 0;
      const walk = (node) => [...node.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const f = document.createDocumentFragment();
          [...c.textContent].forEach((ch) => { if (ch === " ") { f.append(" "); return; } const sp = document.createElement("span"); sp.className = "ch"; sp.textContent = ch; sp.style.setProperty("--c", n++); f.append(sp); });
          c.replaceWith(f);
        } else if (c.nodeType === 1) walk(c);
      });
      walk(h); h.classList.add("lettered");
    });
  }

  /* ---------- text animation: split titles into words ---------- */
  if (!reduce) {
    const splitEl = (el) => {
      let i = 0;
      const walk = (node) => [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((t) => {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.append(t); return; }
            const w = document.createElement("span"); w.className = "w";
            const inner = document.createElement("span"); inner.textContent = t; inner.style.setProperty("--i", i++);
            w.append(inner); frag.append(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains("w")) walk(n);
      });
      walk(el); el.classList.add("split");
    };
    $$(".h-sec, .page-head h1, .article h1, .club h2, .cta-band h2").forEach((h) => { if (!h.classList.contains("lettered")) splitEl(h); });
  }

  /* ---------- 3D tilt + glare on cards ---------- */
  if (!reduce && matchMedia("(pointer:fine)").matches) {
    document.addEventListener("pointermove", (e) => {
      const c0 = e.target.closest(".card, .portrait, .rail-item"), c = c0 && c0.closest(".stack-cards") ? null : c0;
      $$(".tilting").forEach((x) => { if (x !== c) { x.classList.remove("tilting"); x.style.transform = ""; } });
      if (!c) return;
      const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      const max = c.classList.contains("portrait") ? 8 : 6;
      c.classList.add("tilting");
      c.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateY(-6px)`;
      c.style.setProperty("--gx", `${(px + .5) * 100}%`); c.style.setProperty("--gy", `${(py + .5) * 100}%`);
    }, { passive: true });
    document.addEventListener("pointerleave", () => $$(".tilting").forEach((x) => { x.classList.remove("tilting"); x.style.transform = ""; }));

    /* magnetic buttons */
    document.addEventListener("pointermove", (e) => {
      $$(".btn.mag").forEach((b) => { b.style.transform = ""; b.classList.remove("mag"); });
      const b = e.target.closest(".btn"); if (!b) return;
      const r = b.getBoundingClientRect(); b.classList.add("mag");
      b.style.transform = `translate(${((e.clientX - r.left) / r.width - .5) * 10}px, ${((e.clientY - r.top) / r.height - .5) * 8}px)`;
    }, { passive: true });
  }

  /* photo-rail slow: keep moving, ease down to 30% speed on hover */
  if (!reduce) $$(".photo-rail").forEach((rail) => {
    const track = rail.querySelector(".rail-track"); if (!track) return;
    track.style.animation = "none";
    const dir = rail.classList.contains("reverse") ? 1 : -1, base = rail.classList.contains("reverse") ? 34 : 40;
    let x = dir === 1 ? -track.scrollWidth / 2 : 0, speed = base, target = base, last = performance.now(), visible = true;
    rail.addEventListener("pointerenter", () => (target = base * 0.3));
    rail.addEventListener("pointerleave", () => (target = base));
    new IntersectionObserver((es) => (visible = es[0].isIntersecting)).observe(rail);
    const step = (t) => {
      const dt = Math.min((t - last) / 1000, 0.05); last = t;
      if (visible && !document.hidden) {
        speed += (target - speed) * Math.min(dt * 4, 1);
        const half = track.scrollWidth / 2; x += dir * speed * dt;
        if (x <= -half) x += half; if (x >= 0) x -= half;
        track.style.transform = `translate3d(${x}px,0,0)`;
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });

  /* roles: tap to open on touch */
  document.addEventListener("click", (e) => { const r = e.target.closest(".role"); if (!r) return; $$(".role.open").forEach((x) => x !== r && x.classList.remove("open")); r.classList.toggle("open"); });

  /* footer grid reveal */
  const ft = $(".footer");
  if (ft && !reduce) ft.addEventListener("pointermove", (e) => { const r = ft.getBoundingClientRect(); ft.style.setProperty("--fx", `${e.clientX - r.left}px`); ft.style.setProperty("--fy", `${e.clientY - r.top}px`); });

  /* club section: spotlight, parallax, chip glow */
  $$(".club").forEach((cl) => {
    if (reduce) return;
    cl.addEventListener("pointermove", (e) => {
      const r = cl.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      cl.style.setProperty("--mx", `${x * 100}%`); cl.style.setProperty("--my", `${y * 100}%`);
      cl.style.setProperty("--px", (x - .5).toFixed(3)); cl.style.setProperty("--py", (y - .5).toFixed(3));
      const li = e.target.closest(".club-path li");
      if (li) { const lr = li.getBoundingClientRect(); li.style.setProperty("--lx", `${e.clientX - lr.left}px`); li.style.setProperty("--ly", `${e.clientY - lr.top}px`); }
    });
    cl.addEventListener("pointerleave", () => { cl.style.setProperty("--px", 0); cl.style.setProperty("--py", 0); });
  });

  /* footer globe (cobe): auto-spin only, no interaction, loads when footer is near */
  const fg = $("#footGlobe");
  if (fg) {
    let started = false;
    const start = async () => {
      if (started) return; started = true;
      try {
        const { default: createGlobe } = await import("/vendor/cobe.min.js");
        const dark = () => root.dataset.theme === "dark";
        const opts = () => dark()
          ? { dark: 1, baseColor: [0.14, 0.2, 0.45], markerColor: [0.97, 0.72, 0.2], glowColor: [0.18, 0.26, 0.55], mapBrightness: 6, diffuse: 1.2 }
          : { dark: 1, baseColor: [0.42, 0.12, 0.48], markerColor: [1, 0.82, 0.48], glowColor: [0.45, 0.08, 0.32], mapBrightness: 6, diffuse: 1.2 };
        let phi = 4.0 + (120 * Math.PI) / 180, visible = true; const mob = matchMedia('(max-width:860px)').matches;
        const g = createGlobe(fg, { devicePixelRatio: 2, width: 800, height: 800, phi, theta: 0.22, mapSamples: 14000, ...opts(),
          markers: [{ location: [23.8103, 90.4125], size: 0.06 }] });
        new MutationObserver(() => g.update(opts())).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
        new IntersectionObserver((es) => (visible = es[0].isIntersecting)).observe(fg);
        const tick = () => { if (visible && !document.hidden) { if (!reduce) phi += mob ? 0.0011 : -0.0028; g.update({ phi }); } requestAnimationFrame(tick); };
        tick(); fg.classList.add("on");
      } catch (e) { fg.closest(".foot-globe").remove(); }
    };
    new IntersectionObserver((es) => es[0].isIntersecting && start(), { rootMargin: "300px" }).observe(fg);
  }

  /* gold glow following the mouse over "Shuvro" */
  $$(".shimmer").forEach((sh) => {
    sh.addEventListener("pointermove", (e) => {
      $$(".w > span", sh).concat(sh.querySelector(".w") ? [] : [sh]).forEach((t) => {
        const r = t.getBoundingClientRect();
        t.style.setProperty("--mx", `${e.clientX - r.left}px`); t.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
      sh.classList.add("hot");
    });
    sh.addEventListener("pointerleave", () => sh.classList.remove("hot"));
  });

  /* ---------- hero: 3D Rotaract ID card ---------- */
  const portrait = $("#heroCard");
  if (portrait) {
    const canGL = (() => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (e) { return false; } })();
    const flat = () => { portrait.insertAdjacentHTML("beforeend", '<img class="card-flat" src="/img/lanyard/card-front.webp?v=2" alt="Rotaract ID card of Abu Tauhid Md. Mobin Shuvro" width="1024" height="1536">'); portrait.classList.add("no-gl"); };
    if (!canGL) flat();
    else {
      const stage = document.createElement("div"); stage.className = "lanyard-stage"; stage.setAttribute("role", "img");
      stage.setAttribute("aria-label", "3D Rotaract ID card of Abu Tauhid Md. Mobin Shuvro. Drag to swing it, tap to flip it.");
      portrait.append(stage);
      const flatPh = document.createElement("img"); flatPh.className = "card-flat card-ph"; flatPh.src = "/img/lanyard/card-front.webp?v=2"; flatPh.alt = ""; flatPh.width = 1024; flatPh.height = 1536; portrait.append(flatPh);
      const go = () => import("/vendor/lanyard.min.js").then(({ mountLanyard }) => {
        const kill = mountLanyard(stage, {
          frontImage: "/img/lanyard/card-front.webp?v=2", backImage: "/img/lanyard/card-back.webp", strapImage: "/img/lanyard/strap.webp",
          cardColor: "#F8F7FA", finish: "glossy", cornerRadius: 0.25, size: innerWidth < 860 ? 0.62 : 0.74, strapLength: 0.24, strapWidth: 0.75,
          strapColor: "#000000", metal: "silver", breeze: reduce ? 0 : 0.18, damping: 0.72, intro: false, anchor: "center"
        });
        if (!kill) { stage.remove(); flat(); return; }
        requestAnimationFrame(() => { portrait.classList.add("ready"); setTimeout(() => flatPh.remove(), 700); });
        /* phone sensors: shake to swing, tilt to change gravity. Listen from the start. */
        if (kill.nudge && matchMedia("(pointer:coarse)").matches && !reduce) {
          let lastT = 0;
          const onMotion = (e) => {
            const a = e.acceleration && e.acceleration.x != null ? e.acceleration : null; if (!a) return;
            const mag = Math.hypot(a.x || 0, a.y || 0, a.z || 0), now = performance.now();
            if (mag < 1.8 || now - lastT < 40) return; lastT = now;
            const k = Math.min(mag, 25) / 25;
            kill.nudge(-(a.x || 0) * 0.6, (a.y || 0) * 0.3, (a.x > 0 ? 1 : -1) * (2 + k * 10));
          };
          const onTilt = (e) => {
            if (e.beta == null || !kill.setGravity) return;
            const bt = (e.beta * Math.PI) / 180, gm = ((e.gamma || 0) * Math.PI) / 180;
            const x = Math.cos(bt) * Math.sin(gm), y = -Math.sin(bt);
            const ang = ((screen.orientation && screen.orientation.angle) || window.orientation || 0) * Math.PI / 180;
            const rx = x * Math.cos(ang) + y * Math.sin(ang), ry = -x * Math.sin(ang) + y * Math.cos(ang);
            const mm = Math.hypot(rx, ry);
            if (mm < 0.3) kill.setGravity(rx * mm, -1 + mm); else kill.setGravity(rx, ry);
          };
          addEventListener("devicemotion", onMotion, { passive: true });
          addEventListener("deviceorientation", onTilt, { passive: true });
          /* iPhone only: Apple blocks sensors until the visitor touches the page once (any touch, anywhere) */
          const DM = window.DeviceMotionEvent, DO = window.DeviceOrientationEvent;
          if (DM && typeof DM.requestPermission === "function" && /iP(hone|ad|od)|Macintosh/.test(navigator.userAgent) && "ontouchend" in document) {
            const ask = () => { DM.requestPermission().catch(() => {}); if (DO && typeof DO.requestPermission === "function") DO.requestPermission().catch(() => {}); };
            addEventListener("touchend", ask, { once: true, passive: true });
          }
        }
      }).catch(() => { stage.remove(); flatPh.remove(); flat(); });
      /* load the 3D card after the page has painted, or on first interaction */
      let started = false; const start = () => { if (started) return; started = true; go(); };
      const idle = () => (window.requestIdleCallback ? requestIdleCallback(start, { timeout: 2500 }) : setTimeout(start, 1200));
      if (document.readyState === "complete") idle(); else addEventListener("load", idle, { once: true });
      ["pointerdown", "touchstart", "keydown"].forEach((ev) => addEventListener(ev, start, { once: true, passive: true }));
    }
  }

  /* Reveal + counters */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; e.target.classList.add("in"); io.unobserve(e.target); }), { rootMargin: "0px 0px -12% 0px", threshold: 0 });
  $$(".reveal, .split, .fx, .lettered, .eyebrow").forEach((el) => io.observe(el));
  const fmt = (n) => n.toLocaleString("en-US");
  const co = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; co.unobserve(e.target);
    const el = e.target, end = +el.dataset.count; if (reduce) { el.textContent = fmt(end); return; }
    const t0 = performance.now(), dur = 1600; const step = (t) => { const p = Math.min((t - t0) / dur, 1); el.textContent = fmt(Math.round(end * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }), { threshold: .4 });
  $$("[data-count]").forEach((el) => co.observe(el));
})();
