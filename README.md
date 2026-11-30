# Micaela Dixon — The human side of AI

Production portfolio for https://micaeladixon.com, hosted on Cloudflare Pages (`portfolio-2026`).

## Run locally

Run `npm run dev` and open http://127.0.0.1:4173. This is a buildless static website: all production source and assets are in `dist/`. No API keys, server, database or build step are required.

## Deploy

Authenticate the Cloudflare CLI to the account that owns the domain, then use `npm run deploy:preview` to deploy to the `portfolio-refresh` preview branch. Check the printed preview URL before using `npm run deploy` for production. This existing Pages project uses Direct Upload; GitHub pushes alone do not deploy it.

## What is included

The glass printer home, printable section cards, responsive bottom navigation, pointer texture, interactive dithered portrait, thoughts, speaking photography and recording links, and 17 work cards with original UI motion, tap-to-flip details, shared pause/resume and reduced-motion handling.

The main website uses native HTML/CSS/JavaScript. The four embedded motion players are prebuilt, self-contained presentations in `dist/work-previews/`; they require no microphone, camera, login, or production service. Keep the complete `dist/` folder together when deploying.

## Source and rollback

Original motion-player source is retained in `source-previews/`. Its optional rebuild uses the original local prototype dependencies described in that directory; those dependencies are not needed to serve or deploy the site. A launch check fixed the voice waveform when a card temporarily has zero width.

Imported from the approved portfolio release `95019c5034016b8fa41d6e9c213610d7d1afc9a4` on 30 November 2026. The previous Next.js portfolio remains in this repository history at `df66d27e472c3e9fcc71e2ffa1ee87466885c379`. Cloudflare's previous production deployment is `cbce5db0-72a1-471a-9d1a-202074236ae2` and can be restored through Deployments if needed.
