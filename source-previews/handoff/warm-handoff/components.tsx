'use client';
/* eslint-disable @next/next/no-img-element -- Reuses the approved prototype artwork and agent portraits. */
import { useState } from 'react';
import { Button } from '@picsart/design-system/components/Button';
import { InlineButton } from '@picsart/design-system/components/InlineButton';
import { Select, SelectItem } from '@picsart/design-system/components/Select';
import { IconArrowLeft } from '@picsart/design-system/foundation/icons/IconArrowLeft';
import { IconCross } from '@picsart/design-system/foundation/icons/IconCross';
import { IconTick } from '@picsart/design-system/foundation/icons/IconTick';
import { IconFile } from '@picsart/design-system/foundation/icons/IconFile';
import { IconPlus } from '@picsart/design-system/foundation/icons/IconPlus';
import { IconChevronDown } from '@picsart/design-system/foundation/icons/IconChevronDown';
import { scenarios, type HandoffState, type HandoffMessage, type Scenario } from './model';

export function HandoffControls({ state, reset, failNext }: { state: HandoffState; reset: (mode: Scenario) => void; failNext: (value: boolean) => void }) {
  const [options, setOptions] = useState(false);
  return <div className="hf-preview-bar" aria-label="Handoff prototype controls">
    <div className="hf-preview-label"><span>Handoff exploration</span><small>Simulated conversation · No credits used</small></div>
    <div className="hf-preview-actions">
      <Select dataTestId="handoff-scenario" size="small" value={state.scenario} label="Scenario" onChange={value => reset(value as Scenario)}>
        <SelectItem value="stay">Aura stays · Saga joins</SelectItem><SelectItem value="leave">Aura leaves · Zoe joins</SelectItem>
      </Select>
      <InlineButton dataTestId="replay-handoff" size="small" startIcon={IconArrowLeft} isWithoutBorder isWithoutBackground onClick={() => reset(state.scenario)}>Reset</InlineButton>
      <InlineButton dataTestId="handoff-options" size="small" centerIcon={IconChevronDown} isWithoutBorder isWithoutBackground aria-label="Preview options" aria-expanded={options} onClick={() => setOptions(!options)} />
    </div>
    {options && <div className="hf-preview-options"><label><input type="checkbox" checked={state.errorNext} disabled={state.phase !== 'ready'} onChange={event => failNext(event.currentTarget.checked)}/> Simulate an agent being unavailable</label><p>Reset the scene to try another outcome.</p></div>}
  </div>;
}

const portraits: Record<string, string> = { aura: '/work-previews/handoff/assets/aura.png', saga: '/work-previews/handoff/assets/saga.png', zoe: '/work-previews/handoff/assets/zoe.png' };
export function HandoffStatus({ state, stop, keep }: { state: HandoffState; stop: () => void; keep: () => void }) {
  const scene = scenarios[state.scenario];
  if (!['introducing', 'joining', 'receiving', 'working'].includes(state.phase)) return null;
  const text = state.phase === 'introducing' || state.phase === 'joining' ? `Aura is bringing ${scene.name} into the chat` : state.phase === 'receiving' ? `${scene.name} is reading the shared brief` : `${scene.name} is preparing the first draft`;
  return <div className="hf-progress" role="status"><span className="hf-activity-avatar"><img src={portraits[state.phase === 'introducing' || state.phase === 'joining' ? 'aura' : scene.recipient]} alt="" /></span><span>{text}<i className="hf-dots"><b/><b/><b/></i></span>{state.phase !== 'working' && <InlineButton dataTestId="stop-handoff" size="small" centerIcon={IconCross} isWithoutBorder isWithoutBackground aria-label="Stop handoff" onClick={stop}/>}{state.scenario === 'leave' && !state.keepAura && state.phase !== 'working' && <InlineButton dataTestId="keep-aura" size="small" isWithoutBorder isWithoutBackground onClick={keep}>Keep Aura here</InlineButton>}</div>;
}

export function SharedContext({ message, openFile, retry, canRetry }: { message: HandoffMessage; openFile: () => void; retry: () => void; canRetry: boolean }) {
  const info = message.handoff!;
  if (info.status === 'failed') return canRetry ? <Button dataTestId="retry-handoff" size="small" skin="neutral" variant="outlined" onClick={retry}>Try again</Button> : null;
  const name = info.recipient === 'saga' ? 'Saga' : 'Zoe';
  return <details className="hf-shared-context"><summary><IconTick/><span>Brief, visual & request shared with {name}</span><IconChevronDown/></summary><div className="hf-context-content"><span className="hf-context-label">Campaign brief</span><p>New collection · Summer campaign<br/>Bold, playful, surreal · Vertical for Instagram</p><button className="hf-context-file" onClick={openFile}><img src="/work-previews/handoff/assets/editor-image.png" alt=""/><span><strong>Summer campaign visual.jpg</strong><small>Approved by Alex · Version 2</small></span><IconFile/></button><span className="hf-context-label">Your latest request</span><p>{info.request}</p><small>The conversation, people and files stay in this chat.</small></div></details>;
}

export function HandoffExtras({ message, openFile, onMessage, onDraft }: { message: HandoffMessage; openFile: () => void; onMessage: (text: string) => void; onDraft: (text: string) => void }) {
  const [expanded, setExpanded] = useState(false);
  const [approved, setApproved] = useState(false);
  if (message.preview) return <button className="hf-approved-visual" aria-label="Open approved summer campaign visual" onClick={openFile}><img src="/work-previews/handoff/assets/editor-image.png" alt="Approved campaign visual: a model in a magenta jacket above a city"/><span><strong>Summer campaign visual</strong><small><IconTick/> Approved · v2</small></span></button>;
  if (!message.result) return null;
  const story = message.result === 'story';
  const rows = story ? [
    ['01', 'A different kind of summer', 'Introduce the collection through an unexpected city encounter.', 'Wide city frame · hero look'],
    ['02', 'Make your own rules', 'Follow the character as the everyday world turns playful.', 'Closer crop · bold magenta'],
    ['03', 'Take the city with you', 'Bring the story home with the complete collection reveal.', 'Hero silhouette · campaign title'],
  ] : [
    ['Mon', 'Meet your summer uniform', 'Introduce the collection with the approved hero visual.', '“A different kind of summer. Meet the collection.”'],
    ['Wed', 'A closer look', 'A detail-led post using a crop of the approved creative.', '“Big colour. Small details. Made to stand out.”'],
    ['Fri', 'Make it yours', 'Close the week with the collection and a clear invitation.', '“Your city. Your rules. Explore the summer collection.”'],
  ];
  return <details className="hf-result"><summary><IconFile/><strong>{story ? 'Summer campaign · Episode outline' : 'Instagram · Draft posting plan'}</strong><span>Draft</span><IconChevronDown/></summary><ol>{rows.map(([number, title, detail, note]) => <li key={number}><span className="hf-result-number">{number}</span><div><strong>{title}</strong><p>{detail}</p>{(expanded || story) && <small>{story ? 'Aura’s cover direction: ' : 'Caption: '}{note}</small>}</div></li>)}</ol><div className="hf-result-actions"><Button dataTestId="review-handoff-result" size="small" skin="neutral" variant="outlined" isDisabled={approved} onClick={() => { if (story) { setApproved(true); onMessage('This story direction works. Let’s continue with these three episodes and matching covers.'); } else setExpanded(!expanded); }}>{story ? approved ? 'Direction saved' : 'Keep this direction' : expanded ? 'Hide captions' : 'Review captions'}</Button><InlineButton dataTestId="revise-handoff-result" size="small" isWithoutBorder isWithoutBackground onClick={() => onDraft(story ? '@Saga I’d like to change ' : '@Zoe I’d like to change ')}>Ask for changes</InlineButton></div><p className="hf-result-note">{story ? 'The next step can be discussed with Saga and Aura here.' : 'Nothing has been scheduled or published.'}</p></details>;
}

export function BringAuraBack({ onClick }: { onClick: () => void }) { return <InlineButton dataTestId="bring-aura-back" size="small" startIcon={IconPlus} isWithoutBorder isWithoutBackground onClick={onClick}>Bring Aura back</InlineButton>; }
