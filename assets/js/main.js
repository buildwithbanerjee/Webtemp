  function features() {
    var F = S.features;
    return section("why", F.title, F.subtitle, `<div class="grid grid-3">${list(F.items, function (f, i) {
      return `<article class="card feature reveal"><div class="icon-tile ${i % 2 ? "blue" : "red"}">${icon(f.icon)}</div><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></article>`;
    })}</div>`);
  }
  function joinSteps() {
    var J = S.join;
    return section("join", J.title, J.subtitle, `<div class="grid grid-4 steps">${list(J.steps, function (s, i) {
      return `<article class="card step reveal"><span class="step-num">${String(i + 1).padStart(2, "0")}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>${s.copy ? `<button class="btn btn-ip btn-sm" data-copy>${icon("copy")}<span>${esc(fullIP())}</span></button>` : ""}</article>`;
    })}</div>${J.note ? `<p class="note reveal">${icon("gamepad")} ${esc(J.note)}</p>` : ""}`);
  }
  function discord() {
    var D = S.discordCta;
    return `<section id="discord" class="section"><div class="container"><div class="discord-cta reveal">
      <div class="icon-tile blue big">${icon("message")}</div>
      <h2>${accentLast(D.title)}</h2>
      <p>${esc(D.text)}</p>
      <a class="btn btn-primary" href="${esc(S.discord)}" target="_blank" rel="noopener">${icon("message")}${esc(D.button)}</a>
      <div class="discord-stats">${D.stats.map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("<i>·</i>")}</div>
    </div></div></section>`;
  }

  /* ---------------- Inner pages ---------------- */
  function pageHero(title, sub) {
    return `<section class="page-hero"><div class="container reveal"><h1>${accentLast(title)}</h1>${sub ? "<p>" + esc(sub) + "</p>" : ""}</div></section>`;
  }
  var PAGES = {
    home: function () { return hero() + features() + modes() + roadmap() + ranks() + quickRules() + joinSteps() + discord(); },
    about: function () {
      var A = S.about;
      return pageHero(A.title, A.subtitle) + `<section class="section"><div class="container narrow">
        <div class="card prose reveal">${list(A.paragraphs, function (p) { return "<p>" + esc(p) + "</p>"; })}</div>
        <div class="grid grid-4 stats-row">${list(A.stats, function (s) { return `<div class="card stat-card reveal"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`; })}</div>
      </div></section>` + features() + discord();
    },
    lore: function () {
      var L = S.lore;
      return pageHero(L.title, L.subtitle) + `<section class="section"><div class="container narrow"><ol class="timeline">${list(L.chapters, function (c, i) {
        return `<li class="reveal"><span class="tl-dot ${i % 2 ? "blue" : "red"}">${icon("book")}</span><div class="card"><span class="eyebrow">Chapter ${i + 1}</span><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div></li>`;
      })}</ol></div></section>`;
    },
    rules: function () {
      var R = S.rulesFull;
      return pageHero(R.title, R.subtitle) + `<section class="section"><div class="container narrow">${list(R.sections, function (s, i) {
        return `<article class="card rule-block reveal"><div class="rb-head"><div class="icon-tile ${i % 2 ? "blue" : "red"}">${icon(s.icon)}</div><h3>${esc(s.title)}</h3></div><ol class="numbered">${list(s.rules, function (r) { return "<li>" + esc(r) + "</li>"; })}</ol></article>`;
      })}<p class="note reveal">${icon("message")} Questions or appeals? <a href="${esc(S.discord)}" target="_blank" rel="noopener">Open a ticket on Discord</a>.</p></div></section>`;
    },
    "how-to-join": function () {
      var H = S.howToJoin;
      return pageHero(H.title, H.subtitle) + `<section class="section"><div class="container">
        <div class="ip-panel card reveal"><span>Server address</span><strong>${esc(fullIP())}</strong><button class="btn btn-ip" data-copy>${icon("copy")}<span>Copy IP Address</span></button></div>
        <div class="grid grid-2">${list(H.editions, function (e, i) {
          return `<article class="card reveal"><div class="rb-head"><div class="icon-tile ${i % 2 ? "blue" : "red"}">${icon(e.icon)}</div><h3>${esc(e.title)}</h3></div><ol class="numbered">${list(e.steps, function (s) { return "<li>" + esc(s) + "</li>"; })}</ol></article>`;
        })}</div></div></section>` + joinSteps();
    },
    gallery: function () {
      var G = S.gallery;
      return pageHero(G.title, G.subtitle) + `<section class="section"><div class="container"><div class="grid grid-3 gallery">${list(G.items, function (g, i) {
        var inner = g.src ? `<img src="${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy">` : `<div class="ph ph-${i % 3}">${icon("image")}</div>`;
        return `<figure class="gal-item reveal" ${g.src ? 'data-full="' + esc(g.src) + '"' : ""}>${inner}<figcaption>${esc(g.caption)}</figcaption></figure>`;
      })}</div></div></section><div class="lightbox" hidden><button aria-label="Close">${icon("close")}</button><img alt=""></div>`;
    },
    staff: function () {
      var T = S.staff;
      return pageHero(T.title, T.subtitle) + `<section class="section"><div class="container">${list(T.groups, function (g) {
        return `<div class="staff-group reveal"><h2 class="group-title ${g.color || "red"}">${esc(g.role)}</h2><div class="grid grid-4">${list(g.members, function (m) {
          return `<article class="card staff-card"><img src="https://mc-heads.net/avatar/${encodeURIComponent(m.ign)}/96" alt="${esc(m.ign)}" width="72" height="72" loading="lazy"><h3>${esc(m.ign)}</h3><span class="role-tag ${g.color || "red"}">${esc(m.name)}</span></article>`;
        })}</div></div>`;
      })}</div></section>`;
    },
    hiring: function () {
      var Hh = S.hiring;
      return pageHero(Hh.title, Hh.subtitle) + `<section class="section"><div class="container"><div class="grid grid-3">${list(Hh.positions, function (p) {
        return `<article class="card position reveal"><div class="pos-head">${icon("briefcase")}<h3>${esc(p.title)}</h3><span class="pill ${p.open ? "open" : "closed"}">${p.open ? "Open" : "Closed"}</span></div><p>${esc(p.text)}</p><ul class="perks">${list(p.reqs, function (r) { return "<li>" + icon("check") + esc(r) + "</li>"; })}</ul>${p.open ? `<a class="btn btn-primary btn-block" href="${esc(p.url || Hh.applyUrl)}" target="_blank" rel="noopener">Apply Now</a>` : '<button class="btn btn-outline btn-block" disabled>Applications Closed</button>'}</article>`;
      })}</div></div></section>`;
    },
    contact: function () {
      var C = S.contact;
      var cards = `<a class="card contact-card reveal" href="${esc(S.discord)}" target="_blank" rel="noopener"><div class="icon-tile blue big">${icon("message")}</div><h3>Discord</h3><p>Open a support ticket or chat with the community.</p><span class="link">Join Discord ${icon("arrow")}</span></a>`;
      if (S.email) cards += `<a class="card contact-card reveal" href="mailto:${esc(S.email)}"><div class="icon-tile red big">${icon("mail")}</div><h3>Email</h3><p>For business, partnerships and anything private.</p><span class="link">${esc(S.email)}</span></a>`;
      cards += `<div class="card contact-card reveal"><div class="icon-tile red big">${icon("gamepad")}</div><h3>In-game</h3><p>Use /report or /helpop and an online staff member will respond.</p><button class="btn btn-ip btn-sm" data-copy>${icon("copy")}<span>${esc(fullIP())}</span></button></div>`;
      return pageHero(C.title, C.subtitle) + `<section class="section"><div class="container"><div class="grid grid-3">${cards}</div><p class="note reveal">${esc(C.note)}</p></div></section>`;
    }
  };

  /* ---------------- Render ---------------- */
  var md = document.querySelector('meta[name="description"]'); if (md && S.description) md.setAttribute("content", S.description);
  document.title = page === "home" ? S.pageTitle : ((S.nav.filter(function (n) { return n.page === page; })[0] || {}).label || "") + " | " + S.name;
  var app = document.getElementById("app");
  app.innerHTML = header() + "<main>" + (PAGES[page] || PAGES.home)() + "</main>" + footer() + '<div class="toast" role="status"></div>';

  /* Mobile nav */
  var toggle = document.querySelector(".nav-toggle"), links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      toggle.innerHTML = icon(open ? "close" : "menu");
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.innerHTML = icon("menu"); }
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".nav-inner") && links.classList.contains("open")) { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.innerHTML = icon("menu"); }
    });
  }
  var nav = document.querySelector(".nav");
  function syncNav() { if (nav) nav.classList.toggle("scrolled", window.scrollY > 12); }
  syncNav(); window.addEventListener("scroll", syncNav, { passive: true });

  var themeButton = document.querySelector("[data-theme-toggle]"), savedTheme = "dark";
  try { savedTheme = localStorage.getItem("webtemp-theme") || "dark"; } catch (e) {}
  document.documentElement.setAttribute("data-theme", savedTheme);
  if (themeButton) {
    themeButton.innerHTML = icon(savedTheme === "light" ? "moon" : "sun");
    themeButton.setAttribute("aria-label", savedTheme === "light" ? "Switch to dark theme" : "Switch to light theme");
    themeButton.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      themeButton.innerHTML = icon(next === "light" ? "moon" : "sun");
      themeButton.setAttribute("aria-label", next === "light" ? "Switch to dark theme" : "Switch to light theme");
      try { localStorage.setItem("webtemp-theme", next); } catch (e) {}
    });
  }

  /* Copy IP */
  var toast = document.querySelector(".toast"), toastTimer;
  function showToast(msg) { toast.textContent = msg; toast.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2200); }
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    var ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); var ok = false; try { ok = document.execCommand("copy"); } catch (e) {} ta.remove();
    return ok ? Promise.resolve() : Promise.reject(new Error("Clipboard unavailable"));
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-copy]");
    if (b) { copy(fullIP()).then(function () { showToast("Server address copied"); }).catch(function () { showToast("Copy failed. Address: " + fullIP()); }); return; }
    var g = e.target.closest("[data-full]"), lb = document.querySelector(".lightbox");
    if (g && lb) { lb.querySelector("img").src = g.getAttribute("data-full"); lb.hidden = false; return; }
    if (lb && !lb.hidden && (e.target === lb || e.target.closest(".lightbox button"))) lb.hidden = true;
  });
  document.addEventListener("keydown", function (e) { var lb = document.querySelector(".lightbox"); if (e.key === "Escape" && lb) lb.hidden = true; });

  /* Reveal on scroll */
  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else els.forEach(function (el) { el.classList.add("in"); });

  /* Live server status + local 24h activity chart (mcsrvstat.us) */
  if (!document.querySelector("[data-status]")) return;
  var KEY = "mc-activity-" + S.server.ip, DAY = 864e5;
  function load() { try { return (JSON.parse(localStorage.getItem(KEY)) || []).filter(function (p) { return Date.now() - p.t < DAY; }); } catch (e) { return []; } }
  function record(n) {
    var arr = load(), last = arr[arr.length - 1];
    if (!last || Date.now() - last.t > 5 * 60e3) arr.push({ t: Date.now(), n: n }); else last.n = Math.max(last.n, n);
    try { localStorage.setItem(KEY, JSON.stringify(arr)); } catch (e) {}
  }
  function draw() {
    var arr = load();
    var peak = arr.reduce(function (m, p) { return Math.max(m, p.n); }, 0);
    var avg = arr.length ? Math.round(arr.reduce(function (s, p) { return s + p.n; }, 0) / arr.length) : 0;
    document.querySelector("[data-peak]").textContent = peak;
    document.querySelector("[data-avg]").textContent = avg;
    var box = document.querySelector("[data-chart]");
    if (arr.length < 2) return;
    var W = 300, H = 80, t0 = arr[0].t, span = (arr[arr.length - 1].t - t0) || 1, top = Math.max(peak, 1);
    var pts = arr.map(function (p) { return [((p.t - t0) / span) * W, H - (p.n / top) * (H - 10) - 5]; });
    var line = pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ");
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" class="spark"><defs><linearGradient id="sg" x1="0" x2="1"><stop offset="0" stop-color="#3b82f6"/><stop offset="1" stop-color="#ef3340"/></linearGradient><linearGradient id="sf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ef3340" stop-opacity=".35"/><stop offset="1" stop-color="#ef3340" stop-opacity="0"/></linearGradient></defs><polygon points="0,${H} ${line} ${W},${H}" fill="url(#sf)"/><polyline points="${line}" fill="none" stroke="url(#sg)" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>`;
  }
  var statusBusy = false;
  function update() {
    if (statusBusy) return;
    if (!S.server.ip || S.server.ip === "play.example.com") {
      document.querySelectorAll("[data-status-text]").forEach(function (el) { el.textContent = "Demo setup"; });
      document.querySelectorAll("[data-players]").forEach(function (el) { el.textContent = "—/" + S.server.maxPlayers; });
      return;
    }
    statusBusy = true;
    var controller = "AbortController" in window ? new AbortController() : null;
    var timeout = setTimeout(function () { if (controller) controller.abort(); }, 9000);
    fetch("https://api.mcsrvstat.us/3/" + encodeURIComponent(fullIP()), { signal: controller ? controller.signal : undefined, cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("Status service unavailable"); return r.json(); })
      .then(function (d) {
        var online = !!d.online, count = online && d.players ? Number(d.players.online) || 0 : 0, max = (d.players && d.players.max) || S.server.maxPlayers;
        document.querySelectorAll("[data-status]").forEach(function (el) {
          el.classList.toggle("online", online); el.classList.toggle("offline", !online);
          var label = el.querySelector("[data-status-text]"); if (label) label.textContent = online ? "Online" : "Offline";
        });
        document.querySelectorAll("[data-players]").forEach(function (el) { el.textContent = count + "/" + max; });
        if (online) record(count); draw();
      })
      .catch(function () {
        document.querySelectorAll("[data-status-text]").forEach(function (el) { el.textContent = "Unavailable"; });
        document.querySelectorAll("[data-players]").forEach(function (el) { el.textContent = "—/" + S.server.maxPlayers; });
      })
      .then(function () { clearTimeout(timeout); statusBusy = false; });
  }
  update(); setInterval(update, 60e3);
})();

  function joinSteps() {
    var J = S.join;
    return section("join", J.title, J.subtitle, `<div class="grid grid-4 steps">${list(J.steps, function (s, i) {
      return `<article class="card step reveal"><span class="step-num">${String(i + 1).padStart(2, "0")}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>${s.copy ? `<button class="btn btn-ip btn-sm" data-copy>${icon("copy")}<span>${esc(fullIP())}</span></button>` : ""}</article>`;
    })}</div>${J.note ? `<p class="note reveal">${icon("gamepad")} ${esc(J.note)}</p>` : ""}`);
  }
  function discord() {
    var D = S.discordCta;
    return `<section id="discord" class="section"><div class="container"><div class="discord-cta reveal">
      <div class="icon-tile blue big">${icon("message")}</div>
      <h2>${accentLast(D.title)}</h2>
      <p>${esc(D.text)}</p>
      <a class="btn btn-primary" href="${esc(S.discord)}" target="_blank" rel="noopener">${icon("message")}${esc(D.button)}</a>
      <div class="discord-stats">${D.stats.map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("<i>·</i>")}</div>
    </div></div></section>`;
  }

  /* ---------------- Inner pages ---------------- */
  function pageHero(title, sub) {
    return `<section class="page-hero"><div class="container reveal"><h1>${accentLast(title)}</h1>${sub ? "<p>" + esc(sub) + "</p>" : ""}</div></section>`;
  }
  var PAGES = {
    home: function () { return hero() + communityStrip() + modes() + ranks() + quickRules() + features() + joinSteps() + discord(); },
    about: function () {
      var A = S.about;
      return pageHero(A.title, A.subtitle) + `<section class="section"><div class="container narrow">
        <div class="card prose reveal">${list(A.paragraphs, function (p) { return "<p>" + esc(p) + "</p>"; })}</div>
        <div class="grid grid-4 stats-row">${list(A.stats, function (s) { return `<div class="card stat-card reveal"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`; })}</div>
      </div></section>` + features() + discord();
    },
    lore: function () {
      var L = S.lore;
      return pageHero(L.title, L.subtitle) + `<section class="section"><div class="container narrow"><ol class="timeline">${list(L.chapters, function (c, i) {
        return `<li class="reveal"><span class="tl-dot ${i % 2 ? "blue" : "red"}">${icon("book")}</span><div class="card"><span class="eyebrow">Chapter ${i + 1}</span><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div></li>`;
      })}</ol></div></section>`;
    },
    rules: function () {
      var R = S.rulesFull;
      return pageHero(R.title, R.subtitle) + `<section class="section"><div class="container narrow">${list(R.sections, function (s, i) {
        return `<article class="card rule-block reveal"><div class="rb-head"><div class="icon-tile ${i % 2 ? "blue" : "red"}">${icon(s.icon)}</div><h3>${esc(s.title)}</h3></div><ol class="numbered">${list(s.rules, function (r) { return "<li>" + esc(r) + "</li>"; })}</ol></article>`;
      })}<p class="note reveal">${icon("message")} Questions or appeals? <a href="${esc(S.discord)}" target="_blank" rel="noopener">Open a ticket on Discord</a>.</p></div></section>`;
    },
    "how-to-join": function () {
      var H = S.howToJoin;
      return pageHero(H.title, H.subtitle) + `<section class="section"><div class="container">
        <div class="ip-panel card reveal"><span>Server address</span><strong>${esc(fullIP())}</strong><button class="btn btn-ip" data-copy>${icon("copy")}<span>Copy IP Address</span></button></div>
        <div class="grid grid-2">${list(H.editions, function (e, i) {
          return `<article class="card reveal"><div class="rb-head"><div class="icon-tile ${i % 2 ? "blue" : "red"}">${icon(e.icon)}</div><h3>${esc(e.title)}</h3></div><ol class="numbered">${list(e.steps, function (s) { return "<li>" + esc(s) + "</li>"; })}</ol></article>`;
        })}</div></div></section>` + joinSteps();
    },
    gallery: function () {
      var G = S.gallery;
      return pageHero(G.title, G.subtitle) + `<section class="section"><div class="container"><div class="grid grid-3 gallery">${list(G.items, function (g, i) {
        var inner = g.src ? `<img src="${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy">` : `<div class="ph ph-${i % 3}">${icon("image")}</div>`;
        return `<figure class="gal-item reveal" ${g.src ? 'data-full="' + esc(g.src) + '"' : ""}>${inner}<figcaption>${esc(g.caption)}</figcaption></figure>`;
      })}</div></div></section><div class="lightbox" hidden><button aria-label="Close">${icon("close")}</button><img alt=""></div>`;
    },
    staff: function () {
      var T = S.staff;
      return pageHero(T.title, T.subtitle) + `<section class="section"><div class="container">${list(T.groups, function (g) {
        return `<div class="staff-group reveal"><h2 class="group-title ${g.color || "red"}">${esc(g.role)}</h2><div class="grid grid-4">${list(g.members, function (m) {
          return `<article class="card staff-card"><img src="https://mc-heads.net/avatar/${encodeURIComponent(m.ign)}/96" alt="${esc(m.ign)}" width="72" height="72" loading="lazy"><h3>${esc(m.ign)}</h3><span class="role-tag ${g.color || "red"}">${esc(m.name)}</span></article>`;
        })}</div></div>`;
      })}</div></section>`;
    },
    hiring: function () {
      var Hh = S.hiring;
      return pageHero(Hh.title, Hh.subtitle) + `<section class="section"><div class="container"><div class="grid grid-3">${list(Hh.positions, function (p) {
        return `<article class="card position reveal"><div class="pos-head">${icon("briefcase")}<h3>${esc(p.title)}</h3><span class="pill ${p.open ? "open" : "closed"}">${p.open ? "Open" : "Closed"}</span></div><p>${esc(p.text)}</p><ul class="perks">${list(p.reqs, function (r) { return "<li>" + icon("check") + esc(r) + "</li>"; })}</ul>${p.open ? `<a class="btn btn-primary btn-block" href="${esc(p.url || Hh.applyUrl)}" target="_blank" rel="noopener">Apply Now</a>` : '<button class="btn btn-outline btn-block" disabled>Applications Closed</button>'}</article>`;
      })}</div></div></section>`;
    },
    contact: function () {
      var C = S.contact;
      var cards = `<a class="card contact-card reveal" href="${esc(S.discord)}" target="_blank" rel="noopener"><div class="icon-tile blue big">${icon("message")}</div><h3>Discord</h3><p>Open a support ticket or chat with the community.</p><span class="link">Join Discord ${icon("arrow")}</span></a>`;
      if (S.email) cards += `<a class="card contact-card reveal" href="mailto:${esc(S.email)}"><div class="icon-tile red big">${icon("mail")}</div><h3>Email</h3><p>For business, partnerships and anything private.</p><span class="link">${esc(S.email)}</span></a>`;
      cards += `<div class="card contact-card reveal"><div class="icon-tile red big">${icon("gamepad")}</div><h3>In-game</h3><p>Use /report or /helpop and an online staff member will respond.</p><button class="btn btn-ip btn-sm" data-copy>${icon("copy")}<span>${esc(fullIP())}</span></button></div>`;
      return pageHero(C.title, C.subtitle) + `<section class="section"><div class="container"><div class="grid grid-3">${cards}</div><p class="note reveal">${esc(C.note)}</p></div></section>`;
    }
  };

  /* ---------------- Render ---------------- */
  var md = document.querySelector('meta[name="description"]'); if (md && S.description) md.setAttribute("content", S.description);
  document.title = page === "home" ? S.pageTitle : ((S.nav.filter(function (n) { return n.page === page; })[0] || {}).label || "") + " | " + S.name;
  var app = document.getElementById("app");
  app.innerHTML = header() + "<main>" + (PAGES[page] || PAGES.home)() + "</main>" + footer() + '<div class="toast" role="status"></div>';

  /* Mobile nav */
  var toggle = document.querySelector(".nav-toggle"), links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      toggle.innerHTML = icon(open ? "close" : "menu");
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.innerHTML = icon("menu"); }
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".nav-inner") && links.classList.contains("open")) { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.innerHTML = icon("menu"); }
    });
  }
  var nav = document.querySelector(".nav");
  function syncNav() { if (nav) nav.classList.toggle("scrolled", window.scrollY > 12); }
  syncNav(); window.addEventListener("scroll", syncNav, { passive: true });

  var themeButton = document.querySelector("[data-theme-toggle]"), savedTheme = "dark";
  try { savedTheme = localStorage.getItem("webtemp-theme") || "dark"; } catch (e) {}
  document.documentElement.setAttribute("data-theme", savedTheme);
  if (themeButton) {
    themeButton.innerHTML = icon(savedTheme === "light" ? "moon" : "sun");
    themeButton.setAttribute("aria-label", savedTheme === "light" ? "Switch to dark theme" : "Switch to light theme");
    themeButton.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      themeButton.innerHTML = icon(next === "light" ? "moon" : "sun");
      themeButton.setAttribute("aria-label", next === "light" ? "Switch to dark theme" : "Switch to light theme");
      try { localStorage.setItem("webtemp-theme", next); } catch (e) {}
    });
  }

  /* Copy IP */
  var toast = document.querySelector(".toast"), toastTimer;
  function showToast(msg) { toast.textContent = msg; toast.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2200); }
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    var ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select(); var ok = false; try { ok = document.execCommand("copy"); } catch (e) {} ta.remove();
    return ok ? Promise.resolve() : Promise.reject(new Error("Clipboard unavailable"));
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-copy]");
    if (b) { copy(fullIP()).then(function () { showToast("Server address copied"); }).catch(function () { showToast("Copy failed. Address: " + fullIP()); }); return; }
    var g = e.target.closest("[data-full]"), lb = document.querySelector(".lightbox");
    if (g && lb) { lb.querySelector("img").src = g.getAttribute("data-full"); lb.hidden = false; return; }
    if (lb && !lb.hidden && (e.target === lb || e.target.closest(".lightbox button"))) lb.hidden = true;
  });
  document.addEventListener("keydown", function (e) { var lb = document.querySelector(".lightbox"); if (e.key === "Escape" && lb) lb.hidden = true; });

  /* Reveal on scroll */
  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else els.forEach(function (el) { el.classList.add("in"); });

  /* Live server status + local 24h activity chart (mcsrvstat.us) */
  if (!document.querySelector("[data-status]")) return;
  var KEY = "mc-activity-" + S.server.ip, DAY = 864e5;
  function load() { try { return (JSON.parse(localStorage.getItem(KEY)) || []).filter(function (p) { return Date.now() - p.t < DAY; }); } catch (e) { return []; } }
  function record(n) {
    var arr = load(), last = arr[arr.length - 1];
    if (!last || Date.now() - last.t > 5 * 60e3) arr.push({ t: Date.now(), n: n }); else last.n = Math.max(last.n, n);
    try { localStorage.setItem(KEY, JSON.stringify(arr)); } catch (e) {}
  }
  function draw() {
    var arr = load();
    var peak = arr.reduce(function (m, p) { return Math.max(m, p.n); }, 0);
    var avg = arr.length ? Math.round(arr.reduce(function (s, p) { return s + p.n; }, 0) / arr.length) : 0;
    document.querySelector("[data-peak]").textContent = peak;
    document.querySelector("[data-avg]").textContent = avg;
    var box = document.querySelector("[data-chart]");
    if (arr.length < 2) return;
    var W = 300, H = 80, t0 = arr[0].t, span = (arr[arr.length - 1].t - t0) || 1, top = Math.max(peak, 1);
    var pts = arr.map(function (p) { return [((p.t - t0) / span) * W, H - (p.n / top) * (H - 10) - 5]; });
    var line = pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ");
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" class="spark"><defs><linearGradient id="sg" x1="0" x2="1"><stop offset="0" stop-color="#3b82f6"/><stop offset="1" stop-color="#ef3340"/></linearGradient><linearGradient id="sf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ef3340" stop-opacity=".35"/><stop offset="1" stop-color="#ef3340" stop-opacity="0"/></linearGradient></defs><polygon points="0,${H} ${line} ${W},${H}" fill="url(#sf)"/><polyline points="${line}" fill="none" stroke="url(#sg)" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>`;
  }
  var statusBusy = false;
  function update() {
    if (statusBusy) return;
    if (!S.server.ip || S.server.ip === "play.example.com") {
      document.querySelectorAll("[data-status-text]").forEach(function (el) { el.textContent = "Demo setup"; });
      document.querySelectorAll("[data-players]").forEach(function (el) { el.textContent = "—/" + S.server.maxPlayers; });
      return;
    }
    statusBusy = true;
    var controller = "AbortController" in window ? new AbortController() : null;
    var timeout = setTimeout(function () { if (controller) controller.abort(); }, 9000);
    fetch("https://api.mcsrvstat.us/3/" + encodeURIComponent(fullIP()), { signal: controller ? controller.signal : undefined, cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("Status service unavailable"); return r.json(); })
      .then(function (d) {
        var online = !!d.online, count = online && d.players ? Number(d.players.online) || 0 : 0, max = (d.players && d.players.max) || S.server.maxPlayers;
        document.querySelectorAll("[data-status]").forEach(function (el) {
          el.classList.toggle("online", online); el.classList.toggle("offline", !online);
          var label = el.querySelector("[data-status-text]"); if (label) label.textContent = online ? "Online" : "Offline";
        });
        document.querySelectorAll("[data-players]").forEach(function (el) { el.textContent = count + "/" + max; });
        if (online) record(count); draw();
      })
      .catch(function () {
        document.querySelectorAll("[data-status-text]").forEach(function (el) { el.textContent = "Unavailable"; });
        document.querySelectorAll("[data-players]").forEach(function (el) { el.textContent = "—/" + S.server.maxPlayers; });
      })
      .then(function () { clearTimeout(timeout); statusBusy = false; });
  }
  update(); setInterval(update, 60e3);
})();
