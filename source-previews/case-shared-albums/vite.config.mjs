import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'node:path';
import fs from 'node:fs';
const original='/Users/micaeladixon/Documents/ChatGPT/shared-albums-portfolio-source/src';
const here=import.meta.dirname;
const sourceAssets=JSON.parse(fs.readFileSync(path.join(here,'source-assets.json'),'utf8'));
const localSourceAssets={name:'local-source-assets',enforce:'pre',transform(code,id){if(!id.includes('@picsart/design-system'))return;let result=code;for(const [url,local] of Object.entries(sourceAssets))result=result.split(url).join(local);return result===code?null:{code:result,map:null};}};
const replacements={
 '@/components/CommentsContainer/components/Comment/Comment$':'Comment-native.tsx',
 '@/components/Preview/hooks/useGetButtons':'buttons-native.ts',
 '@/components/AlbumCover/components/StackImage$':'StackImage-native.tsx',
 '@/components/CommentsContainer/components/Comment/useCommentEdit':'comment-edit-native.ts',
 '@/components/ImageWrapper$':'ImageWrapper-native.tsx',
 '@/components/Preview/components/PreviewImage$':'PreviewImage-native.tsx',
 '@/components/Preview/components/GeneratedFiltersCarousel$':'GeneratedFiltersCarousel-native.tsx',
 '@/components/Preview/components/Filters$':'Filters-native.tsx',

 '@picsart/rc/services/localization':'localization.ts',
 '@/constants/remoteSettings':'settings.ts',
 '@/constants/apis':'api-constants.ts',
 '@/services/commentService':'comment-service.ts',
 '@/services/reactionService':'reaction-service.ts',
 '@/services/userService':'user-service.ts',
 '@/services/filtersHistoryService':'filter-history.ts',
 '@/constants/reactions':'reactions.ts',
 '@/utils/getCurrentUser':'current-user.ts',
 '@/utils/checkIsRestricted':'restriction.ts',
 '@/utils/sendAnalyticsEvent':'analytics.ts',
 '@/utils/showSnackbar':'snackbar.ts',
 '@/utils/popupUtils':'popup.ts',
 '@/utils/sharePhotoToWhatsApp':'noop.ts',
 '@/context':'context.ts',
 '@/hooks/useGetAnalyticsParams':'analytics-params.ts',
 '@/hooks/useUploadToMemories':'upload.ts',
 '@/hooks/usePreviewActions':'preview-actions.ts',
 '@/components/Preview/components/Filters/hooks/useGenerateFilter':'generate.ts',
 '@/components/Preview/components/Filters/hooks/useGenerateAnimation':'generate-animation.ts',
 '@/components/Body/components/CupidEdits/components/TemplatePreviewCard':'unused-template.tsx',
};
export default defineConfig({root:here,base:'./',plugins:[localSourceAssets,react()],
 resolve:{alias:[...Object.entries(replacements).map(([find,file])=>({find:find.endsWith('$')?new RegExp('^'+find.replace('$','')+'$'):find,replacement:path.join(here,'adapters',file)})),{find:'@',replacement:original},...['react','react-dom','react-jss','zustand','use-sync-external-store','classnames','@picsart/design-system'].map(find=>({find,replacement:path.join(here,'node_modules',find)}))],dedupe:['react','react-dom']},
 build:{outDir:path.resolve(here,'../../dist/work/shared-albums/prototype'),emptyOutDir:true,sourcemap:false},
});
