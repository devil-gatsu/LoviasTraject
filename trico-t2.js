/* GBW Trico T2: oscilação reconstruída de 3 disparos reais (2026-10-14).
 * 0 = parábola central; 1 e 2 = deslocamento circular oposto.
 * O sinal e a fase dependem do facing, conforme os dados do cliente.
 * 9 tiros com 3 projéteis conferidos (3 dir., 6 esq.).
 * Amplitude = min(45,90*t); rotação = 150 graus/s.
 * Os dados observados confirmam a geometria ponto a ponto, mas não o impacto
 * previsto, os eventos após colisão, ou outras revisões do servidor.
 * Sem escrita de dados no jogo, só matemática de overlay. */
(() => {
 'use strict';
 if(globalThis.GBWTricoT2)return;
 const cfg=Object.freeze({count:3, maxRadius:45, radiusSlope:90,
   degreesPerSecond:150, reference:'9 tiros reais, 3 direita/6 esquerda; fase/sentido nativos'});
 function expand(center, facing='right'){
   if(!Array.isArray(center)||center.length<2)return null;
   const paths=[[],[],[]], omega=cfg.degreesPerSecond*Math.PI/180;
   // Cliente original: right tem fases 0/pi e esquerda pi/2/3pi/2;
   // a reflexão pelo facing inverte X e o sentido angular da rotação.
   const left=facing==='left';
   for(const p of center){
     if(!Number.isFinite(p.t)||!Number.isFinite(p.x)||!Number.isFinite(p.y))continue;
     const t=Math.max(0,p.t),r=Math.min(cfg.maxRadius,cfg.radiusSlope*t);
     const dx=left?-r*Math.sin(omega*t):r*Math.cos(omega*t);
     const dy=left?-r*Math.cos(omega*t):r*Math.sin(omega*t);
     paths[0].push({t:p.t,x:p.x,y:p.y});
     paths[1].push({t:p.t,x:p.x+dx,y:p.y+dy});
     paths[2].push({t:p.t,x:p.x-dx,y:p.y-dy});
   }
   return paths.map((path,index)=>({index,delayMs:null,
     kind:index===0?'balistico-central':index===1?'onda-positiva':'onda-negativa',path}));
 }
 globalThis.GBWTricoT2=Object.freeze({expand,config:cfg});
})();
