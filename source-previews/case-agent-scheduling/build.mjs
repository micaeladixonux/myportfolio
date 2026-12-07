import {build,loadConfigFromFile,mergeConfig} from '/Users/micaeladixon/Documents/AI Agents/agents-scheduled-jobs/node_modules/vite/dist/node/index.js';
import fs from 'node:fs';
import path from 'node:path';
const host=import.meta.dirname;
const source='/Users/micaeladixon/Documents/AI Agents/agents-scheduled-jobs';
const output=path.resolve(host,'../../dist/work/agent-scheduling/prototype');
const base='/work/agent-scheduling/prototype/';
process.chdir(source);
const {config}=await loadConfigFromFile({command:'build',mode:'production'},path.join(source,'vite.config.ts'));
await build(mergeConfig(config,{
 configFile:false,root:source,base,publicDir:false,
 plugins:[{name:'portfolio-scheduling-source',enforce:'pre',transform(code,id){
  if(!id.startsWith(source+'/'))return;
  let next=code;
  if(id===source+'/src/main.tsx')next=`import React from 'react';import {createRoot} from 'react-dom/client';import {JssProvider} from 'react-jss';import '@picsart/design-system/foundation.css';import PortfolioApp from ${JSON.stringify(path.join(host,'host.tsx'))};createRoot(document.getElementById('root')).render(<JssProvider><PortfolioApp/></JssProvider>);`;
  if(id===source+'/src/SchedulerData.ts')next=next.replace('const seeds: Job[]','export const seeds: Job[]').replaceAll('picsart-cascade-jobs-v2','portfolio-scheduling-v1').replace('jobs: readJobs(),','jobs: seeds,');
  if(id===source+'/src/adapters.tsx')next=next.replace('const initialChats =','export const initialChats =');
  for(const name of ['TaskIllustrations.tsx','TaskIllustrations.module.scss','illustrationPhysics.js'])if(id===source+'/src/'+name)next=fs.readFileSync(path.join(host,name),'utf8');
  if(id===source+'/src/TimezonePicker.tsx')next=fs.readFileSync(path.join(host,'TimezonePicker.tsx'),'utf8');
  if(id===source+'/src/TimezonePicker.module.scss')next=fs.readFileSync(path.join(host,'TimezonePicker.module.scss'),'utf8');
  if(id.endsWith('.tsx'))next=next.replaceAll('.focus()', '.focus({preventScroll:true})');
  if(id===source+'/src/App.tsx')next=next.replace('end.current?.scrollIntoView({ block: "end" });','if(end.current){let p=end.current.parentElement;while(p&&p.scrollHeight<=p.clientHeight)p=p.parentElement;if(p)p.scrollTop=p.scrollHeight;}');
  for(const [remote,local] of Object.entries({'d018cb40-40a8-4efa-a202-947285ae8329':'gilroy-regular','3de40576-a960-483a-a3ab-a1743e3c4ba6':'gilroy-medium','eae6e1ea-9319-406c-a3de-00431f8f03f4':'gilroy-semibold','0ea441d6-d0d4-4236-b649-67a987887865':'gilroy-bold'}))next=next.replaceAll('https://pastatic.picsart.com/cms-pastatic/'+remote+'.woff2',base+'assets/'+local+'.woff2');
  next=next.replaceAll('"/assets/', '"'+base+'assets/').replaceAll("'/assets/", "'"+base+'assets/').replaceAll('`/assets/', '`'+base+'assets/').replaceAll('url(/assets/','url('+base+'assets/');
  return next===code?null:{code:next,map:null};
 },closeBundle(){
  fs.cpSync(path.join(source,'public/assets'),path.join(output,'assets'),{recursive:true});
  for(const name of fs.readdirSync(path.join(output,'assets'))){if(!name.endsWith('.css'))continue;const p=path.join(output,'assets',name);fs.writeFileSync(p,fs.readFileSync(p,'utf8').replaceAll('url(/assets/','url('+base+'assets/'));}
  for(const folder of ['scheduler-task-icons','scheduler-illustrations'])fs.rmSync(path.join(output,'assets',folder,'provenance.json'),{force:true});
  const index=path.join(output,'index.html');let html=fs.readFileSync(index,'utf8');html=html.replace('<head>','<head><meta http-equiv="Content-Security-Policy" content="default-src \'self\'; script-src \'self\'; style-src \'self\' \'unsafe-inline\'; img-src \'self\' data:; font-src \'self\' data:; connect-src \'self\'; frame-src \'self\'">');fs.writeFileSync(index,html);
 }}],
 resolve:{dedupe:['react','react-dom','zustand'],alias:[{find:'react',replacement:path.join(source,'node_modules/react')},{find:'react-dom',replacement:path.join(source,'node_modules/react-dom')}]},
 build:{outDir:output,emptyOutDir:true,sourcemap:false,rollupOptions:{input:path.join(source,'index.html')}}
}));
