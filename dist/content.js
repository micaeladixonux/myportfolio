export const discs = [
 {id:'ai-agents',title:'AI Agents',kind:'Selected work',meta:[['Designed by','Micaela Dixon'],['At','Picsart'],['Focus','Agentic experiences<br>Human–AI interaction']],labels:['Selected work · Picsart','By Micaela Dixon'],captions:['Creative autonomy.<br>Human control.','The human touch.<br>In AI experiences.'],color:'#61257b'},
 {id:'speaking',title:'Speaking',kind:'Talks & teaching',meta:[['Speaker','Micaela Dixon'],['Years','2024 — 2026'],['On','AI, design<br>& being human']],labels:['On stage & in conversation','Sharing what I learn'],captions:['Building trust.<br>Staying curious.','A people-centred<br>future for AI.'],color:'#543f2d'},
 {id:'thoughts',title:'Thoughts',kind:'Notes & reflections',meta:[['Written by','Micaela Dixon'],['Exploring','People & machines'],['Thinking about','Intelligence, empathy<br>& connection']],labels:['A question I return to','A belief I design by'],captions:['Could a<br>machine think?','Build bridges.<br>Not disparities.'],color:'#345e91'},
 {id:'about',title:'About',kind:'A little about me',meta:[['Name','Micaela Dixon'],['Based in','London'],['Also into','Surfing, karaoke<br>& vibe coding']],labels:['Designer · Maker · Human','Always curious'],captions:['An engineer’s curiosity.<br>A designer’s empathy.','A little AI.<br>A lot of humanity.'],color:'#9c4837'}
];
export const talks=[
 ['Curating your own AI workflow','ManyHands','London · 2026','01-curating.png'],
 ['Building trust & encouraging critical thinking in AI','Product Unleashed','London · 2026','02-building-trust.png'],
 ['UX Research for AI Experiences','Ladies that UX','London · 2025','03-ux-research.png'],
 ['UX for AI Patterns','Northern User Experience','Manchester · 2025','04-ux-patterns.png'],
 ['User Experience in AI: People-Centred Principles and Practices','Outwitly','Online · 2024','05-people-centred.png'],
 ['AI, Career and Design','PD Ladies + BrainStation','London · 2024','06-ai-career.png'],
 ['Designing for a people-centered future','Human + AI Symposium','Online · 2024','07-people-centered-future.png']
];
export const interfaceImages=[
 {src:'agents-system.png',alt:'Picsart agent workspace with model settings, autonomy controls and a creative conversation',title:'A creative workspace, with the human in control.',caption:'Plans, reusable context and inspectable outputs in the same workspace.'},
 {src:'agents-approval.jpg',alt:'Picsart agent action approval and control interface',title:'Make the boundary of autonomy visible.',caption:'Clear plans and approvals before handing over control.'}
];
const email='mailto:ux.micaeladixon@gmail.com';
const ruleLink=(text,href)=>`<a class="rule-link" href="${href}"><span>${text}</span></a>`;
const hero=(index,credit,facts,actions)=>`<header class="detail-hero"><h1 class="detail-title" tabindex="-1"><span>${discs[index].title}</span></h1><div class="credits">${credit}</div><dl class="detail-facts">${facts.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><div class="registration-marks" aria-hidden="true"><span>✚</span><span>✚</span></div><div class="detail-actions">${actions}</div></header>`;
const cinema=(index,src,alt,title,button)=>`<section class="media-sequence" data-cinema="${index}"><div class="media-sticky"><div class="media-mask"><img class="cinema-image" ${src?`src="./assets/${src}"`:`data-artwork="${index}"`} alt="${alt}"><div class="cinema-shade"></div><div class="cinema-copy"><p class="cinema-title">${title.split('<br>').map(t=>`<span class="line-mask"><span>${t}</span></span>`).join('')}</p>${button||''}</div></div></div></section>`;
const statement=(text,id='')=>`<div ${id?`id="${id}"`:''} class="statement" data-reveal>${text.split('<br>').map(l=>`<span class="line-mask"><span>${l}</span></span>`).join('')}</div>`;
const row=(heading,text)=>`<section class="case-row" data-reveal><h2>${heading}</h2><div>${text}</div></section>`;
const media=(src,alt,caption)=>`<figure class="feature-media" data-reveal><button class="image-open" data-image="${src}" aria-label="Enlarge ${alt}"><img src="./assets/${src}" alt="${alt}" loading="lazy"></button><figcaption>${caption}</figcaption></figure>`;
export function detailContent(index){
 let html='';
 if(index===0){
  html=hero(0,'<small>DESIGNED BY</small> Micaela Dixon &nbsp; <small>AT</small> Picsart',[['Role','Senior Product Designer II'],['Discipline','AI Product Design, Human–AI Interaction'],['Focus','Plans, permissions & human control'],['Tools','Figma, React, TypeScript, GitLab, Playwright, Codex']],ruleLink('Explore the work','#ai-agents-story')+ruleLink('Get in touch',email));
  html+=cinema(0,'ai-agents-cover.png','Original cover artwork of a human hand and a chrome hand reaching towards each other','THE HUMAN TOUCH.<br>IN AI EXPERIENCES.','<button class="rule-link light" data-open-interface><span>View the interface</span></button>');
  html+=statement('Creative autonomy.<br>Human control.<br>Both, by design.','ai-agents-story');
  html+=row('The challenge','<p>Agent capability was fragmented from creation. People needed to understand plans, permissions, cost, waiting, errors and recovery before handing over control.</p><p>The design question: how do we make an agent useful while keeping its intentions clear and the person in charge?</p>');
  html+=media('agents-system.png',interfaceImages[0].alt,'Agentic creation, inside the Picsart workspace.');
  html+=row('The experience','<p>An embedded Agent mode with clear plans and approvals, reusable context, voice input, persistent threads and inspectable outputs.</p><p>Autonomy stays useful, legible and reversible — inside the creative workspace people already use.</p>');
  html+=media('agents-approval.jpg',interfaceImages[1].alt,'Clear action boundaries, with the human in control.');
  html+=row('Designing for trust','<p>Progressive disclosure makes the next decision understandable without presenting every setting at once. Explicit action boundaries and human override keep control within reach.</p><p>Clear system states connect planning, execution and recovery, so people can follow what the agent is doing and know when to step in.</p>');
  html+=row('Making it real','<p>A production-shaped React prototype tested in the embedded host, then validated through end-to-end browser scenarios.</p><p>Working software made the interaction details tangible: the plan, the approval, the wait, and the way back when something goes wrong.</p>');
 }
 if(index===1){
  html=hero(1,'<small>SPEAKING & TEACHING</small> Micaela Dixon',[['Topics','AI experiences, trust, critical thinking & design'],['Where','London, Manchester & online'],['Years','2024 — 2026']],ruleLink('Invite me to speak',email));
  html+=cinema(1,'01-curating.png','Micaela speaking at ManyHands in London','MAKING ROOM FOR<br>THE HUMAN SIDE OF AI.');
  html+=statement('On stage.<br>In conversation.<br>Always learning.');
  html+=`<div class="talk-list">${talks.map(([title,venue,where,img])=>`<section class="talk-item" data-reveal><div class="talk-copy"><p class="eyebrow">${venue}</p><h2>${title}</h2><p>${where}</p></div><button class="talk-photo" data-image="${img}" aria-label="Enlarge photographs from ${title}"><img src="./assets/${img}" alt="${title} — ${venue}" loading="lazy"></button></section>`).join('')}</div>`;
 }
 if(index===2){
  html=hero(2,'<small>NOTES & REFLECTIONS BY</small> Micaela Dixon',[['Subject','People, machines & the space in between'],['Perspective','Curiosity, empathy & connection']],ruleLink('Start a conversation',email));
  html+=cinema(2,null,'Blue concentric lines from the Thoughts disc artwork','COULD A<br>MACHINE THINK?');
  html+=`<div class="thoughts-content"><section class="thought" data-reveal><h2>Could a<br>machine think?</h2><p>I do spend a lot of time reading about machines from a philosophical perspective — like way back then when we were asking ourselves ‘could a machine think?’ ‘if a machine thinks, does that mean it is intelligent?’</p></section><section class="thought" data-reveal><h2>Building<br>bridges.</h2><p>I understand technology as something that can help us get even closer as human beings, so I’m always trying to find ways to build bridges, not disparities with the tools we have access to (and we build as well!)</p></section></div>`;
 }
 if(index===3){
  html=hero(3,'<small>DESIGNER, MAKER & HUMAN</small> Micaela Dixon',[['Based in','London'],['Practice','Senior / Staff AI Product Design'],['Outside of work','Surfing, karaoke, travel & people I love']],ruleLink('Say hello',email)+ruleLink('LinkedIn','https://www.linkedin.com/in/micaelacdixon/'));
  html+=cinema(3,'about-portrait.png','Illustrated portrait of Micaela Dixon','HEY, I’M<br>MICAELA DIXON.');
  html+=`<div class="about-copy" data-reveal><p>a senior/staff ai product designer based in london. you can think of me as a designer with the ai knowledge of an engineer and the business growth mindset of a pm. now add the empathy, and you have me!</p><p>beyond my professional career which you can easily find on LinkedIn, I love karaoke, vibe coding, surfing (omg, surfing is everything to me!), travelling the world and going for drinks with people I love.</p></div>`;
  html+=statement('designing the warm<br>human touch in<br>AI experiences.');
 }
 const n=(index+1)%4,next=discs[n],words=next.title.split(' ');
 html+=`<section class="next-section" aria-label="Next: ${next.title}" data-next="${n}"><div class="next-sticky"><div class="next-rules" aria-hidden="true"><i></i><i></i><i></i><i></i></div><a class="next-title" href="#${next.id}">${words.map((w,i)=>`<span class="line-mask"><span>${w}</span></span>`).join('')}</a><div id="next-stage" aria-hidden="true"></div><div class="next-instructions"><span>Next in the collection</span><button class="next-open" data-next-open="${n}">Explore ${next.title}</button><span class="continue-label">Scroll to continue</span></div></div></section>`;
 html+=`<footer class="detail-footer"><a href="#">Micaela Dixon © ${new Date().getFullYear()}</a><div><a href="${email}">Email</a><a href="https://www.linkedin.com/in/micaelacdixon/">LinkedIn</a><a href="https://www.theaiuxschool.com/">The AI UX School</a></div></footer>`;
 return html;
}
