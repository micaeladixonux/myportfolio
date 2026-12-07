export const fetchBlobFromUrl = async (url: string) => (await fetch(url)).blob();
export const uploadFileToCdn = (file: Blob): Promise<string> => new Promise((resolve, reject) => {
 const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.onerror = reject; reader.readAsDataURL(file);
});
export const uploadCreativeFiles = async (files: { file: Blob; type: string }[]) => ({ creatives: await Promise.all(files.map(async item => ({ type: item.type, url: await uploadFileToCdn(item.file) }))), errors: [] });
export const isSpaceLimitError = () => false;
export const saveFileToDrive = async () => null;
