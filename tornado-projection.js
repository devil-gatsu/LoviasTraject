/* GBW v3.5.8 — experimental visual/solver tornado projection.
 * Only used on explicit HUD opt-in. Passive; never changes the game.
 * Three boundary traversals with 60-Hz quantization reconstructed from
 * confirmed Aduka T2 paths. For Aduka T2 only, pause vertical acceleration
 * inside zone. Other mobiles, simultaneous zones and despawn are
 * UNVALIDATED and must be treated as experimental.
 */
(() => {
 'use strict';
 if(globalThis.GBWTornadoProjection)return;
 const finite=Number.isFinite, Hz=60, EPS=1e-7;
 const snap=t=>Math.ceil(t*Hz-EPS)/Hz;
 function sample(points,t){
  if(!points?.length||!finite(t))return null;
  if(t<points[0].t-EPS||t>points[points.length-1].t+EPS)return null;
  for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i];
   if(t<=b.t+EPS){const v=Math.max(0,Math.min(1,(t-a.t)/(b.t-a.t||1)));
    return {t,x:a.x+(b.x-a.x)*v,y:a.y+(b.y-a.y)*v};}
  }
  return {...points[points.length-1]};
 }
 function crossing(points,boundary,dir,start){
  for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i];if(a.t<start-EPS&&b.t<start-EPS)continue;
   const v0=(a.x-boundary)*dir,v1=(b.x-boundary)*dir;
   if(v0<=EPS&&v1>=-EPS&&v1>v0+EPS){
    return a.t+(b.t-a.t)*Math.max(0,Math.min(1,-v0/(v1-v0)));
   }
  }
  return null;
 }
 function runOne(points,z,options){
  if(!Array.isArray(points)||points.length<3||!finite(z?.x)||!finite(z?.size)||z.size<=0)return {path:points,used:false};
  if(options?.armor){
   const half=z.size/4,lo=z.x-half,hi=z.x+half;
   const a=points[0],b=points[1],c=points[2],dt=b.t-a.t;
   if(dt>0&&Math.abs(c.t-b.t-dt)<1e-5){
    const ax=(c.x-2*b.x+a.x)/(dt*dt),ay=(c.y-2*b.y+a.y)/(dt*dt);
    let vx=(b.x-a.x)/dt-ax*dt/2,vy=(b.y-a.y)/dt-ay*dt/2,x=a.x,y=a.y;
    let pass=0,entered=false,done=false,dir=0,entryTime=null,exitTime=null;
    const out=[{...a}],h=1/60;
    for(let i=1;i<=Math.ceil((points.at(-1).t-a.t)/h);i++){
     const t=a.t+i*h;
     if(!entered&&!done&&x>=lo&&x<=hi&&Math.abs(vx)>0.01){entered=true;dir=Math.sign(vx);entryTime=t-h;}
     if(entered&&!done){
      x+=vx*h;y+=vy*h;
      if((vx>0&&x>=hi)||(vx<0&&x<=lo)){x=vx>0?hi:lo;pass++;if(pass===3){done=true;exitTime=t;}else vx=-vx;}
     }else{
      const nx=x+vx*h+ax*h*h/2;y+=vy*h+ay*h*h/2;vx+=ax*h;vy+=ay*h;
      if(!done&&((x<lo&&nx>=lo)||(x>hi&&nx<=hi))){x=x<lo?lo:hi;entered=true;dir=Math.sign(vx);entryTime=t;}else x=nx;
     }
     out.push({t,x,y});
    }
    if(entered)return {path:out,used:true,entry:entryTime,exit:exitTime,zone:{x:z.x,size:z.size}};
    return {path:points,used:false};
   }
  }
  const half=z.size/4,full=half*2;
  const vx=points[1].x-points[0].x,dir=Math.sign(vx);
  if(!dir||Math.abs(vx)<.01)return {path:points,used:false};
  const entry=z.x-dir*half,exit=z.x+dir*half;
  // A shot may be fired already INSIDE an active tornado. In that case
  // its current position is the first segment's origin; only the remaining
  // distance to the far boundary is traversed (do not invent an entry behind it).
  const entered=(points[0].x-entry)*dir;
  const beyondExit=(points[0].x-exit)*dir;
  const startsInside=entered>=-EPS&&beyondExit<=EPS;
  if(entered>=0&&!startsInside)return {path:points,used:false};
  const cross=startsInside?points[0].t:crossing(points,entry,dir,points[0].t);
  if(cross===null)return {path:points,used:false};
  const at=[snap(cross)];
  if(at[0]>points[points.length-1].t)return {path:points,used:false};
  // Native path shows three 53-unit sweeps at 9 frames each for size=106,
  // with exact boundary snaps at x=838.5 / 891.5 (Aduka F48).
  for(let k=0;k<3;k++){
   const origin=sample(points,at[k]);if(!origin){at.push(Infinity);continue;}
   // If launch is inside, the first remaining segment ends at the real
   // far edge; the next two passes still cover the whole tornado width.
   const target=startsInside&&k===0?exit:origin.x+dir*full;
   const next=crossing(points,target,dir,at[k]+EPS);
   if(next!==null)at.push(snap(next));
   else{
    // Later crossings can go beyond finite trajectory. Estimate only to
    // display the partial passage; do not fabricate terrain intersections.
    const last=points[points.length-1],prev=points[points.length-2];
    const speed=Math.abs((last.x-prev.x)/(last.t-prev.t));
    at.push(speed>1?at[k]+snap(full/speed):Infinity);
   }
  }
  // Native Aduka T2: durante os três cruzamentos, a aceleração vertical é
  // suspensa. O voo balístico recomeça na saída. Sem esta correção, a curva
  // horizontal se alinha, mas a descida diverge progressivamente.
  // Opt-in EXCLUSIVO do Aduka T2; outros móveis preservam o comportamento.
  let verticalGravity=0;
  if(options?.verticalHold&&finite(at[0])&&finite(at[3])&&at[3]>at[0]){
    const a=points[0],b=points[1],c=points[2];
    const h=b.t-a.t;
    if(h>1e-5&&Math.abs((c.t-b.t)-h)<1e-5){
      verticalGravity=(c.y-2*b.y+a.y)/(h*h);
    }
  }
  const stamp=points.map(p=>p.t).concat(at.filter(v=>finite(v)&&v>=points[0].t&&v<=points.at(-1).t));
  stamp.sort((a,b)=>a-b);
  const path=[];
  for(const t of stamp){
   if(path.length&&Math.abs(t-path.at(-1).t)<EPS)continue;
   const base=sample(points,t);if(!base)continue;
   let x=base.x;
   if(t>=at[0]-EPS){
    const k=t<at[1]-EPS?0:t<at[2]-EPS?1:t<at[3]-EPS?2:3;
    if(k===3){const anchor=sample(points,at[3]);if(anchor)x=exit+base.x-anchor.x;}
    else{
     const anchor=sample(points,at[k]);
     if(anchor)x=(k===0&&startsInside?points[0].x:(k%2?exit:entry))+
       (k%2?-1:1)*(base.x-anchor.x);
     // Clamp only the far edge, as observed at the native frame boundary.
     if(k%2===0)x=dir>0?Math.min(exit,x):Math.max(exit,x);
     else x=dir>0?Math.max(entry,x):Math.min(entry,x);
    }
   }
   let y=base.y;
   if(verticalGravity&&t>=at[0]-EPS){
     const active= Math.max(0,Math.min(t,at[3])-at[0]);
     const after= Math.max(0,t-at[3]);
     y -= verticalGravity*(.5*active*active+active*after);
   }
   path.push({...base,x,y});
  }
  return {path,used:true,entry:at[0],exit:at[3],zone:{x:z.x,size:z.size}};
 }
 function project(path,zones,options){
  const valid=(Array.isArray(zones)?zones:[]).filter(z=>z?.kind==='tornado'&&finite(z.x)&&finite(z.size)&&z.size>0&&z.size<=400).slice(0,8);
  if(!valid.length)return {path,used:false,count:0};
  const dir=Math.sign((path?.[1]?.x??0)-(path?.[0]?.x??0))||1;
  valid.sort((a,b)=>dir*(a.x-b.x));
  let pts=path,count=0;
  // Each zone acts on the path after the previous zone's displacement;
  // overlap and mid-flight despawn remain experimental.
  for(const z of valid){const r=runOne(pts,z,options);pts=r.path;if(r.used)count++;}
  return {path:pts,used:count>0,count};
 }
 globalThis.GBWTornadoProjection=Object.freeze({project});
})();
