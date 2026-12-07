const account = { linked: true, status: 'ACTIVE', customerId: 'local-preview' };
export const ensureGoogleAccount = async () => account;
export const fetchGoogleAccount = async () => account;
export const provisionGoogleAccount = async () => account;
export const isGoogleAccountActive = () => true;
export const generateGoogleRecommendations = async () => [];
export const findGoogleCampaignByName = async () => null;
export const fetchGoogleLandingUrl = async () => null;
