import React from 'react';

// Original pictograms: layered, softly sculpted silhouettes, not a stock icon set.
export function ServiceGlyph({name,size=48,className=''}){
  const light='#d9f3ff', mid='#75bde9', dark='#1a4772';
  const artwork={
    automacoes:<><path d="M9 28c0-9 7-16 17-16 9 0 16 6 16 14S35 40 25 40l-10 5 2-8C12 35 9 32 9 28Z" fill={mid}/><path d="M26 20c0-8 6-13 14-13 9 0 15 6 15 13 0 5-3 9-7 11l1 7-9-5c-8 0-14-5-14-13Z" fill={light}/><path d="M34 21h4m5 0h4" stroke={dark} strokeWidth="3.5" strokeLinecap="round"/><path d="M17 29c2 3 5 4 8 4" fill="none" stroke={dark} strokeWidth="3" strokeLinecap="round"/></>,
    sistemas:<><path d="M11 23c0-9 7-16 16-16h10c9 0 16 7 16 16v15c0 10-7 17-16 17H27c-9 0-16-7-16-17Z" fill={mid}/><path d="M17 34c0-4 3-7 7-7s7 3 7 7v8c0 4-3 7-7 7s-7-3-7-7Z" fill={dark}/><path d="M34 21c0-4 3-7 7-7s7 3 7 7v21c0 4-3 7-7 7s-7-3-7-7Z" fill={light}/><circle cx="24" cy="18" r="4" fill={light}/></>,
    aplicativos:<><path d="M21 12c0-5 4-9 9-9h13c5 0 9 4 9 9v37c0 5-4 9-9 9H30c-5 0-9-4-9-9Z" fill={dark}/><rect x="13" y="7" width="31" height="50" rx="12" fill={mid}/><rect x="18" y="12" width="21" height="33" rx="8" fill={light}/><path d="M28 19c-5 0-7 4-5 8l5 7 5-7c2-4 0-8-5-8Z" fill={dark}/><circle cx="28" cy="25" r="2" fill={light}/><rect x="24" y="49" width="9" height="3" rx="1.5" fill={dark}/></>,
    sites:<><path d="M9 23C9 14 17 8 26 8h17c9 0 15 6 15 15v14c0 9-6 16-15 16H26C17 53 9 46 9 37Z" fill={mid}/><path d="M6 25c0-7 6-12 13-12h25c7 0 13 5 13 12v12c0 7-6 12-13 12H19C12 49 6 44 6 37Z" fill={light}/><path d="M13 25h37M22 20h1m-5 0h1" stroke={dark} strokeWidth="2.5" strokeLinecap="round"/><path d="M15 31h16v12H15z" fill={mid}/><path d="M35 32h11m-11 5h11m-11 5h7" stroke={dark} strokeWidth="2.5" strokeLinecap="round"/></>,
    spark:<><path d="M32 5c3 16 11 24 27 27-16 3-24 11-27 27C29 43 21 35 5 32 21 29 29 21 32 5Z" fill={light}/><circle cx="32" cy="32" r="7" fill={mid}/></>,
    workflow:<><path d="M15 16c16-13 36 2 31 15-3 9-16 6-19 13" fill="none" stroke={mid} strokeWidth="8" strokeLinecap="round"/><circle cx="15" cy="16" r="8" fill={light}/><circle cx="27" cy="47" r="9" fill={light}/><circle cx="46" cy="28" r="6" fill={dark}/></>,
    check:<><circle cx="32" cy="32" r="24" fill={mid}/><path d="m19 32 9 9 17-19" fill="none" stroke={light} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/></>,
    box:<><ellipse cx="32" cy="14" rx="22" ry="9" fill={light}/><path d="M10 14v30c0 6 10 11 22 11s22-5 22-11V14c0 6-10 11-22 11S10 20 10 14Z" fill={mid}/><path d="M10 28c0 6 10 11 22 11s22-5 22-11M10 42c0 6 10 11 22 11s22-5 22-11" fill="none" stroke={dark} strokeWidth="3"/></>,
    layers:<><ellipse cx="32" cy="43" rx="24" ry="13" fill={dark}/><ellipse cx="32" cy="32" rx="24" ry="13" fill={mid}/><ellipse cx="32" cy="20" rx="24" ry="13" fill={light}/></>,
    user:<><circle cx="32" cy="19" r="13" fill={light}/><path d="M9 49c0-12 10-20 23-20s23 8 23 20c0 5-10 8-23 8S9 54 9 49Z" fill={mid}/></>,
    bolt:<><path d="M35 4 11 35h19l-3 25 26-34H34Z" fill={light} stroke={mid} strokeWidth="2" strokeLinejoin="round"/></>,
    shield:<><path d="M32 5 54 15v17c0 12-10 22-22 28C20 54 10 44 10 32V15Z" fill={mid}/><path d="m21 32 8 8 15-17" fill="none" stroke={light} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/></>,
    code:<><path d="m23 17-15 15 15 15m18-30 15 15-15 15" fill="none" stroke={light} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/><path d="m37 12-10 40" stroke={mid} strokeWidth="6" strokeLinecap="round"/></>,
    search:<><circle cx="27" cy="26" r="17" fill="none" stroke={light} strokeWidth="8"/><path d="m40 40 15 15" stroke={mid} strokeWidth="9" strokeLinecap="round"/></>
  };
  const aliases={message:'automacoes',chart:'sistemas',phone:'aplicativos',globe:'sites'};
  return <svg className={className} width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">{artwork[aliases[name]||name]||artwork.spark}</svg>;
}
