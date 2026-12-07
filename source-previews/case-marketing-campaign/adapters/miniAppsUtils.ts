export const openDeviceFileChooser = (): Promise<{ url: string; type: 'video' | 'image' }[]> => new Promise(resolve => {
 const input = document.createElement('input'); input.type = 'file'; input.accept = 'image/*,video/*'; input.multiple = true;
 input.onchange = () => resolve(Array.from(input.files || []).map(file => ({ url: URL.createObjectURL(file), type: file.type.startsWith('video/') ? 'video' : 'image' })));
 input.oncancel = () => resolve([]); input.click();
});
export const openDriveChooser = async () => { document.dispatchEvent(new CustomEvent('preview-notice', {detail:'Drive selection needs the Picsart host. Use Upload from device in this local preview.'})); return []; };
