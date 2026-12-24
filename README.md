# Webtemp — Minecraft Server Website Template

A dark, glowy Minecraft server website (red/blue accents, Cinzel + Inter), built as a reusable, config-driven template.
Pure HTML/CSS/JS — no build step, no dependencies. Works on **GitHub Pages** and **Cloudflare Pages** (static HTML/CSS/JS, no build step).

**Live demo:** https://buildwithbanerjee.github.io/Webtemp/

## Pages
`/` home · `/about` · `/lore` · `/rules` · `/how-to-join` · `/gallery` · `/staff` · `/hiring` · `/contact` · custom `404.html`

Home sections: hero + live server card, Game Modes, Premium Ranks, Quick Rules, Why Play Here, How to Join, Discord CTA, footer.

## Set up for a client
1. Edit **`assets/js/config.js`** — server name, IP/port, version, ranks & prices, rules, lore, staff, hiring, Discord link. All text lives there.
2. Swap **`assets/img/logo.svg`** (navbar, footer, favicon) and **`assets/img/hero.svg`** (hero art) for the client's assets, or point `logo` / `heroImage` in the config to PNGs.
3. Colours & fonts: CSS variables at the top of **`assets/css/style.css`** (`--red`, `--blue`, `--cyan`, `--pink`, `--font-display`, …).
4. Gallery: drop images in `assets/img/gallery/` and set each item's `src`.
5. Staff avatars come from each member's Minecraft username (`ign`) via mc-heads.net.

## Features
- Live server status & player count via the free [mcsrvstat.us](https://api.mcsrvstat.us) API (refreshes every 60s)
- 24h player activity sparkline (peak / avg), stored in the visitor's browser
- One-click **Copy IP** with toast
- Scroll-reveal animations, hover glows, sticky blurred navbar, mobile menu
- Fully responsive, respects `prefers-reduced-motion`

## Deploy on GitHub Pages
GitHub Actions deploys the static site automatically whenever `main` is updated. In **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions** once. The workflow is `.github/workflows/deploy.yml`.
The site is published at `https://buildwithbanerjee.github.io/Webtemp/`. `.nojekyll` makes Pages serve files as-is.

## Deploy on Cloudflare Pages
1. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git** → pick this repo.
2. Framework preset: **None**. Build command: *(leave empty)*. Build output directory: **`/`**.
3. Deploy. Pages serves `about.html` at `/about` automatically and uses `404.html` for unknown routes. `_headers` adds security headers and long-term caching for `/assets/*`.

Or with Wrangler: `npx wrangler pages deploy . --project-name <name>`

## Run locally
```bash
npx wrangler pages dev .
# or
npx serve .
```
