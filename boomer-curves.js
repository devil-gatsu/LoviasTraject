/* GunBound World — Boomer T1/T2/SS — ajuste com trajetórias reais.
 * Alteração isolada do modelo Boomer. Sem comandos, mira automática, HP ou HUD.
 * Amostras: 5 tiros vento 0-9 + 4 tiros vento 22-25.
 * Vento forte à direita: resposta horizontal/vertical recalibrada.
 * Vento contrário forte: correção de curvatura experimental, um tiro apenas.
 */
(() => {
'use strict';
const DEG=Math.PI/180, STEP=.05;
const finite=Number.isFinite;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// Parâmetros efetivos ajustados aos caminhos reais (não à estimativa
// "gravity=392" dos metadados). A unidade é a do tempo amostrado no JSON.
const REFERENCE=Object.freeze({
 speedRatio:7.1930, gravity:191.145, windScale:3.2655,
 curveStrength:0.10, angleCorrection:1.09, ssAngleCorrection:0.66
});
// Correção específica do Boomer para ventos altos, sem tocar em tiros de outros móveis.
// Vento fraco (<=9) mantém os valores da versão anterior integralmente.
const HIGH_WIND_SCALE=3.87255668;
const HEADWIND=Object.freeze({curve:10.9232,angularFreq:1.6499,vertical:3.8162,angleDeg:-1.1319});
// Calibração LOCAL: 9 trajetórias reais, convertidas em resíduos relativos
// ao modelo 3.5.3. Sem identificação de jogadores/partidas nem coordenadas absolutas.
// Só ativa correções PERTO de um caso medido; longe dele mantém 3.5.3.
const OBSERVED=[["shot2",51,135,2,299,[[0,0,0],[0.1,0.4,-1.5],[0.2,1.8,-3.1],[0.3,3.1,-4.5],[0.4,4.5,-6],[0.5,4.8,-7.4],[0.6,6,-8.8],[0.7,7.2,-10.2],[0.8,8.4,-11.5],[0.9,8.6,-12.8],[1,9.7,-14],[1.1,10.8,-15.3],[1.2,11.9,-17.5],[1.3,11.9,-18.7],[1.4,12.9,-19.8],[1.5,13.9,-21.9],[1.55,13.9,-22.2],[1.6,14.9,-23],[1.7,14.8,-25.1],[1.8,15.6,-26.1],[1.9,16.5,-28.1],[2,17.3,-29.1],[2.05,17.2,-30.3],[2.1,17.1,-31],[2.2,17.8,-32.9],[2.3,18.5,-34.8],[2.4,19.2,-36.7],[2.5,18.9,-37.5],[2.6,19.5,-39.3],[2.6867,19.7,-41.4]]],["ss",55,120,2,299,[[0,0,0],[0.1,0.2,-1],[0.2,1.3,-1.9],[0.3,2.4,-2.8],[0.4,3.4,-3.6],[0.5,3.5,-4.5],[0.6,4.5,-5.2],[0.7,5.4,-6],[0.8,6.4,-7.7],[0.9,6.3,-8.5],[1,7.2,-9.1],[1.1,8,-9.8],[1.1833,8.8,-11],[1.5167,15.5,-25.3],[1.54,23.3,-27.4],[2.04,26.5,-26.7],[2.35,140.1,-61.2],[2.6833,146.7,-119.2],[2.7333,146.7,-131.1],[2.8333,148.2,-153],[2.9333,149.6,-176],[3.0333,151,-198.8],[3.1333,152.3,-220.7],[3.2333,153.7,-243.5],[3.3333,155,-266.3],[3.4333,156.2,-289.1],[3.5333,157.4,-310.8],[3.6333,158.6,-333.5],[3.7333,159.8,-356.2],[3.8333,160.9,-378.8],[3.9333,162,-401.4],[4.0333,163.1,-424],[4.1333,164.1,-447.5],[4.2333,165.1,-470],[4.3333,166,-492.5],[4.4333,167,-515],[4.5333,167.8,-538.4],[4.6333,168.7,-560.8],[4.7333,169.5,-583.2],[4.8333,170.3,-606.5],[4.9333,171.1,-628.8],[5.0333,171.8,-652.1],[5.1333,172.5,-675.3],[5.2333,173.2,-697.5],[5.3333,173.8,-720.7],[5.4071,170.1,-728.7]]],["shot2",62,112,3,299,[[0,0,0],[0.1,2.5,0],[0.2,6.9,1.1],[0.3,13.3,4.1],[0.4,21.6,9.1],[0.5,31.9,15.2],[0.6,44.1,23.2],[0.7,57.3,32.2],[0.8,73.4,43.3],[0.9,91.5,56.3],[1,111.5,71.4],[1.1,133.5,89.4],[1.2,155.5,107.5],[1.3,177.4,126.6],[1.4,202.2,145.6],[1.5,227,165.7],[1.55,240.4,176],[1.6,253.8,186.7],[1.7,282.5,207.8],[1.8,313.1,230.9],[1.9,344.8,253.9],[2,378.3,278],[2.05,395.6,290.3],[2.1,412.8,303.1],[2.2,449.3,329.1],[2.3,487.7,355.2],[2.4,528.1,383.3],[2.425,543.8,398.7]]],["shot2",83,99,11,255,[[0,0,0],[0.1,0.5,-0.4],[0.2,2.1,-1],[0.3,3.8,-0.9],[0.4,5.6,-1.1],[0.5,6.6,-0.5],[0.6,8.6,-1.3],[0.7,9.7,-1.3],[0.8,10.9,-0.5],[0.9,13.3,-0.1],[1,14.7,0.1],[1.1,16.2,0],[1.2,17.8,-0.4],[1.3,19.6,0],[1.4,21.4,1.1],[1.5,23.4,0.9],[1.55,24.4,0.9],[1.6,24.4,1.4],[1.7,26.5,1.6],[1.8,28.8,2.6],[1.9,30.2,3.3],[2,32.6,3.7],[2.05,32.9,4.1],[2.1,34.2,3.8],[2.2,35.8,4.7],[2.3,37.6,5.3],[2.4,39.5,5.6],[2.5,41.4,6.6],[2.6,43.5,7.3],[2.7,45.7,7.8],[2.8,47.9,8.9],[2.9,50.3,9.8],[3,51.7,10.4],[3.1,54.3,11.7],[3.2,55.9,12.8],[3.3,58.6,13.5],[3.4,60.5,14],[3.5,62.4,15.2],[3.6,64.4,16.2],[3.7,67.5,17.8],[3.8,69.7,19.2],[3.9,71,20.4],[4,73.3,21.2],[4.1,75.8,22.8],[4.2,78.4,24.1],[4.3,80.1,25.1],[4.4,82.8,26.9],[4.5,84.7,28.3],[4.6,87.7,29.5],[4.7,89.7,30.5],[4.8,91.9,32.1],[4.9,94.1,34.5],[5,97.4,35.6],[5.1,99.9,37.5],[5.11,97.8,47.4]]],["shot2",100,76,13,253,[[0,0,0],[0.1,-1,0.9],[0.2,-3.9,4.5],[0.3,-7.6,9.8],[0.4,-14.2,16.6],[0.5,-22.7,25.2],[0.6,-33,35.4],[0.7,-45.2,47.2],[0.8,-58.2,79.7],[0.9,-71.2,131.8],[1,-82,183.6],[1.1,-90.6,238],[1.2,-98.1,292.1],[1.3,-103.5,347.8],[1.4,-106.8,405.2],[1.5,-108.9,463.2],[1.55,-108.9,492.3],[1.6,-108.9,521.9],[1.7,-106.7,583.2],[1.8,-103.5,644.2],[1.9,-98,706.8],[2,-90.5,771],[2.05,-86.2,803.3],[2.1,-81.8,836],[2.2,-71,901.5],[2.3,-58.1,969.7],[2.4,-44,1037.6],[2.4283,-34.4,1066]]],["shot2",76,76,24,109,[[0,0,0],[0.1,-1.4,0.6],[0.2,-4.3,4.2],[0.3,-8.8,8.6],[0.4,-14.7,13.9],[0.5,-23.2,22.2],[0.6,-33.2,31.3],[0.7,-44.8,43.3],[0.8,-58,71.3],[0.9,-70.9,115.1],[1,-84.4,158.9],[1.1,-98.6,202.5],[1.2,-113.6,246.1],[1.3,-130.3,290.6],[1.4,-147.8,334.9],[1.5,-167.1,380.2],[1.55,-177.7,403.4],[1.6,-187.3,425.3],[1.7,-209.3,471.4],[1.8,-232.1,517.4],[1.9,-256.9,564.2],[2,-282.5,611],[2.05,-295.8,634.5],[2.1,-310,657.7],[2.2,-338.4,706.3],[2.3,-368.6,753.7],[2.4,-399.7,802.1],[2.5,-432.6,851.4],[2.6,-467.3,900.6],[2.7,-502.7,950.7],[2.8,-539.9,1000.7],[2.9,-577.8,1051.6],[2.9333,-598.2,1075.2]]],["ss",49,103,13,157,[[0,0,0],[0.1,0.5,-0.6],[0.2,0.5,-2],[0.3,1.9,-2.1],[0.4,2.8,-2.9],[0.5,3,-3.4],[0.6,3.7,-4.7],[0.7,4.9,-4.8],[0.8,5.4,-5.5],[0.9,5.4,-6],[1,6.8,-7.3],[1.1,6.7,-8.2],[1.2,8,-8.9],[1.3,8.7,-9.4],[1.4,8.8,-10.6],[1.5,9.4,-11.5],[1.54,8.5,-12.2],[2.04,10.9,-10.9],[2.05,9.8,-11.6],[2.1,10.3,-12.1],[2.2,10.7,-12.5],[2.3,11.6,-13.6],[2.4,11.8,-14.4],[2.5,12.5,-16],[2.6,12.6,-16.3],[2.7,13.1,-17.3],[2.8,14,-18],[2.9,14.4,-19.5],[3,15.2,-19.7],[3.1,15.4,-20.6],[3.2,16,-22.2],[3.3,16.1,-22.6],[3.4,16.6,-23.7],[3.5,17.6,-24.5],[3.6,17.9,-26],[3.7,17.7,-26.3],[3.8,18,-27.2],[3.9,18.6,-28.9],[4,18.7,-29.3],[4.1,19.2,-30.5],[4.2,20.2,-31.3],[4.3,20.6,-32.9],[4.4,20.4,-33.3],[4.5,20.7,-34.3],[4.5111,20.5,-35.2]]],["shot2",76,87,12,160,[[0,0,0],[0.1,-0.6,0.8],[0.2,-2.8,27.7],[0.3,-5.7,78.9],[0.4,-10.1,130.4],[0.5,-17.1,183.1],[0.6,-24.7,236],[0.7,-33.9,289.1],[0.8,-44.7,343.5],[0.9,-57.1,399.1],[1,-70.1,454.9],[1.05,-84.6,490.6]]],["shot1",41,126,15,164,[[0,0,0],[0.1,0.1,-1.4],[0.2,1.6,-2.5],[0.3,2.8,-4.4],[0.4,3.4,-5],[0.5,4.6,-6.4],[0.6,5.3,-7.6],[0.7,6.6,-8.6],[0.8,7.4,-10.3],[0.9,8.7,-11.7],[1,9.5,-13],[1.1,9.9,-13.9],[1.2,10.8,-14.7],[1.3,12.2,-16.2],[1.4,13.2,-17.5],[1.5,13.7,-18.5],[1.55,13.6,-19.1],[1.6,14.7,-20.2],[1.7,15.3,-21.8],[1.8,16.3,-23],[1.9,17,-24.1],[2,18.1,-25.8],[2.05,18.4,-25.9],[2.1,18.8,-26.4],[2.2,19,-27.6],[2.3,19.7,-29.7],[2.4,20,-30.4],[2.5,20.8,-32],[2.75,29.5,-41.3],[2.77,41.7,-42.5]]]];
const obsVector=a=>windVector({power:a[3],angleDeg:a[4]});
const angleGap=(a,b)=>Math.abs(((a-b+540)%360)-180);
function localAnchors(o){
  if(!Array.isArray(o.anchorBank))return [];
  const v=windVector(o.wind), matches=[];
  for(const a of o.anchorBank){
    if(a[0]!==o.shot)continue;
    const da=angleGap(Number(o.worldAngle),a[2])/6;
    const dw=obsVector(a),dv=Math.hypot(v.wx-dw.wx,v.wy-dw.wy)/5;
    const dp=Math.abs(Number(o.power)-a[1])/12;
    if(da>=1||dv>=1||dp>=1)continue;
    const w=(1-da*da)**2*(1-dv*dv)**2*(1-dp*dp)**2;
    if(w>0.0001)matches.push({data:a,weight:w});
  }
  return matches.sort((a,b)=>b.weight-a.weight).slice(0,2);
}
function residualAt(knots,t){
  if(!knots?.length||t<=0)return [0,0];
  let lo=0,hi=knots.length-1;
  while(lo+1<hi){const mid=(lo+hi)>>1;if(knots[mid][0]<t)lo=mid;else hi=mid;}
  const a=knots[lo],b=knots[hi];
  if(t<=b[0]&&b[0]>a[0]){const r=(t-a[0])/(b[0]-a[0]);return [a[1]+(b[1]-a[1])*r,a[2]+(b[2]-a[2])*r];}
  const last=knots[hi];
  if(t<=last[0])return [last[1],last[2]];
  // Os dados param no primeiro impacto: não extrapolar a correção indefinidamente.
  const fade=clamp(1-(t-last[0])/.35,0,1);
  return [last[1]*fade,last[2]*fade];
}
function applyLocalCorrection(pts,matches){
  if(!matches.length)return {strength:0,count:0};
  // A soma fica no máximo em 1, sem somar duas correções inteiras.
  const norm=Math.max(1,matches.reduce((s,m)=>s+m.weight,0));
  for(const pt of pts){
    let dx=0,dy=0;
    for(const m of matches){
      const r=residualAt(m.data[5],pt.t);
      dx+=r[0]*m.weight;dy+=r[1]*m.weight;
    }
    pt.x+=dx/norm;pt.y+=dy/norm;
  }
  return {strength:Math.min(1,matches.reduce((s,m)=>s+m.weight,0)),count:matches.length};
}
const isValidPath=s=>Array.isArray(s)&&s.length>=18&&s.every(p=>Array.isArray(p)&&p.length>=3&&p.slice(0,3).every(finite));
const getPath=s=>isValidPath(s?.projectiles?.[0]?.path)?s.projectiles[0].path:(isValidPath(s?.path)?s.path:null);
const windVector=wind=>{
 const p=clamp(Number(wind?.power)||0,0,50),r=(Number(wind?.angleDeg)||0)*DEG;
 return {wx:p*Math.cos(r),wy:-p*Math.sin(r),power:p};
};
function effectiveTime(t,ss){
 return ss?Math.min(t,1.54)+Math.max(0,t-2.04):t;
}
// Integração midpoint (50ms). Componente perpendicular calibrada pequena:
// os tiros observados NÃO suportam a antiga constante arbitrária 12.
function forecast(o){
 const power=Number(o.power), ratio=Number(o.speedRatio), launch=o.launch;
 const correction=o.shot==='ss'?Number(o.ssAngleCorrection??REFERENCE.ssAngleCorrection):
    Number(o.angleCorrection??REFERENCE.angleCorrection);
 const wind=windVector(o.wind),ss=o.shot==='ss',maxFlight=6.5;
 const theta0=(Number(o.worldAngle)+correction)*DEG;
 // Somente o vento forte contrário com projeção horizontal relevante
 // apresenta curvatura de retorno observada. Um registro: experimental.
 const sign=Math.sign(Math.cos(theta0))||1;
 const head=Math.max(0,-wind.wx*sign);
 const headBlend=clamp((wind.power-12)/8,0,1)*clamp((head-6)/8,0,1);
 const correctedAngle=correction+(HEADWIND.angleDeg-correction)*headBlend;
 const theta=(Number(o.worldAngle)+correctedAngle)*DEG;
 const speed=ratio*power, vx0=speed*Math.cos(theta),vy0=-speed*Math.sin(theta);
 const g=Number(o.gravity??REFERENCE.gravity);
 const windScale0=Number(o.windScale??REFERENCE.windScale);
 const windScale=windScale0+(HIGH_WIND_SCALE-windScale0)*clamp((wind.power-9)/9,0,1);
 const curve=Number(o.curveStrength??REFERENCE.curveStrength);
 if(![power,ratio,theta,vx0,vy0,launch?.x,launch?.y,g,windScale,curve].every(finite))return null;
 let x=launch.x,y=launch.y,vx=vx0,vy=vy0,stop=null;
 const w=finite(o.mapWidth)?o.mapWidth:1800,h=finite(o.mapHeight)?o.mapHeight:1800;
 const pts=[{t:0,x,y}];
 function accel(vx,vy){
   const dot=(wind.wx*vx+wind.wy*vy)/Math.max(1,vx*vx+vy*vy);
   return {x:windScale*wind.wx+curve*(wind.wx-dot*vx),
           y:g+windScale*wind.wy+curve*(wind.wy-dot*vy)};
 }
 for(let i=1;i<=Math.ceil((maxFlight+(ss?.5:0))/STEP);i++){
   const t=i*STEP,prev=(i-1)*STEP;
   const dt=Math.max(0,effectiveTime(t,ss)-effectiveTime(prev,ss));
   if(dt>1e-9){
     const a=accel(vx,vy),vxMid=vx+a.x*dt*.5,vyMid=vy+a.y*dt*.5;
     const m=accel(vxMid,vyMid);
     x+=vxMid*dt;y+=vyMid*dt;vx+=m.x*dt;vy+=m.y*dt;
     if(headBlend>0){
       const f=HEADWIND.angularFreq,prevTau=effectiveTime(prev,ss),tau=effectiveTime(t,ss);
       // Curvatura não parabólica observada sob vento contrário: rotação
       // gradual que também permite reversão; não altera a velocidade inicial.
       x+=Math.sign(wind.wx)*headBlend*head*HEADWIND.curve*
         (Math.cos(f*prevTau)-Math.cos(f*tau))/(f*f);
       y+=headBlend*head*HEADWIND.vertical*(tau*tau-prevTau*prevTau)*.5;
     }
   }
   pts.push({t:+t.toFixed(4),x,y});
   if(x< -100||x>w+100){stop='bounds-x';break;}
   if(y>h+250){stop='below-map';break;}
 }
 const local=applyLocalCorrection(pts,localAnchors(o));
 return {pts,stop,wind,ssPaused:ss,local};
}
// Preserva coeficientes medidos até termos variedade suficiente para um
// ajuste vivo estável (vento em ambos sentidos, ângulos diversos).
// Nunca ajustar com apenas os 3 primeiros pontos: quantização cria
// acelerações falsas de até ~400 ou 800 unidades/s².
function calibrate(live){
 const shots=(Array.isArray(live)?live:[]).filter(s=>
   String(s?.mobile||'').toLowerCase()==='boomer'&&
   ['shot1','shot2','ss'].includes(s?.shot)&&
   finite(s.power)&&s.power>=8&&s.power<=100&&
   finite(s.worldAngle)&&finite(s.wind?.power)&&getPath(s));
 const unique=new Map();
 for(const s of shots.slice(-40)){
   const path=getPath(s);
   if(path[0][0]>.01||path.at(-1)[0]<.8)continue;
   const key=[s.shot,s.power,s.worldAngle,s.wind.power,s.wind.angleDeg,path[0][1],path[0][2],path.length].join('|');
   unique.set(key,s);
 }
 const samples=Array.from(unique.values()).slice(-24);
 const winds=samples.map(s=>Number(s.wind.power));
 const maxObservedWind=winds.length?Math.max(...winds):0;
 const minObservedWind=winds.length?Math.min(...winds):0;
 const windy=samples.filter(s=>s.wind.power>=3);
 // Sem dados em direções distintas, os parâmetros empíricos da versão atual
 // devem ficar fixos. É preferível não "aprender" um viés de poucos tiros.
 // As amostras externas são usadas para avaliar cobertura, não para assumir
 // que um tiro medido em determinado vento serve para todos os ventos/ângulos.
 return {...REFERENCE,anchorBank:OBSERVED,observations:samples.length,windObservations:windy.length,
   minObservedWind,maxObservedWind,calibrated:samples.length>=4};
}
function predict({power,worldAngle,launch,wind,shot,mapWidth,mapHeight,fit,fullVolley=true}){
 const params=fit||calibrate([]);
 const base=forecast({power,worldAngle,launch,wind,shot,mapWidth,mapHeight,...params});
 if(!base)return null;
 const paths=shot==='shot2'?(fullVolley?[0,100,200,300]:[0]).map((ms,index)=>({index,
   path:base.pts.map(p=>({...p,t:+(p.t+ms/1000).toFixed(4)})),stop:base.stop,
   delayMs:ms,curvePartial:true})):
   [{index:0,path:base.pts,stop:base.stop,delayMs:0,curvePartial:true}];
 const pWind=Number(wind?.power)||0;
 const w=windVector(wind);
 const wdir=Math.sign(Math.cos((Number(worldAngle)||0)*DEG))||1;
 const headStrong=pWind>=15&&Math.max(0,-w.wx*wdir)>=10;
 const warning=headStrong?
   'Boomer: retorno sob vento contrário forte ajustado a UM tiro real; trajetória/força EXPERIMENTAIS.':
   pWind>25?
   `Boomer: vento ${pWind} acima das amostras (máximo 25); força/curvatura EXPERIMENTAIS.`:
   pWind>=18?
   'Boomer: vento forte ajustado com 3 tiros a favor (ângulos 73°/87°); outros ângulos/direções EXPERIMENTAIS.':
   pWind>9?
   'Boomer: vento intermediário 10–17, interpolação entre calibrações; precisão EXPERIMENTAL.':
   'Boomer: vento 0–9 preservado; curvatura de retorno não validada nesta faixa.';
 const local=base.local||{strength:0,count:0};
 const notice=local.strength>.75?
   'Boomer: previsão próxima de tiro real registrado; ainda experimental fora da condição medida.':
   local.strength>.12?
   'Boomer: correção local parcial por trajetória medida; direção/vento/força diferentes mantêm incerteza.':
   'Boomer: sem amostra bastante próxima deste ângulo + vetor de vento + força; previsão experimental.';
 return {paths,pts:base.pts,stop:base.stop,fit:params,
   warning:notice+' '+warning,local};
}
globalThis.GBWBoomer=Object.freeze({predict,calibrate,forecast,version:'boomer-calibracao-local-2026-10-15'});
})();
