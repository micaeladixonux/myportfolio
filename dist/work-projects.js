export const topics = [
  { id: 'activation', label: 'Activation' },
  { id: 'engagement', label: 'Engagement' },
  { id: 'agentic-experiences', label: 'Agentic Experiences' },
  { id: 'conversational-ux', label: 'Conversational UX' },
  { id: 'collaboration', label: 'Collaboration' },
  { id: 'complex-workflows', label: 'Complex Workflows' },
];

export const projects = [
  {
    id: 'agents', poster: '/assets/covers/case-agents.jpg?v=20261207-camera-trailer', title: 'AI Agents', client: 'Picsart',
    summary: 'Creative agents that keep the person in control, from the first brief to the next scheduled task.',
    href: '/work/ai-agents/', previewId: 'handoff',
    tags: ['agentic-experiences', 'conversational-ux', 'complex-workflows'],
    interactionIds: ['handoff', 'schedule', 'reactions', 'sage', 'matching', 'queue', 'canvas'],
  },
  {
    id: 'carbon', poster: '/assets/covers/case-carbon.jpg', title: 'Carbon Instincts', client: 'Carbon Instincts',
    summary: 'Making carbon data and AI recommendations understandable, traceable and open to correction.',
    href: '/work/carbon-instincts/', previewId: 'carbon-search',
    tags: ['conversational-ux', 'complex-workflows'],
    interactionIds: ['carbon-search', 'carbon-feedback', 'carbon-rules', 'carbon-material', 'carbon-method'],
  },
  {
    id: 'voice', poster: '/assets/covers/case-voice.jpg?v=20261207-camera-trailer', title: 'Voice Mode', client: 'Picsart × OpenAI',
    summary: 'A spoken creative conversation, with visible states and a continuous path back to typing.',
    href: '/work/agent-voice/', previewId: 'voice',
    tags: ['conversational-ux', 'agentic-experiences'], interactionIds: ['voice'],
  },
  {
    id: 'activation', poster: '/assets/covers/case-activation.jpg?v=20261207-camera-trailer', title: 'Picsart Activation', client: 'Picsart',
    summary: 'Connecting what someone wants to create with the tools, guidance and first experience that fit.',
    href: '/work/ai-onboarding/', previewId: 'onboarding', previewSrc: '/work/ai-onboarding/gallery.html',
    tags: ['activation', 'engagement'], interactionIds: ['onboarding'],
  },
  {
    id: 'marketing', poster: '/assets/covers/case-marketing.jpg?v=20261207-camera-trailer', title: 'AI Marketing Studio', client: 'Picsart × Google Ads',
    summary: 'Turning campaign setup into clear, editable decisions about creative, audience and budget.',
    href: '/work/marketing-campaign/', previewId: 'campaign',
    tags: ['activation', 'complex-workflows'], interactionIds: ['campaign'],
  },
  {
    id: 'albums', poster: '/assets/covers/case-albums.jpg?v=20261207-camera-trailer', title: 'Shared Albums', client: 'Picsart',
    summary: 'A shared creative experience built around an invitation, personal memories and making things together.',
    href: '/work/shared-albums/', previewId: 'albums',
    tags: ['engagement', 'collaboration'], interactionIds: ['albums'],
  },
];

export const interactionTags = {
  handoff: ['agentic-experiences', 'conversational-ux'],
  voice: ['conversational-ux', 'agentic-experiences'],
  schedule: ['agentic-experiences', 'conversational-ux', 'complex-workflows'],
  reactions: ['engagement', 'conversational-ux'],
  sage: ['agentic-experiences'],
  campaign: ['activation', 'complex-workflows'],
  matching: ['activation', 'agentic-experiences', 'conversational-ux'],
  queue: ['agentic-experiences', 'conversational-ux'],
  albums: ['engagement', 'collaboration'],
  canvas: ['agentic-experiences', 'collaboration'],
  onboarding: ['activation', 'engagement'],
  'carbon-search': ['conversational-ux', 'complex-workflows'],
  'carbon-feedback': ['conversational-ux', 'complex-workflows'],
  'carbon-rules': ['complex-workflows'],
  'carbon-material': ['complex-workflows'],
  'carbon-method': ['complex-workflows'],
};

export const interactionAnchors = {
  handoff: 'handoff', schedule: 'scheduling', reactions: 'reactions',
  sage: 'spatial', matching: 'matching', queue: 'queue', canvas: 'canvas',
  voice: 'decisions', campaign: 'prototype', albums: 'prototype',
  onboarding: 'journey', 'carbon-search': 'search', 'carbon-feedback': 'correction',
  'carbon-rules': 'allocation', 'carbon-material': 'connections', 'carbon-method': 'allocation',
};

export function projectForInteraction(id) {
  return projects.find(project => project.interactionIds.includes(id));
}

export function caseHrefForInteraction(id) {
  const project = projectForInteraction(id);
  return project ? project.href + (interactionAnchors[id] ? '#' + interactionAnchors[id] : '') : '';
}
