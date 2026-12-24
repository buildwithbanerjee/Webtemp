# Webtemp — Minecraft Server Website Template

A recreation of the **Drakomine** site (dark theme, red/blue glow, Cinzel + Inter) rebuilt as a reusable, config-driven template.
Pure HTML/CSS/JS — no build step, no dependencies. Deploy to Vercel, Netlify, Cloudflare Pages or GitHub Pages as-is.

## Pages
`/` home · `/about` · `/lore` · `/rules` · `/how-to-join` · `/gallery` · `/staff` · `/hiring` · `/contact`

Home sections: hero + live server card, Game Modes, Premium Ranks, Quick Rules, Why <Server>, How to Join, Discord CTA, footer.

## Re-skin for a new client
1. Edit **`assets/js/config.js`** — server name, IP/port, version, ranks & prices, rules, staff, hiring, Discord link, etc. Every bit of text lives there.
2. Replace **`assets/img/logo.svg`** and **`assets/img/dragon.svg`** with the client's logo/hero art (or point `logo` / `heroImage` in the config to PNGs).
3. Colours & fonts: change the CSS variables at the top of **`assets/css/style.css`** (`--red`, `--blue`, `--cyan`, `--pink`, `--font-display`, …).
4. Gallery: drop images in `assets/img/gallery/` and set each item's `src`.
5. Staff avatars use each member's Minecraft username (`ign`) via mc-heads.net.

## Features
- Live server status & player count from the free [mcsrvstat.us](https://api.mcsrvstat.us) API (refreshes every 60s)
- 24h player activity sparkline (peak / avg) — stored in the visitor's browser (localStorage)
- One-click **Copy IP** with toast
- Scroll-reveal animations, hover glows, sticky blurred navbar, mobile menu
- Fully responsive, respects `prefers-reduced-motion`

## Run locally
Pages use clean URLs (`/about` → `about.html`), so use a local server instead of double-clicking files:
```bash
npx serve .
# or
python -m http.server 8000
```
(With `python -m http.server`, open `/about.html` etc. directly.)

## Deploy
- **Vercel:** import the repo, framework preset "Other", no build command. `vercel.json` enables clean URLs.
- **Netlify / Cloudflare Pages / GitHub Pages:** publish the repo root; pretty URLs work out of the box.
