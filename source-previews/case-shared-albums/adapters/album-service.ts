import {getAppStore} from '@/store';
export const changeAlbumName=async(_:string,name:string)=>getAppStore().setAlbumName(name);
export const deleteFile=async()=>{};
export const getFile=async()=>({response:null});
export const updateThumbnail=async()=>{};
export const updateFileAttributes=async()=>{};
export const getAlbumContent=async()=>[];
export const createAlbum=async()=>({uid:'demo-album',owner:{uid:'demo-you'}});
export const getAlbum=async()=>({response:{}});
