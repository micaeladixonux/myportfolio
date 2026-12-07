export type Scenario = 'reel' | 'stay' | 'leave';
export type Phase = 'ready' | 'introducing' | 'joining' | 'receiving' | 'working' | 'complete' | 'stopped' | 'failed';
export type HandoffMessage = {
  id: number; role: 'user' | 'agent' | 'human' | 'system'; text: string;
  agentId?: string; authorName?: string; authorInitials?: string;
  handoff?: { recipient: string; request: string; status: 'shared' | 'failed' };
  preview?: boolean; result?: 'story' | 'schedule'; departed?: boolean;
};
export const scenarios = {
  reel: { recipient: 'reel-maker', name: 'Reeva', role: 'Video creation and editing', prompt: 'Turn this approved campaign visual into a 15-second Instagram reel, with motion and music.', reason: 'Reeva is the right fit for this reel. She specialises in video creation and editing, so she can build the motion, pacing and sound around our approved visual. I’ll hand over the brief and visual so you won’t need to repeat anything.', acknowledgement: 'I’ve got the brief and approved visual. I’ll keep the magenta palette and surreal feel, and start with a six-shot storyboard for your 15-second reel. You can review the direction before I make the video.' },
  stay: { recipient: 'saga', name: 'Saga', role: 'Storyteller', prompt: 'Turn this direction into a three-part mini series, and make matching covers for each episode.', reason: 'Saga can shape the story and episodes. I’ll bring her into this chat and stay to work on the covers.', acknowledgement: 'Thanks, Aura. I have the approved visual, the summer campaign brief and your notes. I’ll shape the three episodes; Aura can carry the same look into the covers.' },
  leave: { recipient: 'zoe', name: 'Zoe', role: 'Social Media Manager', prompt: 'The creative is approved. Please plan next week’s Instagram posts and captions. I don’t need any more design changes.', reason: 'Zoe can take care of the captions and posting plan. I’ll bring her in and pass over the approved creative. Once she has it, I’ll step out—my design work is finished.', acknowledgement: 'Thanks, Aura. I have the approved creative and campaign brief, including the audience, tone and Instagram format. I’ll prepare the captions and posting plan here for your review.' },
} as const;
export type HandoffState = { scenario: Scenario; phase: Phase; keepAura: boolean; run: number; request: string; errorNext: boolean; resumePhase?: Phase };
export function initialHandoff(scenario: Scenario = 'stay', run = 0): HandoffState {
  return { scenario, phase: 'ready', keepAura: scenario === 'stay', run, request: '', errorNext: false };
}
export type HandoffAction = { type: 'reset'; scenario: Scenario } | { type: 'start'; request: string } | { type: 'advance'; run: number } | { type: 'stop' } | { type: 'retry' } | { type: 'keep' } | { type: 'fail-next'; value: boolean };
export function handoffReducer(state: HandoffState, action: HandoffAction): HandoffState {
  switch (action.type) {
    case 'reset': return initialHandoff(action.scenario, state.run + 1);
    case 'start': return state.phase === 'ready' && action.request.trim() ? { ...state, phase: 'introducing', request: action.request.trim(), run: state.run + 1 } : state;
    case 'advance': {
      if (action.run !== state.run) return state;
      const next: Partial<Record<Phase, Phase>> = { introducing: 'joining', joining: state.errorNext ? 'failed' : 'receiving', receiving: 'working', working: 'complete' };
      return next[state.phase] ? { ...state, phase: next[state.phase]! } : state;
    }
    case 'stop': return isRunning(state.phase) ? { ...state, phase: 'stopped', resumePhase: state.phase, run: state.run + 1 } : state;
    case 'retry': return state.phase === 'failed' || state.phase === 'stopped' ? { ...state, phase: state.phase === 'stopped' ? state.resumePhase ?? 'joining' : 'joining', resumePhase: undefined, errorNext: false, run: state.run + 1 } : state;
    case 'keep': return { ...state, keepAura: true };
    case 'fail-next': return state.phase === 'ready' ? { ...state, errorNext: action.value } : state;
  }
}
export function isRunning(phase: Phase) { return ['introducing', 'joining', 'receiving', 'working'].includes(phase); }
export function initialMessages(): HandoffMessage[] {
  return [
    { id: 1, role: 'user', text: 'Let’s make a summer campaign for our new collection. Bold, playful and a little surreal. Keep it vertical for Instagram.' },
    { id: 2, role: 'agent', agentId: 'aura', text: 'Here’s the visual direction we landed on. The colours, styling and vertical format are ready to carry into the next piece.', preview: true },
    { id: 3, role: 'human', authorName: 'Alex Morgan', authorInitials: 'AM', text: 'Love this direction. The visual is approved—let’s keep this look for the rest of the campaign.' },
  ];
}
