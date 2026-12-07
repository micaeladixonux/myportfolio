import { projects, topics } from '../work-projects.js?v=20261207-r15';

const pathname = location.pathname.replace(/index\.html$/, '');
const project = projects.find(item => item.href === pathname)
  || (/\/work\/agent-(handoff|scheduling)\//.test(pathname) ? projects.find(item => item.id === 'agents') : null);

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
}
