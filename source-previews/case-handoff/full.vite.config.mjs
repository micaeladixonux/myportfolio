import {defineConfig,mergeConfig} from 'vite';
import originalConfig from '/Users/micaeladixon/Documents/AI Agents/agents-collaboration-current-ui/vite.config.ts';
import path from 'node:path';
import fs from 'node:fs';
const source='/Users/micaeladixon/Documents/AI Agents/agents-collaboration-current-ui';
const base='/work/agent-handoff/prototype/';
const bridge=path.resolve(import.meta.dirname,'full-bridge.ts');
const css=path.resolve(import.meta.dirname,'full-host.css');
const output=path.resolve(import.meta.dirname,'../../dist/work/agent-handoff/prototype');
const publicPaths=['collaboration','data','samples','home','chat','marketplace','marketplace-assets','start','agents','review'];
const publicFiles=fs.readdirSync(path.join(source,'public'),{withFileTypes:true}).filter(file=>file.isFile()).map(file=>file.name);
export default defineConfig(mergeConfig(originalConfig,{
 root:source,base,
 plugins:[{name:'portfolio-original-prototype-host',enforce:'post',transform(code,id){
  if(!id.startsWith(source+'/')||!/\.(tsx?|jsx?|scss|css)$/.test(id.split('?')[0]))return null;
  let next=code;
  if(id.endsWith('/study/main.tsx'))next=`import {mountPortfolioBridge} from ${JSON.stringify(bridge)};\nimport ${JSON.stringify(css)};\n${next}`.replace('initializeCollaboration();','initializeCollaboration();\nmountPortfolioBridge();');
  if(id.endsWith('/src/collaboration/Collaboration.tsx'))next=next.replace('if (!isRunning(handoff.phase)) return;','if (window.__portfolioDriver || !isRunning(handoff.phase)) return;');
  if(id.endsWith('/src/pages/Chat/ChatFooter/useChatComposer.ts')||id.endsWith('/src/pages/Chat/ChatFooter/ChatFooter.tsx'))next=next.replaceAll('.focus()', '.focus({preventScroll: window.parent !== window})');
  // The native assets tab scrolls itself into view on mount. In an iframe,
  // scrollIntoView also scrolls the portfolio. Keep that movement within its row.
  if(id.endsWith('/src/pages/Chat/ChatRightSidebar/SidebarTabs/SidebarTabs.tsx'))next=next.replace(/activeChip\?\.scrollIntoView\(\{[\s\S]*?\}\);/,`if (activeChip) {const row=rowRef.current;if(window.parent!==window&&row){const chipBounds=activeChip.getBoundingClientRect();const rowBounds=row.getBoundingClientRect();if(chipBounds.left<rowBounds.left)row.scrollLeft-=rowBounds.left-chipBounds.left;else if(chipBounds.right>rowBounds.right)row.scrollLeft+=chipBounds.right-rowBounds.right;}else activeChip.scrollIntoView({block:'nearest',inline:'nearest'});}`);
  if(id.endsWith('/study/session.ts'))next=next.replace('agents-collaboration-product-ui-v1-','portfolio-handoff-full-v1-');
  if(id.endsWith('/src/context.ts')){
   next=next.replaceAll("'/home/'",JSON.stringify(base)).replaceAll("'/chat/'",JSON.stringify(base));
  }
  for(const segment of publicPaths)next=next.replaceAll(`"/${segment}/`,`"${base}${segment}/`).replaceAll(`'/${segment}/`,`'${base}${segment}/`).replaceAll('`/'+segment+'/','`'+base+segment+'/');
  return next===code?null:{code:next,map:null};
 },closeBundle(){
  function rebase(dir){for(const file of fs.readdirSync(dir,{withFileTypes:true})){const target=path.join(dir,file.name);if(file.isDirectory()){if(file.name!=='assets')rebase(target);continue;}if(!/\.(html|css|js|json)$/.test(file.name))continue;let text=fs.readFileSync(target,'utf8');for(const segment of publicPaths)text=text.replaceAll('\"/'+segment+'/', '\"'+base+segment+'/').replaceAll("'/"+segment+'/',"'"+base+segment+'/');for(const name of publicFiles)text=text.replaceAll('\"/'+name+'\"','\"'+base+name+'\"').replaceAll("'/"+name+"'","'"+base+name+"'");fs.writeFileSync(target,text);}}
  rebase(output);
  // Research administration is not part of the public portfolio prototype.
  fs.rmSync(path.join(output,'review'),{recursive:true,force:true});
  // The collaboration checkout inherits voice styles from the shared teammate
  // UI; that shared public asset is not present in its own public directory.
  fs.copyFileSync('/Users/micaeladixon/Documents/AI Agents/ai-teammate/public/voice-ambient.svg',path.join(output,'voice-ambient.svg'));
  for(const name of fs.readdirSync(path.join(output,'assets'))){if(!name.endsWith('.css'))continue;const target=path.join(output,'assets',name);const text=fs.readFileSync(target,'utf8').replaceAll('/voice-ambient.svg',base+'voice-ambient.svg');fs.writeFileSync(target,text);}
  // Native navigation changes the pathname without leaving the app. Keep those
  // URLs reloadable on a static host as well.
  for(const route of ['home','chat']){fs.mkdirSync(path.join(output,route),{recursive:true});fs.copyFileSync(path.join(output,'index.html'),path.join(output,route,'index.html'));}
 }}],
 build:{outDir:path.resolve(import.meta.dirname,'../../dist/work/agent-handoff/prototype'),emptyOutDir:true,sourcemap:false,rollupOptions:{input:path.join(source,'index.html')}}
}));
