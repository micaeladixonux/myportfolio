import {useState,useEffect} from 'react';
const cache=new Map<string,object>();
// The source exports already contain every baked frame. Redundant expression
// strings prevent Lottie rendering under CSP; retain the original keyframes.
export function useBakedFrames(value:any):any {
 if(Array.isArray(value))return value.map(useBakedFrames);
 if(!value||typeof value!=="object")return value;
 const result:any={};
 for(const [key,item] of Object.entries(value)){
  if(key==="x"&&typeof item==="string"&&value.a===1&&Array.isArray(value.k)&&value.k.length>1)continue;
  result[key]=useBakedFrames(item);
 }
 return result;
}
export default function useFetchAnimation(src?:string){
 const [animation,setAnimation]=useState<any>(src?cache.get(src)||null:null);
 useEffect(()=>{
  if(!src){setAnimation(null);return}
  const known=cache.get(src);if(known){setAnimation(known);return}
  setAnimation(null);const abort=new AbortController();
  fetch(src,{signal:abort.signal}).then(r=>{if(!r.ok)throw Error('Animation unavailable');return r.json()}).then(data=>{const prepared=useBakedFrames(data);cache.set(src,prepared);setAnimation(prepared)}).catch(()=>{if(!abort.signal.aborted)setAnimation(null)});
  return()=>abort.abort();
 },[src]);return animation;
}
