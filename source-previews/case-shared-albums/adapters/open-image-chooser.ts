import {memories} from '../fixtures';
export default async function openImageChooser(){return memories.slice(0,3).map(photo=>({id:photo.id,location:photo.url}))}
