export function websiteOrigin(value:string){try{const u=new URL(value.trim());return /^https?:$/.test(u.protocol)&&u.hostname.includes('.')?u.origin:null}catch{return null}}
export const logoCandidates=()=>[];
export const findWebsiteLogo=async()=>null;
export const imageLoads=(url:string)=>Promise.resolve(url.startsWith('blob:')||url.startsWith('./media/'));
export const readLogoFile=async(file:File)=>({url:URL.createObjectURL(file),name:file.name,source:'upload'});
