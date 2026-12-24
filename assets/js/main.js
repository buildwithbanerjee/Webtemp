(function () {
  "use strict";
  var S = window.SITE;
  var page = document.body.getAttribute("data-page") || "home";
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  var ICONS = {
    coins: '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
    bed: '<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',
    swords: '<polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" x2="19" y1="19" y2="13"/><line x1="16" x2="20" y1="16" y2="20"/><line x1="19" x2="21" y1="21" y2="19"/><polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"/><line x1="5" x2="9" y1="14" y2="18"/><line x1="7" x2="4" y1="17" y2="20"/><line x1="3" x2="5" y1="19" y2="21"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    crown: '<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7z"/><path d="M5 20h14"/>',
    ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
    gamepad: '<line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="15" x2="15.01" y1="13" y2="13"/><line x1="18" x2="18.01" y1="11" y2="11"/><rect width="20" height="12" x="2" y="6" rx="2"/>',
    gavel: '<path d="m14 13-7.5 7.5a2.12 2.12 0 0 1-3-3L11 10"/><path d="m16 16 6-6M8 8l6-6M9 7l8 8M21 11l-8-8"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
    moon: '<path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z"/><path d="M20 17v5H6.5A2.5 2.5 0 0 1 4 19.5"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
    arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>'
  };
  function icon(name, cls) {
    return `<svg class="icon ${cls || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.zap}</svg>`;
  }
  function fullIP() { return S.server.port ? S.server.ip + ":" + S.server.port : S.server.ip; }
  function accentLast(t) {
    t = String(t); var i = t.lastIndexOf(" ");
    return i < 0 ? '<span class="accent">' + esc(t) + "</span>" : esc(t.slice(0, i)) + ' <span class="accent">' + esc(t.slice(i + 1)) + "</span>";
  }
  function head(title, sub) {
    return `<div class="section-head reveal"><h2>${accentLast(title)}</h2>${sub ? "<p>" + esc(sub) + "</p>" : ""}</div>`;
  }
  function section(id, title, sub, inner, cls) {
    return `<section id="${id}" class="section ${cls || ""}"><div class="container">${head(title, sub)}${inner}</div></section>`;
  }
  function list(arr, fn) { return (arr || []).map(fn).join(""); }

  /* ---------------- Layout ---------------- */
  function header() {
    return `<div class="announcement-bar"><div class="container announcement-inner"><span class="announcement-mark"><i></i> THE COMMUNITY STARTS HERE</span><span class="announcement-copy">Your next great adventure is one connection away.</span><a href="how-to-join.html">Find your way in ${icon("arrow")}</a></div></div>
    <header class="nav"><div class="container nav-inner">
      <a class="brand" href="./index.html"><span class="brand-mark"><img src="${S.logo}" alt="" width="36" height="36"></span><span>${esc(S.name)}<small>YOUR WORLD. YOUR RULES.</small></span></a>
      <nav class="nav-links" id="primary-navigation">${list(S.nav, function (n) { return `<a href="${n.href}" class="${n.page === page ? "active" : ""}" ${n.page === page ? 'aria-current="page"' : ""}>${esc(n.label)}</a>`; })}</nav>
      <div class="nav-actions"><button class="theme-toggle" type="button" data-theme-toggle aria-label="Switch color theme" title="Switch color theme">${icon("sun")}</button><a class="btn btn-nav" href="${esc(S.discord)}" target="_blank" rel="noopener noreferrer">Join community ${icon("arrow")}</a><button class="nav-toggle" type="button" aria-label="Open navigation" aria-controls="primary-navigation" aria-expanded="false">${icon("menu")}</button></div>
    </div></header>`;
  }
  function footer() {
    return `<footer class="footer">
      <div class="container footer-inner">
        <a class="brand" href="./"><img src="${S.logo}" alt="" width="28" height="28"><span>${esc(S.name)}</span></a>
        <button class="footer-ip" data-copy>${icon("copy")}<span>${esc(fullIP())}</span></button>
        <p>&copy; ${esc(S.year)} ${esc(S.name)}</p>
      </div>
    </footer>`;
  }

  /* ---------------- Home sections ---------------- */
  function serverCard() {
    var s = S.server;
    return `<aside class="server-card"><div class="server-card-glow"></div>
      <div class="sc-topline"><span>LIVE SERVER STATUS</span><span class="sc-live"><i></i> REAL-TIME</span></div>
      <div class="sc-head"><img src="${esc(S.logo)}" alt="" width="48" height="48"><div class="sc-name"><strong>${esc(S.name)}</strong><span>${esc(s.label)}</span></div><span class="status" data-status><span class="dot"></span><span data-status-text>Checking…</span></span></div>
      <div class="sc-stats"><div class="stat"><span>PLAYERS ONLINE</span><strong data-players>—/${esc(s.maxPlayers)}</strong></div><div class="stat"><span>GAME VERSION</span><strong>${esc(s.version)}</strong></div></div>
      <div class="server-address"><div><span>SERVER ADDRESS</span><strong>${esc(fullIP())}</strong></div><button class="copy-icon" type="button" data-copy aria-label="Copy server address">${icon("copy")}</button></div>
      <button class="btn btn-ip btn-block" type="button" data-copy>${icon("copy")}<span>Copy server address</span></button>
      <div class="chips">${list(s.editions, function (e) { return `<span class="chip">${esc(e)} EDITION</span>`; })}</div>
      <div class="activity"><div class="activity-head"><div><strong>${icon("activity")} Player activity</strong><span>Locally observed over the last 24 hours</span></div><div class="activity-nums"><span>Peak <b data-peak>0</b></span><span>Avg <b data-avg>0</b></span></div></div><div class="activity-chart" data-chart><p>Gathering activity data</p><small>Updates as visitors view the server status</small></div></div>
      <p class="sc-footnote">Status provided by mcsrvstat.us · Refreshes every minute</p>
    </aside>`;
  }
  function hero() {
    return `<section class="home-hero">
      <div class="home-hero-grid container">
        <div class="home-hero-copy">
          <span class="home-eyebrow"><i></i> MINECRAFT MULTIPLAYER NETWORK</span>
          <h1>Your world.<br><em>Your adventure.</em></h1>
          <p>${esc(S.subtitle)}</p>
          <div class="home-actions">
            <a class="home-button" href="#connect">Join the server ${icon("arrow")}</a>
            <a class="home-text-link" href="#modes">Explore game modes</a>
          </div>
          <div class="home-meta"><span>JAVA + BEDROCK</span><b></b><span>FREE TO JOIN</span><b></b><span>COMMUNITY FIRST</span></div>
        </div>
        <div class="home-visual" aria-hidden="true">
          <div class="home-visual-sun"></div>
          <div class="home-visual-horizon"></div>
          <div class="home-block home-block-a"></div><div class="home-block home-block-b"></div><div class="home-block home-block-c"></div>
          <div class="home-visual-caption"><span>THE WORLD IS YOURS</span><strong>START BUILDING.</strong></div>
        </div>
      </div>
      <div class="container home-serverbar" id="connect">
        <div class="home-server-label"><span class="home-server-dot"></span><div><strong>${esc(S.name)}</strong><small>SERVER ADDRESS</small></div></div>
        <code>${esc(fullIP())}</code>
        <div class="home-server-state" data-status><i class="dot"></i><span data-status-text>Checking…</span></div>
        <div class="home-server-players"><small>PLAYERS</small><strong data-players>—/${esc(S.server.maxPlayers)}</strong></div>
        <button type="button" class="home-copy" data-copy> ${icon("copy")} Copy IP </button>
      </div>
    </section>`;
  }
  function communityStrip() {
    return `<section class="community-strip"><div class="container community-strip-inner"><div><span class="strip-label">ONE COMMUNITY</span><strong>Many ways to play.</strong></div><span class="strip-divider"></span><div><strong>JAVA + BEDROCK</strong><small>Play together</small></div><div><strong>FAIR PLAY</strong><small>Skill over shortcuts</small></div><div><strong>PLAYER FIRST</strong><small>Your world matters</small></div><a href="about.html" class="strip-link">OUR STORY ${icon("arrow")}</a></div></section>`;
  }
  function modes() {
    return section("modes", S.modes.title, S.modes.subtitle, `<div class="grid grid-2">${list(S.modes.items, function (m) {
      return `<article class="card mode reveal"><div class="icon-tile ${m.color || "red"}">${icon(m.icon)}</div><div><h3>${esc(m.title)}</h3><p>${esc(m.text)}</p></div></article>`;
    })}</div>`);
  }
  function ranks() {
    var R = S.ranks;
    return section("ranks", R.title, R.subtitle, `
      <div class="philosophy reveal">${icon("shield")}<p><strong>Our philosophy:</strong> ${esc(R.philosophy)}</p></div>
      <div class="grid grid-3 pricing">${list(R.items, function (r) {
        return `<article class="card price ${r.highlight ? "hl-" + r.highlight : ""} reveal">
          ${r.badge ? `<span class="badge ${r.highlight || ""}">${esc(r.badge)}</span>` : ""}
          <div class="price-head">${icon("crown")}<h3>${esc(r.name)}</h3></div>
          <div class="amount"><span class="cur">${esc(S.currency)}</span>${esc(r.price)}<span class="per">/${esc(r.period)}</span></div>
          <ul class="perks">${list(r.perks, function (p) { return "<li>" + icon("check") + esc(p) + "</li>"; })}</ul>
          <a class="btn ${r.highlight ? "btn-primary" : "btn-outline"} btn-block" href="${esc(r.url || S.storeUrl)}" target="_blank" rel="noopener">Get ${esc(r.name)}</a>
        </article>`;
      })}</div>`);
  }
  function quickRules() {
    var Q = S.quickRules;
    return section("rules", Q.title, Q.subtitle, `<div class="grid grid-4">${list(Q.items, function (q, i) {
      return `<article class="card rule reveal"><div class="icon-tile ${i % 2 ? "blue" : "red"}">${icon(q.icon)}</div><h3>${esc(q.title)}</h3><ul class="dash">${list(q.rules, function (r) { return "<li>" + esc(r) + "</li>"; })}</ul></article>`;
    })}</div><div class="center reveal"><a class="btn btn-ghost" href="rules.html">View Complete Rules ${icon("arrow")}</a></div>`);
  }
  function features() {
    var F = S.features.items.slice(0, 3);
    return section("why", "A better way to play", "A community built around the game, not the grind.", `<div class="home-feature-row">${list(F, function (f, i) {
      return `<article class="home-feature reveal"><span>0${i+1}</span><div class="home-feature-icon">${icon(f.icon)}</div><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></article>`;
    })}</div>`);
  }
  function modes() {
    return section("modes", "Find your game", "Different ways to play. One place to call home.", `<div class="home-mode-grid">${list(S.modes.items, function (m, i) {
      return `<article class="home-mode reveal"><span class="home-mode-number">0${i+1}</span><div class="home-mode-icon">${icon(m.icon)}</div><h3>${esc(m.title)}</h3><p>${esc(m.text)}</p><span class="home-mode-line"></span></article>`;
    })}</div>`);
  }
  function roadmap() {
    return section("roadmap", "A world that keeps growing", "Built with the community, updated for the next adventure.", `<div class="lazer-roadmap">
      <article class="lazer-roadmap-item reveal"><span class="roadmap-date">01 / FOUNDATION</span><b>01</b><h3>Find your place</h3><p>Join the community, meet your people and explore the world.</p><span class="roadmap-state">THE BEGINNING</span></article>
      <article class="lazer-roadmap-item reveal"><span class="roadmap-date">02 / ADVENTURE</span><b>02</b><h3>Make your mark</h3><p>Build, trade, compete and shape the world alongside other players.</p><span class="roadmap-state">YOUR STORY</span></article>
      <article class="lazer-roadmap-item reveal"><span class="roadmap-date">03 / WHAT'S NEXT</span><b>03</b><h3>Grow together</h3><p>Community events and new experiences keep the adventure moving.</p><span class="roadmap-state">ALWAYS EVOLVING</span></article>
    </div>`);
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
    home: function () { return hero() + features() + modes() + discord(); },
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
