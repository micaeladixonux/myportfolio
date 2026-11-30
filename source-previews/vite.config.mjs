import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'node:path';
const originals='/Users/micaeladixon/Documents/AI Agents';
const nm=originals+'/agents-handoff-prototype/node_modules';
export default defineConfig(({mode})=>({
 root:import.meta.dirname,base:'./',plugins:[react()],
 resolve:{alias:[
 {find:'@picsart/design-system',replacement:originals+(mode==='handoff'?'/agents-handoff-prototype':'/ai-teammate-voice-mode-intro')+'/node_modules/@picsart/design-system'},
 {find:'react-dom',replacement:nm+'/react-dom'}, {find:'react',replacement:nm+'/react'},
 ...['@/hooks/query/useAgentDetails','@/services/liveVoiceService','@/store/chatStore/chatStore','@/store/voiceCallStore','@picsart/rc/services/localization'].map(find=>({find,replacement:path.resolve(import.meta.dirname,'voice/fixture.ts')})),
 {find:'@',replacement:originals+'/ai-teammate-voice-mode-intro/src'}
 ],dedupe:['react','react-dom']},
 build:{outDir:path.resolve(import.meta.dirname,'../dist/work-previews/'+mode),emptyOutDir:true,rollupOptions:{input:path.resolve(import.meta.dirname,mode+'.html')}},
 css:{preprocessorOptions:{scss:{quietDeps:true,silenceDeprecations:['import','global-builtin','color-functions']}}},
 server:{host:'127.0.0.1'}
}));
