import { mountCaseBranding } from '../project-branding.js?v=20261207-review2';
import { projects, topics } from '../work-projects.js?v=20261207-personality-final';

mountCaseBranding();

const pathname = location.pathname.replace(/index\.html$/, '');
const project = projects.find(item => item.href === pathname)
  || (/\/work\/agent-(handoff|scheduling)\//.test(pathname) ? projects.find(item => item.id === 'agents') : null);

// Keep every return link pointed at Work; its existing session restoration
// remembers the visitor's mode and scroll position.
for (const link of document.querySelectorAll('.site-header .back,.site-header .back-link,.closing a')) {
  if (new URL(link.href, location.href).pathname.replace(/index\.html$/, '') !== '/work/') continue;
  link.href = '/work/';
  link.replaceChildren();
  const arrow = document.createElement('span');
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = '←';
  link.append(arrow, document.createTextNode(' Back to work'));
}

if (project) {
  const anchor = document.querySelector('.hero .lead, .hero .hero-description')
    || document.querySelector('.hero .eyebrow');
  if (anchor && !document.querySelector('.case-topics')) {
    const tags = document.createElement('nav');
    tags.className = 'case-topics';
    tags.setAttribute('aria-label', 'Project topics');
    for (const id of project.tags) {
      const topic = topics.find(item => item.id === id);
      if (!topic) continue;
      const link = document.createElement('a');
      link.href = '/work/?view=case-studies&topic=' + encodeURIComponent(id);
      link.textContent = topic.label;
      tags.append(link);
    }
    anchor.after(tags);
  }

  const connections = {
    agents: ['marketing', 'From a creative conversation to an advertising campaign.'],
    marketing: ['activation', 'Another first experience, shaped around the person’s intent.'],
    voice: ['agents', 'See how the conversation continues across specialists.'],
    activation: ['albums', 'From a first creation to making something together.'],
    carbon: ['agents', 'More decisions about AI, responsibility and human control.'],
    albums: ['activation', 'A different approach to helping people take the first step.'],
  };
  const [nextId, reason] = connections[project.id] || [];
  const next = projects.find(item => item.id === nextId);
  const main = document.querySelector('main');
  if (next && main && !document.querySelector('.case-next')) {
    const section = document.createElement('section');
    section.className = 'case-next wrap';
    section.setAttribute('aria-labelledby', 'case-next-title');
    const label = document.createElement('p');
    label.className = 'case-next-label';
    label.textContent = 'A connected project';
    const link = document.createElement('a');
    link.className = 'case-next-link';
    link.href = next.href;
    const image = document.createElement('img');
    image.src = next.poster || '/assets/covers/case-' + next.id + '.jpg';
    image.alt = '';
    image.loading = 'lazy';
    image.width = 1160;
    image.height = 800;
    const copy = document.createElement('div');
    copy.className = 'case-next-copy';
    const client = document.createElement('span');
    client.className = 'case-next-client';
    client.textContent = next.client;
    const title = document.createElement('h2');
    title.id = 'case-next-title';
    title.textContent = next.title;
    const text = document.createElement('p');
    text.textContent = reason;
    const arrow = document.createElement('span');
    arrow.className = 'case-next-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    copy.append(client, title, text, arrow);
    link.append(image, copy);
    section.append(label, link);
    main.append(section);
  }
}
