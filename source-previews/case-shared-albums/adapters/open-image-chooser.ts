export default function openImageChooser(){return new Promise(resolve=>window.dispatchEvent(new CustomEvent('album-picker',{detail:{mode:'create',resolve}})))}
