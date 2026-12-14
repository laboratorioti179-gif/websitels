import React,{useEffect,useRef,useState} from 'react';
import {MobileCircuit} from './MobileCircuit.jsx';
const mobileQuery='(max-width: 850px), (hover: none) and (pointer: coarse)';

// Keep the video paused: document scroll drives the camera in both directions.
const source='/circuito-robo.mp4';
const poster='/circuito-robo-poster.webp';
export function CircuitBackground({paused=false}){
  const root=useRef(null),video=useRef(null);
  const [ready,setReady]=useState(false),[failed,setFailed]=useState(false),[reduced,setReduced]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [mobile,setMobile]=useState(()=>window.matchMedia(mobileQuery).matches);
  useEffect(()=>{
    const media=window.matchMedia(mobileQuery);const change=()=>setMobile(media.matches);change();
    if(media.addEventListener)media.addEventListener('change',change);else media.addListener(change);
    return()=>{if(media.removeEventListener)media.removeEventListener('change',change);else media.removeListener(change)};
  },[]);
  useEffect(()=>{
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');
    const change=()=>setReduced(media.matches);change();if(media.addEventListener)media.addEventListener('change',change);else media.addListener(change);
    return()=>{if(media.removeEventListener)media.removeEventListener('change',change);else media.removeListener(change)};
  },[]);
  useEffect(()=>{
    const el=video.current, backdrop=root.current;
    if(mobile||paused||reduced){if(paused||reduced)backdrop?.style.setProperty('--journey','0');return;}
    let frame=0,last=0,lastSeek=-Infinity,position=null;
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(render)};
    function render(now){
      frame=0;
      const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
      const target=(reduced||paused)?0:Math.min(1,Math.max(0,window.scrollY/max));
      const dt=last?Math.min(50,now-last):16;last=now;
      if(position===null||reduced||paused)position=target;
      else position+=(target-position)*(1-Math.exp(-dt/110));
      if(Math.abs(position-target)<.0006)position=target;
      backdrop?.style.setProperty('--journey',String(position));
      if(reduced||paused)return;
      if(position!==target)schedule();
      if(!el||!Number.isFinite(el.duration)||el.duration<=0)return;
      const end=Math.max(0,el.duration-1/24);
      const wanted=position*end;
      if(el.seeking)return; // the seeked event schedules the most recent scroll position
      if(Math.abs(el.currentTime-wanted)>1/30){
        if(now-lastSeek<1000/24){schedule();return;}
        try{lastSeek=now;el.currentTime=wanted;}catch{/* poster remains available */}
      }
    }
    window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
    el?.addEventListener('loadedmetadata',schedule);el?.addEventListener('seeked',schedule);
    const resize=typeof ResizeObserver==='undefined'?null:new ResizeObserver(schedule);resize?.observe(document.body);
    schedule();return()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);el?.removeEventListener('loadedmetadata',schedule);el?.removeEventListener('seeked',schedule);resize?.disconnect();if(frame)cancelAnimationFrame(frame)};
  },[failed,reduced,paused,mobile]);
  return <div className={`circuit-background ${!mobile&&ready&&!failed&&!reduced&&!paused?'has-video':''}`} ref={root} aria-hidden="true">
    <div className="circuit-fallback"/>
    {mobile&&!reduced&&!paused&&<MobileCircuit backdrop={root}/>}
    {!mobile&&!failed&&!reduced&&!paused&&<video ref={video} src={source} poster={poster} muted playsInline preload="auto" tabIndex={-1} disablePictureInPicture onLoadedData={()=>setReady(true)} onError={()=>{setFailed(true);setReady(false)}}/>}
    <div className="circuit-shade"/>
  </div>
}
