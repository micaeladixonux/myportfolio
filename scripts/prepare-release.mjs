import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { projects } from '../dist/work-projects.js';

// Preparation only. This script never contacts Cloudflare or publishes a site.
const mode = process.argv[2] || 'preview';
if (!['preview', 'production'].includes(mode)) throw new Error('Use preview or production.');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, '.release', mode);
const origin = 'https://micaeladixon.com';
const assetOrigin = mode === 'preview' ? 'https://portfolio-refresh.portfolio-2026-62m.pages.dev' : origin;
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const mainPages = new Map([
  ['index.html', { url: '/', title: 'Micaela Dixon — The human side of AI', description: 'Staff Product Designer, Agentic Experiences at Picsart. I design, build and ship in code, with AI expertise and a PM mindset.', image: '/assets/covers/case-agents.jpg' }],
  ['work/index.html', { url: '/work/', title: 'Selected work — Micaela Dixon', description: 'Explore six product design case studies and the interaction details behind them: AI agents, marketing, voice, activation, carbon data and shared creativity.', image: '/assets/covers/case-agents.jpg' }],
  ...projects.map(project => [project.href.slice(1) + 'index.html', {url:project.href, title:project.client === project.title ? project.title + ' — Micaela Dixon' : project.title + ' · ' + project.client + ' — Micaela Dixon', description:project.summary, image:project.poster || '/assets/covers/case-' + project.id + '.jpg'}]),
]);
await mkdir(path.dirname(output), { recursive:true });
await rm(output, { recursive:true, force:true });
await cp(path.join(root, 'dist'), output, { recursive:true });
let pages = 0;
async function prepare(folder) {
  for (const entry of await readdir(folder, { withFileTypes:true })) {
    const file = path.join(folder, entry.name);
    if (entry.isDirectory()) { await prepare(file); continue; }
    if (!entry.name.endsWith('.html')) continue;
    let html = await readFile(file, 'utf8');
    if (!/<head\b/i.test(html)) continue;
    const relative = path.relative(output, file).split(path.sep).join('/');
    const page = mainPages.get(relative);
    const index = mode === 'production' && page;
    html = html.replace(/<meta\s+[^>]*name=["']robots["'][^>]*>/gi, '');
    html = html.replace('</head>', `<meta name="robots" content="${index ? 'index,follow,max-image-preview:large' : 'noindex,nofollow'}">\n</head>`);
    if (page) {
      const url = origin + page.url, image = assetOrigin + page.image;
      html = html.replace(/<link\s+[^>]*rel=["']canonical["'][^>]*>/gi, '')
        .replace(/<meta\s+[^>]*(?:property=["']og:|name=["']twitter:)[^>]*>/gi, '');
      html = html.replace('</head>', `<link rel="canonical" href="${escape(url)}">\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="Micaela Dixon">\n<meta property="og:title" content="${escape(page.title)}">\n<meta property="og:description" content="${escape(page.description)}">\n<meta property="og:url" content="${escape(url)}">\n<meta property="og:image" content="${escape(image)}">\n<meta property="og:image:alt" content="${escape(page.title)} — product UI preview">\n<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:title" content="${escape(page.title)}">\n<meta name="twitter:description" content="${escape(page.description)}">\n<meta name="twitter:image" content="${escape(image)}">\n</head>`);
    }
    await writeFile(file, html); pages++;
  }
}
await prepare(output);
const existingHeaders = await readFile(path.join(output, '_headers'), 'utf8').catch(() => '');
if (mode === 'preview') {
  await writeFile(path.join(output, '_headers'), existingHeaders + '\n/*\n  X-Robots-Tag: noindex, nofollow\n');
  await writeFile(path.join(output, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
  await rm(path.join(output, 'sitemap.xml'), { force:true });
} else {
  const embedded = ['/work-previews/', '/work/ai-agents/detail.html', '/work/ai-onboarding/gallery.html', '/work/shared-albums/prototype/', '/work/shared-albums/gallery.html', '/work/marketing-campaign/prototype/', '/work/marketing-campaign/gallery.html', '/work/agent-handoff/prototype/', '/work/agent-scheduling/prototype/'];
  await writeFile(path.join(output, 'robots.txt'), 'User-agent: *\nAllow: /\n' + embedded.map(route => 'Disallow: ' + route).join('\n') + '\n\nSitemap: ' + origin + '/sitemap.xml\n');
  await writeFile(path.join(output, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + [...mainPages.values()].map(page => `  <url><loc>${escape(origin + page.url)}</loc></url>`).join('\n') + '\n</urlset>\n');
}
console.log(`Prepared ${mode}: ${output} (${pages} HTML files). Nothing published.`);
