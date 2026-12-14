import React from 'react';

// Original LS silhouette; the gradient and motion are applied without changing the artwork.
export function BrandSymbol({className='',label}){
  return <span className={`ls-motion-symbol ${className}`} role={label?'img':undefined} aria-label={label} aria-hidden={label?undefined:true}>
    <img src="/ls-symbol.webp" alt="" draggable="false" />
    <span className="ls-motion-ink" aria-hidden="true" />
  </span>;
}
