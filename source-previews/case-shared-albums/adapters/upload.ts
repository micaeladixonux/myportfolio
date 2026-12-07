export default function useUploadToMemories(){return {handleUploadToMemories:(cover=false)=>window.dispatchEvent(new CustomEvent('album-picker',{detail:{mode:cover?'cover':'memory'}}))}}
