export const downloadFile=async({url}:any)=>{const a=document.createElement('a');a.href=url;a.download='shared-memory.png';a.click()};
export const downloadVideo=downloadFile;
