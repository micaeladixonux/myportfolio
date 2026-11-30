'use client';
import { useCallback, useEffect, useReducer, useRef, type Dispatch, type SetStateAction } from 'react';
import { handoffReducer, initialHandoff, initialMessages, isRunning, scenarios, type HandoffMessage, type Scenario } from './model';
type Props = {
  enabled: boolean;
  setMessages: Dispatch<SetStateAction<HandoffMessage[]>>;
  setParticipants: Dispatch<SetStateAction<string[]>>;
  setAgentId: Dispatch<SetStateAction<string>>;
  setPausedParticipants: Dispatch<SetStateAction<string[]>>;
  setDraft: Dispatch<SetStateAction<string>>;
  record: (actor: string, text: string) => void;
};
export function useHandoff(props: Props) {
  const [state, dispatch] = useReducer(handoffReducer, undefined, () => initialHandoff());
  const handlers = useRef(props);
  useEffect(() => { handlers.current = props; });
  const nextId = useRef(1000);
  const delivered = useRef('');
  const scenario = scenarios[state.scenario];
  const append = useCallback((messages: Omit<HandoffMessage, 'id'>[]) => {
    const added = messages.map(message => ({ ...message, id: nextId.current++ }));
    handlers.current.setMessages(items => [...items, ...added]);
  }, []);
  const reset = (mode: Scenario) => {
    dispatch({ type: 'reset', scenario: mode });
    handlers.current.setMessages(initialMessages());
    handlers.current.setParticipants(['aura']);
    handlers.current.setPausedParticipants([]);
    handlers.current.setAgentId('aura');
    handlers.current.setDraft(scenarios[mode].prompt);
  };
  useEffect(() => {
    if (!props.enabled) return;
    const key = `${state.run}:${state.phase}`;
    if (delivered.current === key) return;
    delivered.current = key;
    const p = handlers.current;
    if (state.phase === 'introducing') {
      append([{ role: 'user', text: state.request }, { role: 'agent', agentId: 'aura', text: scenario.reason }]);
    } else if (state.phase === 'receiving') {
      p.setParticipants(items => [...new Set([...items, scenario.recipient])]);
      p.setPausedParticipants(items => items.filter(id => id !== scenario.recipient));
      append([{ role: 'system', agentId: scenario.recipient, text: `Aura added ${scenario.name} to this chat`, handoff: { recipient: scenario.recipient, request: state.request, status: 'shared' } }]);
      p.record('Aura', `Added ${scenario.name} and shared the campaign brief, approved visual and latest request.`);
    } else if (state.phase === 'working') {
      p.setAgentId(scenario.recipient);
      append([{ role: 'agent', agentId: scenario.recipient, text: scenario.acknowledgement }]);
      if (state.scenario === 'stay' || state.keepAura) {
        append([{ role: 'agent', agentId: 'aura', text: state.scenario === 'stay' ? 'I’m staying here for the covers. Saga, send me the episode beats when they’re ready and I’ll build from our approved visual.' : 'I’ll stay in the chat in case you need any visual changes. Zoe is taking the lead on the posting plan.' }]);
      } else {
        append([{ role: 'agent', agentId: 'aura', text: 'You’re in good hands with Zoe. I’m stepping out now; my visuals and our conversation will stay right here.' }, { role: 'system', agentId: 'aura', text: 'Aura left the chat', departed: true }]);
        p.setParticipants(items => items.filter(id => id !== 'aura'));
        p.record('Aura', 'Left after Zoe received the work. All messages and files remain in the chat.');
      }
    } else if (state.phase === 'complete') {
      append([{ role: 'agent', agentId: scenario.recipient, text: state.scenario === 'stay' ? 'Here’s a first story arc for the series. Each episode builds on the same visual world; Aura has a clear cover direction for each one.' : 'Here’s the first posting plan using the approved creative. Review the captions and timing here before anything is scheduled.', result: state.scenario === 'stay' ? 'story' : 'schedule' }]);
      p.record(scenario.name, state.scenario === 'stay' ? 'Shared a draft episode outline for review.' : 'Shared a draft posting plan for review. Nothing is scheduled.');
    } else if (state.phase === 'failed') {
      append([{ role: 'agent', agentId: 'aura', text: `I couldn’t bring ${scenario.name} in just now. I’m still here, and your work is safe in this chat.`, handoff: { recipient: scenario.recipient, request: state.request, status: 'failed' } }]);
    } else if (state.phase === 'stopped') {
      append([{ role: 'system', agentId: 'aura', text: 'You stopped the handoff. The conversation and shared files are unchanged.' }]);
    }
  }, [props.enabled, state.phase, state.run, state.request, state.scenario, state.keepAura, scenario, append]);
  useEffect(() => {
    if (!props.enabled || !isRunning(state.phase)) return;
    const delay = state.phase === 'introducing' ? 1600 : state.phase === 'joining' ? 1600 : state.phase === 'receiving' ? 1900 : 2400;
    const timer = window.setTimeout(() => dispatch({ type: 'advance', run: state.run }), delay);
    return () => window.clearTimeout(timer);
  }, [props.enabled, state.phase, state.run]);
  return { state, scenario, reset, running: isRunning(state.phase), start: (request: string) => dispatch({ type: 'start', request }), stop: () => dispatch({ type: 'stop' }), retry: () => dispatch({ type: 'retry' }), keep: () => dispatch({ type: 'keep' }), failNext: (value: boolean) => dispatch({ type: 'fail-next', value }) };
}
