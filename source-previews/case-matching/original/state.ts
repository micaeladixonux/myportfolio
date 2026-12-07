// Playback adapter only. HomeStarters and its stylesheet remain original source.
import {createContext,useContext} from 'react';
export const StarterPlayback=createContext({start:(_prompt:string)=>{},disabled:false});
export function useHomeStarter(){return useContext(StarterPlayback);}
