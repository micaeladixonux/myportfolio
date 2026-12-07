import {useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import '@picsart/design-system/foundation.css';
import AgentMatchBadge from '@/components/AgentMatchBadge/AgentMatchBadge';
import './demo.css';
function Gallery(){
 const [phase,setPhase]=useState('joining');
 useEffect(()=>{function message(event:MessageEvent){if(event.origin!==location.origin||event.data?.type!=='portfolio-motion')return;const time=event.data.time%12;setPhase(time<3?'joining':time<6?'receiving':time<9?'working':'complete');document.documentElement.classList.toggle('motion-paused',!event.data.playing);}window.addEventListener('message',message);return()=>window.removeEventListener('message',message);},[]);
 const resolved=phase!=='joining';
 return <div className="gallery-demo"><AgentMatchBadge resolved={resolved} title={resolved?phase==='receiving'?'Handing off to Reeva':'Handed off to Reeva':'Preparing the handoff'} description={resolved?'Video creation and editing':'Getting Reeva up to speed…'} portrait={<img className="portrait" src="./reeva.png" alt="Reeva"/>}/><div className={'gallery-receipt '+(phase==='complete'?'shown':'')}><img src="./editor-image.png" alt="Approved campaign visual"/><div><strong>Summer campaign visual</strong><span>Approved · Version 2</span></div><span className="receipt-tick">✓</span></div></div>;
}
document.documentElement.classList.add('gallery');createRoot(document.getElementById('root')!).render(<Gallery/>);
