import React,{useEffect,useRef} from 'react';

// The same original footage, indexed by scroll, without depending on mobile
// video playback, autoplay permissions, or decoding of paused video seeks.
const WIDTH=800, HEIGHT=450, COUNT=160, PER_SHEET=8, SHEETS=20;
const MAX_CACHE=5, MAX_PENDING=3;
const sheetURL=n=>`/circuito-frames/${String(n).padStart(2,'0')}.webp`;

export function MobileCircuit({backdrop}){
  const canvas=useRef(null);
  useEffect(()=>{
    const el=canvas.current, ctx=el?.getContext('2d',{alpha:false});
    if(!ctx)return;
    let stopped=false, frame=0, last=0, position=null, drawn=-1, desired=0, direction=1;
    const cache=new Map(), pending=new Map(), failures=new Map();
    const schedule=()=>{if(!stopped&&!frame)frame=requestAnimationFrame(render)};
    const indexOf=()=>Math.round(Math.min(1,Math.max(0,position??0))*(COUNT-1));
    const evict=()=>{
      while(cache.size>MAX_CACHE){
        const center=Math.floor(desired/PER_SHEET);
        const candidates=[...cache.keys()].filter(n=>n!==center).sort((a,b)=>Math.abs(b-center)-Math.abs(a-center));
        if(!candidates.length)break;
        cache.delete(candidates[0]);
      }
    };
    function request(n){
      if(n<0||n>=SHEETS||cache.has(n)||pending.has(n)||pending.size>=MAX_PENDING||failures.has(n))return;
      const img=new Image(); pending.set(n,img);
      img.onload=()=>{
        pending.delete(n);if(stopped)return;
        cache.set(n,img);evict();schedule();
      };
      img.onerror=()=>{
        pending.delete(n);if(stopped)return;
        failures.set(n,true);schedule();
      };
      img.src=sheetURL(n);
    }
    function draw(index){
      if(index===drawn)return;
      const sheet=cache.get(Math.floor(index/PER_SHEET));
      if(!sheet)return;
      const k=index%PER_SHEET;
      ctx.drawImage(sheet,k%4*WIDTH,Math.floor(k/4)*HEIGHT,WIDTH,HEIGHT,0,0,WIDTH,HEIGHT);
      drawn=index;
      el.classList.add('is-ready');
    }
    function render(now){
      frame=0;
      const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
      const target=Math.min(1,Math.max(0,window.scrollY/max));
      const dt=last?Math.min(64,now-last):16;last=now;
      if(position===null)position=target;
      else position+=(target-position)*(1-Math.exp(-dt/100));
      if(Math.abs(position-target)<.0006)position=target;
      backdrop.current?.style.setProperty('--journey',String(position));
      const targetIndex=Math.round(target*(COUNT-1));
      if(targetIndex!==desired)direction=targetIndex>desired?1:-1;
      desired=targetIndex;
      const index=indexOf(), group=Math.floor(index/PER_SHEET), targetGroup=Math.floor(desired/PER_SHEET);
      request(targetGroup);request(group);request(targetGroup+direction);request(group+direction);request(group-direction);
      draw(index);
      // On fast jumps, show the nearest available frame rather than wait for
      // all intermediate sheets. The next paint uses the exact scroll frame.
      if(drawn!==index&&!cache.has(group)){
        const closest=[...cache.keys()].sort((a,b)=>Math.abs(a-group)-Math.abs(b-group))[0];
        if(closest!==undefined)draw(Math.min((closest+1)*PER_SHEET-1,Math.max(closest*PER_SHEET,index)));
      }
      if(position!==target)schedule();
    }
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule,{passive:true});
    window.addEventListener('pageshow',schedule);
    const resize=typeof ResizeObserver==='undefined'?null:new ResizeObserver(schedule);resize?.observe(document.body);
    schedule();
    return()=>{
      stopped=true;if(frame)cancelAnimationFrame(frame);resize?.disconnect();
      window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);window.removeEventListener('pageshow',schedule);
      pending.forEach(img=>{img.onload=null;img.onerror=null});pending.clear();cache.clear();
      el.classList.remove('is-ready');
    };
  },[backdrop]);
  return <canvas ref={canvas} className="circuit-frames" width={WIDTH} height={HEIGHT} aria-hidden="true"/>;
}
