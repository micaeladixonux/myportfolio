import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'node:path';
import fs from 'node:fs';
const here=import.meta.dirname;
const original='/Users/micaeladixon/Documents/Test/repos/google-ads-manager';
const mocks=['context','services/amsGateway','services/googleAdsConnectorService','services/driveService','services/uploadService','utils/miniAppsUtils','services/websiteLogoService','services/brandKitService','services/locationService','services/budgetService'];
const assets=JSON.parse(fs.readFileSync(path.join(here,'source-assets.json'),'utf8'));
export default defineConfig({root:here,base:'./',publicDir:'public',
 resolve:{dedupe:['react','react-dom','zustand'],alias:[
 {find:'@picsart/rc/services/localization',replacement:path.join(here,'adapters/localization.tsx')},
 ...mocks.map(name=>({find:`@/${name}`,replacement:path.join(here,`adapters/${name.split('/').at(-1)}.ts`)})),
 {find:'@',replacement:path.join(original,'src')}],},
 plugins:[{name:'native-source-local-services',enforce:'pre',
 resolveId(source){const name=mocks.find(item=>source.startsWith('.')&&source.endsWith('/'+item.split('/').at(-1)));return name?path.join(here,`adapters/${name.split('/').at(-1)}.ts`):null},
 transform(code,id){if(!id.includes(original)&&!id.includes('/adapters/'))return;let output=code;for(const [url,local] of Object.entries(assets))output=output.split(url).join(local);return output===code?null:{code:output,map:null}},
 generateBundle(_,bundle){for(const item of Object.values(bundle))if(item.type==='asset'&&item.fileName.endsWith('.css')){for(const [url,local] of Object.entries(assets))item.source=String(item.source).split(url).join('../'+local.slice(2));}}
 },react()],
 define:{'process.env':{}},
 css:{preprocessorOptions:{scss:{silenceDeprecations:['import','global-builtin','color-functions']}}},
 build:{outDir:'../../dist/work/marketing-campaign/prototype',emptyOutDir:true,sourcemap:false},
});
