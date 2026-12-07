import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'node:path';
import fs from 'node:fs';
const original='/Users/micaeladixon/Documents/ChatGPT/shared-albums-portfolio-source/src';
const here=import.meta.dirname;
const sourceAssets=JSON.parse(fs.readFileSync(path.join(here,'source-assets.json'),'utf8'));
const localSourceAssets={name:'local-source-assets',enforce:'pre',transform(code,id){
 const input=code;
 if(id.includes('/BaseBottomSheet/BaseBottomSheet/'))code=code.replace('"aria-label": "Touch area",\n      role: "button",\n      tabIndex: 0','"aria-hidden": true,\n      tabIndex: -1').replace('"aria-label": "Bottom sheet overlay"','"aria-label": "Close sheet"');
 if(id.includes('/Tabs/Tab/'))code=code.replace('role: "tab",','role: "tab", "aria-selected": Boolean(isActive),');
 if(!id.includes('@picsart/design-system')&&!id.includes('shared-albums-portfolio-source')&&!id.includes('/adapters/'))return;let result=code;for(const [url,local] of Object.entries(sourceAssets))result=result.split(url).join(local);return result===input?null:{code:result,map:null};}};
const replacements={
 '@/components/Header/components/Tabs/Tabs$':'Tabs-native.tsx',
 '@/components/InteractionButtons/consts/data':'interaction-labels.ts',
 '@/hooks/useFetchAnimation':'fetch-animation.ts',
 '@/components/Preview/components/FilterOverlay$':'FilterOverlay-native.tsx',
 '@/components/Body/components/PrintGridItem$':'PrintGridItem-native.tsx',
 '@/components/Body/components/PrintScreen$':'PrintScreen-native.tsx',
 '@/hooks/useOnboardingAnimation':'onboarding-animation-native.ts',
 '@/components/Preview/hooks/useFilterActions':'filter-actions-native.ts',
 '@picsart/design-system/foundation/lazy':'lazy-icons.ts',
 '@/services/albumPreviewService':'noop.ts',
 '@/services/projectService':'project-service.ts',
 '@/hooks/useAlbumNavigation':'album-navigation.ts',
 '@/components/Preview/components/AnimateMe$':'AnimateMe-native.tsx',
 '@/hooks/useAuthorization':'noop-hook.ts',
 '@/hooks/useInitializeAlbum':'noop-hook.ts',
 '@/hooks/useViewAnalytics':'noop-hook.ts',
 '@/hooks/useCreateAlbum':'create-album.ts',
 '@/utils/openImageChooser':'open-image-chooser.ts',
 '@/services/albumService':'album-service.ts',
 '@/services/albumDataService':'album-data.ts',
 '@/utils/miniAppsUtils':'miniapps.ts',
 '@/utils/checkOwnership':'check-ownership.ts',
 '@/utils/internalStorage':'local-storage.ts',
 '@/utils/updateToLatestCover':'noop.ts',
 '@/utils/navigateToDeeplink':'noop.ts',
 '@/hooks/useSuggestionActions':'suggestion-actions.ts',
 '@/services/previewService':'preview-service.ts',
 '@/constants/templates':'empty-templates.ts',
 '@/components/Body/components/CupidEdits/components/TemplatePreviewSheet':'noop-component.tsx',
 '@/components/JoinWhatsAppGroup':'noop-component.tsx',
 '@/components/Body/components/HomeScreen$':'HomeScreen-native.tsx',
 '@/components/Preview$':'Preview-native.tsx',
 '@/components/Body/components/Grid$':'Grid-native.tsx',
 '@/components/BeforeAfterView/BeforeAfterView':'BeforeAfterView-native.tsx',
 '@/components/Body/components/CupidItem$':'CupidItem-native.tsx',
 '@/components/Body/components/OnboardingInvite$':'OnboardingInvite-native.tsx',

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
