import type { AgentDetail } from '@/types/marketplace';

const specialties = [
  { prompt: /\b(reels?|videos?|footage|clips?|edit a video)\b/i, name: 'Reeva', role: /video|reel/i, reason: 'Video creation and editing', question: 'What is the video about, and where will you share it?' },
  { prompt: /\b(decks?|presentations?|slides?|pitch)\b/i, name: 'Maya', role: /presentation|slides/i, reason: 'Presentations and visual storytelling', question: 'What is the topic, and who is the presentation for?' },
  { prompt: /\b(brands?|branding|logos?|wordmarks?|identity|palette)\b/i, name: 'Mira', role: /brand|graphic design/i, reason: 'Brand identity and visual design', question: 'What is your brand called, and what does it do?' },
  { prompt: /\b(films?|scripts?|screenplay|story|stories|series)\b/i, name: 'Saga', role: /screenwriter|showrunner/i, reason: 'Stories, scripts and series', question: 'What is the story about, and what format do you have in mind?' },
  { prompt: /\b(rooms?|interiors?|furniture|staging|bedrooms?)\b/i, name: 'Sage', role: /interior|stager/i, reason: 'Spaces and interior design', question: 'What would you like to change about the space?' },
  { prompt: /\b(social|instagram|posts?|content calendar)\b/i, name: 'Zoe', role: /social/i, reason: 'Social content and publishing', question: 'Who are you trying to reach, and on which channel?' },
  { prompt: /\b(images?|pictures?|illustrations?)\b/i, name: 'Aura', role: /creative/i, reason: 'Image creation and visual direction', question: 'What would you like the image to show, and what style do you have in mind?' },
];

export function matchHomeSpecialist(prompt: string, agents: AgentDetail[]) {
  const specialty = specialties.find(candidate => candidate.prompt.test(prompt));
  const byName = (name: string) => agents.find(agent => agent.agent_name?.toLowerCase() === name.toLowerCase());
  const agent = (specialty && (byName(specialty.name) ?? agents.find(candidate => specialty.role.test(candidate.agent_role || candidate.display_name))))
    ?? byName('Aura') ?? agents.find(candidate => candidate.agent_id === 'aura');
  if (!agent) return null;
  const isSpecific = specialty && (agent.agent_name.toLowerCase() === specialty.name.toLowerCase() || specialty.role.test(agent.agent_role || agent.display_name));
  return {
    agent,
    reason: isSpecific ? specialty.reason : 'Creative direction and finding the next step',
    question: isSpecific ? specialty.question : 'Tell me a little more about what you want to make, and I’ll help shape the next step.',
  };
}
