import { openDeviceFileChooser } from './miniAppsUtils';
let permanent: Record<string, unknown> = {};
let shared: Record<string, unknown> = {};
const noNetwork = async () => { throw new Error('Account APIs are disabled in this local UI preview.'); };
const state = (value: unknown) => ({ getState: () => value, subscribe: () => () => {} });
const context = {
 general: { auth: state({ id: 'local-ui-preview' }), language: state('en'), theme: state('dark'), sharedStorage: { getState: () => shared, dispatch: async (next: Record<string, unknown>) => { shared = next; } } },
 handlers: {
  onOpen: (fn: () => void) => { queueMicrotask(fn); return () => {}; }, onClose: () => () => {},
  close: async () => {document.dispatchEvent(new Event('campaign-reset'));}, sendAnalytics: () => {}, openOfferScreen: async () => {},
  openFileChooser: async () => ({ resources: (await openDeviceFileChooser()).map(item => ({ location: item.url, type: item.type })) }),
 },
 internals: { getState: () => permanent, setState: (next: Record<string, unknown>) => { permanent = next; } },
 utils: { api: { getHeaders: () => ({}), fetch: noNetwork } },
 monetization: { credits: state({ creditsInfo: { credits: 10000 } }) },
 layout: { snackbar: { show: ({ title }: { title: string }) => { document.dispatchEvent(new CustomEvent('preview-notice', { detail: title.includes('created in Google Ads')?'Sample campaign ready. Your choices are saved in this preview.':title })); } } },
};
export const getContext = () => context;
export default () => context;
