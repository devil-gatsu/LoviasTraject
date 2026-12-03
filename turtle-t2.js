/* Turtle T1/T2/SS physics: read-only observations + source metadata. */
(() => {
'use strict';
const PI=Math.PI,DEG=PI/180;
const SPLIT_T=2.1;
const WEAVE_HZ=1.6753151904410035,WEAVE_RADIUS=25;
const finite=Number.isFinite;
// Conserva integralmente a curva v3.4.7, já calibrada para 60°, vento 0-1.
const RESIDUAL=[[0.0,0.0],[-2.96,-1.6],[-5.88,-3.29],[-8.74,-5.06],[-11.54,-6.94],[-14.27,-8.91],[-16.92,-10.99],[-19.48,-13.18],[-21.94,-15.49],[-19.26,-13.81],[-12.21,-8.22],[-2.94,-0.05],[5.86,8.54],[11.74,15.19],[13.18,17.91],[9.95,15.69],[3.16,8.86],[-5.15,-0.95],[-12.66,-11.18],[-17.42,-18.99],[-18.47,-22.08],[-16.02,-19.35],[-11.29,-11.29],[-6.07,0.07],[-2.05,11.63],[-0.33,20.14],[-1.03,23.05],[-3.41,19.35],[-6.23,9.89],[-8.28,-2.82],[-8.9,-15.26],[-8.2,-23.98],[-7.02,-26.57],[-6.48,-22.38],[-7.49,-12.67],[-10.29,-0.27],[-14.26,11.33],[-18.1,18.93],[-20.32,20.56],[-19.79,15.98],[-16.22,6.65],[-10.39,-4.75],[-3.98,-15.09],[0.98,-21.71],[2.74,-23.16],[1.41,-20.64],[-0.12,-18.25],[-1.82,-15.99],[-3.67,-13.85],[-5.66,-11.83],[-7.78,-9.93],[-10.0,-8.15],[-12.31,-6.47],[-12.55,-6.59],[-12.79,-6.73],[-13.04,-6.86],[-13.29,-7.01],[-13.54,-7.15],[-13.79,-7.31],[-14.05,-7.46],[-14.3,-7.63],[-14.56,-7.8]];
const BASE_ANGLE=60;
const TEMPLATE_STEP=.05;
function legacyAtTime(t){
  if(t<=0)return [0,0];
  const idx=Math.floor(Math.min(t,3.05)/TEMPLATE_STEP+1e-6), k=Math.min(idx,RESIDUAL.length-2);
  const f=Math.max(0,Math.min(1,(Math.min(t,3.05)-k*TEMPLATE_STEP)/TEMPLATE_STEP));
  const a=RESIDUAL[k],b=RESIDUAL[k+1];
  const x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f;
  if(t<=3.05)return [x,y];
  // Fora da amostra, nenhuma curva foi observada. Manter último desvio,
  // sem fingir fase ou amplitude conhecida para tempos maiores.
  return [x,y];
}
function legacyRotate(v, worldAngle){
  const angle=(worldAngle-BASE_ANGLE)*DEG,c=Math.cos(angle),s=Math.sin(angle);
  return [v[0]*c+v[1]*s,-v[0]*s+v[1]*c];
}
function legacyExpand(base, angle, wind){
  if(!Array.isArray(base)||base.length<2)return null;
  const w=Number(wind?.power)||0;
  const precise=Number.isFinite(angle)&&Math.abs(angle-BASE_ANGLE)<=3&&w<=1;
  // A média móvel aproxima a deriva devida ao ajuste balístico; a diferença
  // alternada aproxima a oscilação antissimétrica das duas bolas.
  const paths=[[],[]];
  for(const p of base){
    const r=legacyAtTime(p.t);
    const i=Math.max(0,Math.min(RESIDUAL.length-1,Math.round(Math.min(p.t,3.05)/TEMPLATE_STEP)));
    let avg=[0,0],count=0;
    for(let j=Math.max(0,i-5);j<=Math.min(RESIDUAL.length-1,i+5);j++){
      avg[0]+=RESIDUAL[j][0];avg[1]+=RESIDUAL[j][1];count++;
    }
    avg=avg.map(q=>q/count);
    // Garantir origem comum, inclusive para a segunda bola estimada.
    const ramp=Math.max(0,Math.min(1,p.t/.25));
    avg=avg.map(q=>q*ramp);
    const wave=[r[0]-avg[0],r[1]-avg[1]];
    const a=legacyRotate(r,angle),b=legacyRotate([avg[0]-wave[0],avg[1]-wave[1]],angle);
    paths[0].push({t:p.t,x:p.x+a[0],y:p.y+a[1]});
    paths[1].push({t:p.t,x:p.x+b[0],y:p.y+b[1]});
  }
  return {paths:paths.map((path,index)=>({index,path,delayMs:0,stop:null,curvePartial:!precise})),
    accuracy:precise?'local-amostra':'extrapolado',
    warning:precise?'Turtle T2: primeira curva comparada com tiros reais; segunda trajetória ainda estimada.':
      'Turtle T2: oscilação extrapolada. Só há tiros de 60° efetivos com vento 0-1; vento forte/ângulo alto requerem nova coleta.'};
}

// At launch: native wave ramps to -25 over 400ms. Native normal wave
// follows cos() until t~2.2, then the observed final flight unwinds.
function offset(t){
  if(t<=0)return 0;
  if(t<.4)return -WEAVE_RADIUS*t/.4;
  if(t<=2.2)return -WEAVE_RADIUS*Math.cos(2*PI*WEAVE_HZ*(t-.4));
  if(t<=2.65)return -25+(t-2.2)*(22/.45);
  return -3;
}
function expand(base,angle,wind,motion){
 if(Number.isFinite(angle)&&Math.abs(angle-60)<=3&&(Number(wind?.power)||0)<=1) return legacyExpand(base,angle,wind);
 if(!Array.isArray(base)||base.length<2||![motion?.vx,motion?.vy,motion?.ax,motion?.ay].every(finite))return null;
 const paths=[[],[]];
 for(const p of base){
   const dx=motion.vx+motion.ax*p.t,dy=motion.vy+motion.ay*p.t;
   const norm=Math.hypot(dx,dy)||1;
   const wave=offset(p.t);
   const nx=-dy/norm,ny=dx/norm;
   paths[0].push({t:p.t,x:p.x+wave*nx,y:p.y+wave*ny});
   paths[1].push({t:p.t,x:p.x-wave*nx,y:p.y-wave*ny});
 }
 const obs=Number.isFinite(angle)&&Math.abs(angle-113)<2&&(wind?.power||0)<=14;
 return {paths:paths.map((path,index)=>({index,path,delayMs:0,stop:null,curvePartial:!obs})),
   accuracy:obs?'validado-parcialmente':'extrapolado',
   warning:obs?'Turtle T2: onda lateral reconstruída de 3 tiros (vento 0, 12 e 14); acerto ainda sujeito à física/terreno.':
   'Turtle T2: curva oscilante reconstruída; direção, vento ou distância fora das amostras validadas.'};
}
function splitSS(parent, motion, terrain, mapId, segmentClip){
 if(!Array.isArray(parent)||parent.length<2||![motion?.vx,motion?.vy,motion?.ax,motion?.ay].every(finite))return null;
 const launch=parent.find(q=>Math.abs(q.t-SPLIT_T)<.001);
 if(!launch)return null;
 // Scale (x=.5,y=1), spread 8° per child, six children from REA metadata.
 const vx=(motion.vx+motion.ax*SPLIT_T)*.5;
 const vy= motion.vy+motion.ay*SPLIT_T;
 const speed=Math.hypot(vx,vy);
 const baseAngle=Math.atan2(vy,vx);
 const paths=[];
 for(let i=0;i<6;i++){
   const rad=baseAngle+(i-2.5)*8*DEG;
   const sx=speed*Math.cos(rad),sy=speed*Math.sin(rad);
   const points=parent.map(q=>({...q}));
   for(let k=1;k<=50;k++){
      const t=k*.05;
      points.push({t:SPLIT_T+t,
         x:launch.x+sx*t+.5*motion.ax*t*t,
         y:launch.y+sy*t+.5*motion.ay*t*t});
   }
   const clipped=segmentClip?segmentClip(points,terrain,mapId):{pts:points,stop:null};
   paths.push({index:i,path:clipped.pts,stop:clipped.stop,delayMs:0,curvePartial:true});
 }
 return {paths,accuracy:'estimado-split',warning:
  'Turtle SS: divisão de 6 gotas após 2,1s, com perda de 50% da velocidade horizontal. Dispersão estimada de 8° por gota; apenas uma coleta de impactos.'};
}
globalThis.GBWTurtleT2=Object.freeze({expand,splitSS,offset,atTime:legacyAtTime,version:'observed-2026-10-15',ref:{angle:60,minPower:73,maxPower:75,maxWind:1,radius:25,hz:WEAVE_HZ,splitSec:SPLIT_T}});
})();
