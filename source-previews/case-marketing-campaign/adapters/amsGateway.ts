import { getAppStore } from '@/store';
const sleep = () => new Promise(resolve => setTimeout(resolve, 700));
const sampleImages = ['./media/home-creatives/skincare-product.png', './media/home-creatives/skincare-creator.png', './media/home-creatives/skincare-flatlay.png'];
const copy = {
 headlines: ['Discover your everyday glow', 'Skincare made for you', 'Explore Glow Lab', 'Your next favourite', 'Made for your routine', 'A little more glow', 'Discover the collection', 'See the difference', 'Find your daily essentials', 'Glow starts here', 'Take a closer look'],
 longHeadlines: ['Discover skincare made for your everyday routine.', 'Explore the Glow Lab collection and find your next favourite.'],
 descriptions: ['Discover the collection and find out more on our website.', 'Take a closer look at your daily skincare essentials.', 'Explore our collection and find a routine that suits you.', 'Visit our website to discover more.'],
 businessName: 'Glow Lab', sitelinks: [{ linkText: 'Shop collection' }, { linkText: 'Our story' }],
};
async function workflow(command: string, params: Record<string, any>) {
 await sleep();
 if (command.endsWith('campaign-prefill')) return { productName: 'Glow Lab skincare', productDescription: 'Everyday skincare essentials.', businessName: 'Glow Lab', extras: {}, sources: [] };
 if (command.endsWith('prepare-campaign')) {
  const images = Array.from({length:22}, (_,i) => ({ url: sampleImages[i%3]+'?sample='+i, fieldType: i<9 ? 'MARKETING_IMAGE' : i<18 ? 'SQUARE_MARKETING_IMAGE' : 'PORTRAIT_MARKETING_IMAGE', aspectRatio: i<9 ? '1.91:1' : i<18 ? '1:1' : '4:5', prompt: 'Local sample image' }));
  return { draft: { ...params, images, copy }, preview: {} };
 }
 if (command.endsWith('build-campaign')) return { campaignId: 'local-preview-only', resumeToken: {campaignId:'local-preview-only'}, failed: [], completed: [], coverage: {}, readyToLaunch: false };
 if (command.endsWith('compose-brief')) return { prompt: 'Local sample video' };
 if (command.endsWith('render-clip')) return { url: './media/marketing-studio-home-ad.mp4?sample='+Date.now(), mimeType: 'video/mp4' };
 if (command.endsWith('generate-image')) return { images: [{ url: sampleImages[(getAppStore().generatedAssets.image.length+1)%3]+'?sample='+Date.now(), aspectRatio: params.aspectRatio, mimeType:'image/png', linked:false }], requested: 1 };
 throw new Error('This account operation is unavailable in the local UI preview.');
}
export const executeWorkflow = workflow;
export const submitWorkflow = workflow;
