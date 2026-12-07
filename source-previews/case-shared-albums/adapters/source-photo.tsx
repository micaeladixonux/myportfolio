import React from 'react';
// Display the original photo region from Micaela's approved source screens.
// No UI pixels are stretched; the enclosing native component owns the layout.
export default function SourcePhoto({src,alt,className,...rest}:any){
 if(!src?.includes('albums-'))return <img src={src} alt={alt} className={className} {...rest}/>;
 const applied=src.includes('applied');
 return <svg className={className} {...rest} role="img" aria-label={alt} viewBox={applied?'70 800 982 850':'60 695 1005 1230'} preserveAspectRatio="xMidYMid slice" style={{overflow:'hidden',display:'block',...rest.style}}><title>{alt}</title><image href={src} width="1125" height="2436"/></svg>;
}
