import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'node:path';
const original='/Users/micaeladixon/Documents/AI Agents/agents-collaboration-current-ui';
const dependency=original+'/node_modules';
export default defineConfig({
 root:import.meta.dirname,base:'./',plugins:[react()],
 resolve:{alias:[
  {find:'@original',replacement:original},
  {find:'@picsart/design-system',replacement:dependency+'/@picsart/design-system'},
  ...['react-dom','react','react-jss','classnames'].map(find=>({find,replacement:dependency+'/'+find})),
  {find:'@',replacement:original+'/src'}
 ],dedupe:['react','react-dom']},
 css:{modules:{generateScopedName:'[name]__[local]--[hash:base64:4]'},preprocessorOptions:{scss:{quietDeps:true,silenceDeprecations:['import','global-builtin','color-functions']}}},
 build:{outDir:path.resolve(import.meta.dirname,'../../dist/work-previews/matching'),emptyOutDir:true,sourcemap:false}
});
