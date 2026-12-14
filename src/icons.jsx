import React from 'react';
const paths = {
 arrow:'M5 12h14m-6-6 6 6-6 6', diagonal:'M7 17 17 7M7 7h10v10', chevron:'m6 9 6 6 6-6', check:'m5 12 4 4L19 6', menu:'M4 7h16M4 12h16M4 17h16', close:'m6 6 12 12M18 6 6 18',
 workflow:'M6 3h4v4H6zM14 17h4v4h-4zM8 7v6a4 4 0 0 0 4 4h2M14 3h4v4h-4zM16 7v3a3 3 0 0 1-3 3H8',
 layers:'m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5', phone:'M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm2 15h4',
 globe:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm-10-10h20M12 2a16 16 0 0 1 0 20 16 16 0 0 1 0-20Z', spark:'m12 2 2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7L12 2Z',
 chart:'M3 3v18h18M7 15l4-5 4 3 6-7', message:'M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2-4a8.5 8.5 0 1 1 15-4.5Z', code:'m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16',
 shield:'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-4-11 3 3 5-5', bolt:'m13 2-9 12h7l-1 8 10-12h-7l1-8Z', mail:'M3 5h18v14H3zM3 6l9 7 9-7', copy:'M8 8h13v13H8zM16 8V3H3v13h5', instagram:'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5h.01',
 clock:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-16v6l4 2', play:'m9 5 12 7-12 7V5Z', search:'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 5 5', home:'m3 10 9-7 9 7v11h-6v-7H9v7H3z', user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 9v-2a8 8 0 0 1 16 0v2', calendar:'M3 5h18v16H3zM7 2v6M17 2v6M3 10h18', box:'m3 7 9-5 9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5M12 12v10',
};
export function Icon({name,size=22,...props}) {return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}><path d={paths[name] || paths.spark}/></svg>}
