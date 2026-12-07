const states={
 matching:[
  {time:1,title:'Make the first choice about the work.',body:'A task-based starter gives a person somewhere concrete to begin. “Design a brand” describes an intention before asking them to understand the agent roster.',tradeoff:'The shortcut narrows the starting point. The brief and the specialist’s next question make room for the person’s direction.'},
  {time:4,title:'Explain what the system is doing.',body:'Finding a specialist is a visible transition. The badge separates the search from the match, so a person can follow how the request is being routed.',tradeoff:'A match should be understandable before the conversation moves forward. Naming the specialist and their role gives that transition a reason.'},
  {time:8,title:'Begin with a relevant question.',body:'The matched specialist asks a question grounded in the task. The request moves into a conversation without making the person repeat the starting brief.',tradeoff:'Routing is useful only if the next step is useful. The first question should develop the intention, rather than restart discovery.'}
 ],
 handoff:[
  {scenario:'reason',title:'Make the reason arrive first.',body:'Aura introduces Reeva’s video specialism in the existing conversation. The handoff follows the work, with the approved visual and the request already attached.',tradeoff:'An introduction takes a moment. It makes the change of responsibility understandable before it happens.'},
  {scenario:'progress',title:'Separate joining from receiving.',body:'The transfer moves through joining, receiving context and working. The badge makes those stages visible while the conversation stays in place.',tradeoff:'One spinner would be simpler. Distinct stages explain what has happened and what the person is still waiting for.'},
  {scenario:'context',title:'Replace reassurance with a receipt.',body:'Shared context exposes the brief, the approved visual and the original request. “The agent has the context” becomes something a person can check.',tradeoff:'The conversation stays compact by default. Specific detail remains close enough to inspect when the person needs confidence.'},
  {scenario:'control',title:'A pause should preserve the work.',body:'Stopping a handoff keeps its stage and request. Continuing resumes that transfer; Aura can return when the visual direction needs another pass.',tradeoff:'Recovery adds states. Preserving context makes those states useful instead of creating another reason to start again.'}
 ],
 scheduling:[
  {scenario:'chat',title:'Make the offer follow the conversation.',body:'A contextual suggestion names the useful outcome and its cadence. Reviewing the schedule opens an editable form; it does not silently create the task.',tradeoff:'A relevant offer can reduce setup. Dismissing it must leave the current work intact.'},
  {scenario:'review',title:'Put the commitment in one review.',body:'Instructions, recurrence, local time, time zone and a credit cap sit together. The next-run preview turns “every week” into a concrete date before confirmation.',tradeoff:'A credit estimate is different from a limit. The per-run cap controls agent work; it does not promise to cap advertising spend.'},
  {scenario:'manage',title:'Confirmation is not the end of control.',body:'The management view keeps the next run, instructions and limit accessible. A person can edit, pause or delete a task; editing a paused task keeps it paused.',tradeoff:'Schedule status and run status mean different things. A completed run should not make a recurring schedule look finished.'},
  {scenario:'receipt',title:'Connect the result to its cost.',body:'A run keeps its result and credit receipt together. The receipt preserves the limit used for that run, even when the person later changes the schedule.',tradeoff:'A partial run needs an honest explanation. It should not look like a completed result, or replace the answer with operational narration.'}
 ],
 reactions:[
  {time:1.9,title:'A small action beside the answer.',body:'The reaction bar opens close to the response. It creates a lightweight feedback path without asking the person to write another message.',tradeoff:'A reaction is quick, but limited. It complements a written correction rather than pretending to explain one.'},
  {time:4.5,title:'Leave the feedback where it belongs.',body:'The selected reaction stays attached to the message. The response and the person’s feedback remain connected as the conversation continues.',tradeoff:'Persistent feedback adds a small visual mark. Keeping it local avoids turning the whole conversation into a feedback interface.'}
 ],
 queue:[
  {time:3,title:'Make pending input visible.',body:'The composer remains useful while a response is underway. A queued message has a visible place, separate from the work already in progress.',tradeoff:'Keeping input available adds state. A clear pending count makes that state understandable.'},
  {time:7.5,title:'Let the person inspect what is next.',body:'Expanding the queue reveals the pending messages. A compact count becomes a specific sequence that the person can check.',tradeoff:'The collapsed queue protects room for the conversation. Expansion gives that space back when the order of work matters.'},
  {time:9,title:'Let intention change before execution.',body:'Editing a pending message brings its text back into the composer. The person can refine the request while it is still waiting, then return it to the queue.',tradeoff:'Pending work is not yet a commitment. Making that distinction visible avoids treating a queued thought as something already sent.'}
 ],
 canvas:[
  {time:.6,title:'Connect activity to the thing changing.',body:'The selected object and agent label stay together. A person can locate the work in the canvas instead of interpreting a disconnected status elsewhere.',tradeoff:'Presence adds visual information. Keeping it beside the active object limits how much of the canvas it competes with.'},
  {time:5.8,title:'Let the action carry its context.',body:'As an object moves, the selection and presence stay with it. The person can follow which item is being changed without rebuilding that connection themselves.',tradeoff:'Motion can clarify an action or become a distraction. The label follows the object, so the movement has an understandable subject.'}
 ]
};
const reduced=matchMedia('(prefers-reduced-motion:reduce)'),clocks=new Map();
for(const surface of document.querySelectorAll('[data-clock]')){
 const name=surface.dataset.clock,button=surface.querySelector('[data-play]')||document.querySelector(`[data-play-target="${name}"]`);
 const clock={name,surface,frame:surface.querySelector('iframe'),button,time:{hero:10,matching:1,reactions:4.5,queue:7.5,canvas:5.8}[name],paused:reduced.matches,visible:false};clocks.set(name,clock);
 const label=()=>{button.setAttribute('aria-pressed',String(clock.paused));if(name==='hero'){button.textContent=clock.paused?'▶':'Ⅱ';button.setAttribute('aria-label',clock.paused?'Play hero motion':'Pause hero motion')}else button.textContent=clock.paused?'Play motion':'Pause motion'};clock.label=label;label();
 button.addEventListener('click',()=>{clock.paused=!clock.paused;label();sendClock(clock)});clock.frame.addEventListener('load',()=>sendClock(clock));
}
function sendClock(clock){clock.frame.contentWindow?.postMessage({type:'portfolio-motion',time:clock.time,playing:clock.visible&&!clock.paused&&!document.hidden&&!reduced.matches},location.origin)}
new IntersectionObserver(entries=>{for(const entry of entries){const clock=clocks.get(entry.target.dataset.clock);clock.visible=entry.isIntersecting;sendClock(clock)}},{threshold:.1}).observe(document.querySelector('[data-clock="hero"]'));
const motionObserver=new IntersectionObserver(entries=>{for(const entry of entries){const clock=clocks.get(entry.target.dataset.clock);clock.visible=entry.isIntersecting;sendClock(clock)}},{threshold:.12});for(const clock of clocks.values())if(clock.name!=='hero')motionObserver.observe(clock.surface);
let last=performance.now();const interval=setInterval(()=>{const now=performance.now(),dt=Math.min((now-last)/1000,.25);last=now;for(const clock of clocks.values())if(clock.visible&&!clock.paused&&!document.hidden&&!reduced.matches){clock.time+=dt;sendClock(clock)}},80);
const handoff=document.querySelector('#handoff-player'),schedule=document.querySelector('#schedule-player');let handoffReady=false,scheduleReady=false,handoffVisible=false,handoffPlaying=!reduced.matches,handoffChosen=false;const selected={handoff:0,scheduling:0};
const phone=matchMedia('(max-width:700px)');
// Use the original drawer control to make the conversation the first mobile view.
// This only runs at initialization or when entering the narrow breakpoint, so a
// person can still open the source app's navigation and keep it open themselves.
function frameForPhone(frame){
 if(!phone.matches)return;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  const button=frame.contentDocument?.querySelector('[data-testid="sidebar-close-button"]');
  if(!button)return;const rect=button.getBoundingClientRect();
  if(rect.width&&rect.left>=0&&rect.right<=frame.clientWidth)button.click();
 }));
}
phone.addEventListener('change',()=>{if(phone.matches){frameForPhone(handoff);frameForPhone(schedule)}});
function syncHandoff(){if(!handoffReady)return;handoff.contentWindow.postMessage({type:'handoff-visibility',visible:handoffVisible&&!document.hidden},location.origin);if(handoffChosen)handoff.contentWindow.postMessage({type:'handoff-decision',decision:states.handoff[selected.handoff].scenario},location.origin);else handoff.contentWindow.postMessage({type:'handoff-playback',playing:handoffPlaying},location.origin)}
function syncSchedule(){if(scheduleReady)schedule.contentWindow.postMessage({type:'schedule-scenario',name:states.scheduling[selected.scheduling].scenario},location.origin)}
function handoffControl(){const b=document.querySelector('[data-handoff-play]');b.textContent=handoffPlaying?'Pause':'Play';b.setAttribute('aria-pressed',String(!handoffPlaying))}
new IntersectionObserver(entries=>{handoffVisible=entries[0].isIntersecting;if(handoffReady)handoff.contentWindow.postMessage({type:'handoff-visibility',visible:handoffVisible&&!document.hidden},location.origin)},{threshold:.1}).observe(handoff);
addEventListener('message',event=>{
 if(event.origin!==location.origin)return;
 for(const clock of clocks.values())if(event.source===clock.frame.contentWindow&&['portfolio-demo-ready','agents-detail-ready'].includes(event.data?.type))sendClock(clock);
 if(event.source===handoff.contentWindow){if(event.data?.type==='handoff-ready'){const first=!handoffReady;handoffReady=true;syncHandoff();if(first)frameForPhone(handoff)}if(event.data?.type==='handoff-interacted'){handoffPlaying=false;handoffControl()}}
 if(event.source===schedule.contentWindow&&event.data?.type==='schedule-ready'){const first=!scheduleReady;scheduleReady=true;syncSchedule();if(first)frameForPhone(schedule)}
});
const selectors=new Map();
for(const chapter of document.querySelectorAll('[data-chapter]')){
 const name=chapter.dataset.chapter,tabs=[...chapter.querySelectorAll('[role="tab"]')],panel=document.querySelector(`#${name}-copy`);
 const choose=(i,focus=false)=>{const item=states[name][i];tabs.forEach((b,n)=>{b.setAttribute('aria-selected',String(n===i));b.tabIndex=n===i?0:-1});panel.setAttribute('aria-labelledby',tabs[i].id);panel.querySelector('h3,h4').textContent=item.title;(panel.querySelector(':scope>div>p')||panel.querySelector(':scope>p')).textContent=item.body;panel.querySelector('.tradeoff').textContent=item.tradeoff;
 if(name==='handoff'){selected.handoff=i;handoffChosen=true;handoffPlaying=false;handoffControl();syncHandoff()}else if(name==='scheduling'){selected.scheduling=i;syncSchedule()}else{const clock=clocks.get(name);clock.time=item.time;clock.paused=true;clock.label();sendClock(clock)}if(focus)tabs[i].focus();};selectors.set(name,choose);
 tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>choose(i));tab.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(event.key))return;event.preventDefault();choose(event.key==='Home'?0:event.key==='End'?tabs.length-1:(i+(['ArrowRight','ArrowDown'].includes(event.key)?1:-1)+tabs.length)%tabs.length,true)})});
}
document.querySelector('[data-handoff-play]').addEventListener('click',()=>{handoffPlaying=!handoffPlaying;handoffChosen=false;handoffControl();handoff.contentWindow.postMessage({type:'handoff-playback',playing:handoffPlaying},location.origin)});
document.querySelector('[data-reset="handoff"]').addEventListener('click',()=>{selectors.get('handoff')(0);handoffChosen=false;handoffPlaying=!reduced.matches;handoffControl();handoff.contentWindow.postMessage({type:'handoff-reset'},location.origin)});
document.querySelector('[data-reset="scheduling"]').addEventListener('click',()=>selectors.get('scheduling')(0));handoffControl();
const room=document.querySelector('#room-video');let roomVisible=false,roomPaused=false;room.addEventListener('pause',()=>{if(roomVisible&&!document.hidden)roomPaused=true});room.addEventListener('play',()=>roomPaused=false);new IntersectionObserver(entries=>{roomVisible=entries[0].isIntersecting;if(roomVisible&&!roomPaused&&!reduced.matches&&!document.hidden)room.play().catch(()=>{});else room.pause()},{threshold:.3}).observe(room);
const links=[...document.querySelectorAll('.chapters a')];let navPending=false;function setChapter(){navPending=false;let current=links[0];for(const link of links){const section=document.querySelector(link.hash);if(section&&section.getBoundingClientRect().top<=180)current=link}for(const link of links)if(link===current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')}
addEventListener('scroll',()=>{if(!navPending){navPending=true;requestAnimationFrame(setChapter)}},{passive:true});setChapter();
document.addEventListener('visibilitychange',()=>{for(const clock of clocks.values())sendClock(clock);if(handoffReady)handoff.contentWindow.postMessage({type:'handoff-visibility',visible:handoffVisible&&!document.hidden},location.origin);if(document.hidden)room.pause()});reduced.addEventListener('change',()=>{for(const clock of clocks.values()){clock.paused=reduced.matches;clock.label();sendClock(clock)}if(reduced.matches){handoffPlaying=false;handoffControl();handoff.contentWindow.postMessage({type:'handoff-playback',playing:false},location.origin);room.pause()}});addEventListener('pagehide',()=>clearInterval(interval));
