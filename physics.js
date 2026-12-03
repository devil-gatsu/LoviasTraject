/* GBW Physics v2 - offline-derived, provisional. Never modifies game data. */
(() => {
  'use strict';
  const samples = (typeof GBW_REFERENCE_SHOTS !== 'undefined' ? GBW_REFERENCE_SHOTS : []);
  const DEG = Math.PI / 180;
  const numeric = (x, fallback=0) => Number.isFinite(Number(x)) ? Number(x) : fallback;
  const clip = (v, lo, hi) => Math.min(hi,Math.max(lo,v));
  // Trico T1/T2/SS: movimento do projétil central medido em disparos
  // anteriores e nos novos diagnósticos. As componentes da velocidade
  // inicial não são uma simples magnitude rotacionada: há impulso vertical
  // de ~10 un/s e uma pequena influência instantânea do vento.
  function predictTrico({shot,angle,power,wind,facing,realAngle,worldAngle}) {
    if (shot!=='shot1' && shot!=='shot2') return {ok:false,reason:'Tiro Trico desconhecido.'};
    const wp=clip(numeric(wind?.power),0,50),wa=numeric(wind?.angleDeg)*DEG;
    const wx=wp*Math.cos(wa),wy=wp*Math.sin(wa);
    const reliableWorld=Number.isFinite(worldAngle);
    const correction=facing==='left'?-0.35:0.50;
    const local=clip(angle+(realAngle?0:Math.abs(correction)),.5,89.8);
    const heading=(reliableWorld?worldAngle:(facing==='left'?180-local:local))*DEG;
    const wxLaunch=0.08*wx,wyLaunch=0.10*wy;
    // O T2 com direção mundial <=85° já tinha referência própria de
    // ângulos baixos e médios. Conservá-lo sem misturar os novos ajustes,
    // que se mostraram mais consistentes nos tiros verticais/de retorno.
    const nativeModel=shot!=='shot2'||heading/DEG>85;
    const oldSpeed=8.6432*power+6.847;
    const oldHeading=heading+correction*DEG;
    const vx=nativeModel?8.6*power*Math.cos(heading)-wxLaunch:
      oldSpeed*Math.cos(oldHeading);
    const vy=nativeModel?-8.6*power*Math.sin(heading)-10+wyLaunch:
      -oldSpeed*Math.sin(oldHeading);
    const ax=nativeModel?3.3*wx:3.74*wx-0.16;
    const ay=nativeModel?392-3.8*wy:391.49-3.87*wy;
    const points=[];
    for(let k=0;k<=90;k++){
      const t=k*.05;
      points.push({t,x:vx*t+.5*ax*t*t,y:vy*t+.5*ay*t*t});
      if(t>.3&&points.at(-1).y>450)break;
    }
    return {ok:true,shot,power,angle,angleBias:reliableWorld||realAngle?0:Math.abs(correction),
      worldCorrectionDeg:0,calibratedWorld:reliableWorld,
      speedRatio:Math.hypot(vx,vy)/power,nearestAngleDistance:0,
      provisional:true,warning:nativeModel?'Trico: velocidade inicial ajustada por trajetórias reais; impactos/SS ainda requerem testes.':
        'Trico T2: calibração anterior de ângulos baixos preservada.',
      vx,vy,ax,ay,points,referenceCount:17,
      referenceIds:['trico-anteriores','trico-2026-10-16']};
  }
  function predict({shot='shot1', mobile='', angle=45, realAngle=false, power=45, wind={power:0,angleDeg:0}, facing='left',worldAngle=null,group='auto', excludeId='', live=[]}) {
    if (!['shot1','shot2'].includes(shot)) return {ok:false,reason:'SS e tiros especiais não estão calibrados.'};
    angle=clip(numeric(angle,45),0,90);power=clip(numeric(power,45),1,100);
    if(String(mobile||'').toLowerCase()==='trico')
      return predictTrico({shot,angle,power,wind,facing,realAngle,worldAngle});
    const wx=clip(numeric(wind?.power),0,50)*Math.cos(numeric(wind?.angleDeg)*DEG);
    const wy=clip(numeric(wind?.power),0,50)*Math.sin(numeric(wind?.angleDeg)*DEG);
    const isTricoT2=shot==='shot2'&&String(mobile||'').toLowerCase()==='trico';
    // T2 usa referências próprias do Trico. Nunca misturar amostras T2 de outro móvel.
    const local=live.filter(s=>s.shot===shot && s.power>0 && s.fit &&
      (!isTricoT2||String(s.mobile||'').toLowerCase()==='trico'));
    const archived=isTricoT2&&Array.isArray(globalThis.GBW_TRICO_T2_CALIBRATION)?globalThis.GBW_TRICO_T2_CALIBRATION:[];
    const pool=group==='LIVE'?local:(group==='auto'&&(local.length||archived.length)?[...local,...archived]:[...samples,...live]);
    const candidates=pool.filter(s=>s.id!==excludeId && s.shot===shot && s.power>0 && (!group||group==='auto'||group==='LIVE'||s.group===group) && s.fit);
    if(!candidates.length) return {ok:false,reason:'Nenhuma amostra disponível para esse tiro/grupo.'};
    const ranked = candidates.map(s=>({s, diff:Math.abs(angle-s.angle),wdiff:Math.abs(wx-s.wind.power*Math.cos(s.wind.angleDeg*DEG))+Math.abs(wy-s.wind.power*Math.sin(s.wind.angleDeg*DEG))}))
      .sort((a,b)=>(a.diff+.07*a.wdiff)-(b.diff+.07*b.wdiff)).slice(0,4);
    let weight=0,angleBias=0,speedRatio=0,near=999;
    for(const v of ranked){
      const s=v.s;
      const w=1/Math.pow(1+v.diff/8+v.wdiff/28,1.7) * (s.group==='LIVE'?2:1);
      const norm=Math.hypot(s.fit.vx0,s.fit.vy0);
      const elevation=Math.atan2(-s.fit.vy0,Math.abs(s.fit.vx0))/DEG;
      const bias=clip(elevation-s.angle,-45,60);
      angleBias+=w*bias;speedRatio+=w*norm/s.power;weight+=w;near=Math.min(near,v.diff);
    }
    if(weight<=0) return {ok:false,reason:'Amostras não numéricas.'};
    angleBias/=weight;speedRatio/=weight;
    const rad=clip(angle+(realAngle?0:angleBias),1,89.8)*DEG;
    const speed=speedRatio*power;
    const faceSign=facing==='right'?1:-1;
    const vx=faceSign*speed*Math.cos(rad),vy=-speed*Math.sin(rad);
    // Regressions on observed acceleration for primary projectile. Not universal game physics.
    // Nos 3 T2 do Trico, o projétil 0 segue a mesma família de
    // aceleração do T1; o ajuste antigo vinha de uma das ondas.
    const centralBallistic=shot==='shot1'||isTricoT2;
    const ax=centralBallistic?0.1+3.83*wx:9.08+3.61*wx+0.17*wy;
    const ay=centralBallistic?390-4.2*wy:420.45-0.74*wx-3.73*wy;
    const points=[];
    for(let k=0;k<=90;k++){
      const t=k*.05;
      const x=vx*t+.5*ax*t*t, y=vy*t+.5*ay*t*t;
      points.push({t,x,y});
      if(t>.3&&y>450)break;
    }
    return {ok:true,shot,power,angle,angleBias:realAngle?0:+angleBias.toFixed(1),speedRatio:+speedRatio.toFixed(2),nearestAngleDistance:near,
      provisional:true,warning:near>14?'Poucas referências para esse ângulo.':'A previsão ainda exige validação visual.',
      vx,vy,ax,ay, points,referenceCount:candidates.length,referenceIds:ranked.map(r=>r.s.id)};
  }
  // Para trajetórias especiais com oscilação (Trico T2), não ajustar
  // v0/a pelos primeiros 3 pontos: o weave parece aceleração falsa.
  // Ajuste de mínimos quadrados da tendência central, mantendo a origem real.
  // Para tiros balísticos comuns mantém-se o ajuste original, sem regressões.
  function fitPath(points, options={}){
    if(!Array.isArray(points)||points.length<3)return null;
    const p=Array.isArray(points[0])?points.map(a=>({t:a[0],x:a[1],y:a[2]})):points;
    const [a,b,c]=p;
    const h=b.t-a.t;if(h<.005||Math.abs((c.t-b.t)-h)>.001)return null;
    if((options.weave===true||options.ballisticFull===true)&&p.length>=12){
      let st2=0,st3=0,st4=0,sxt=0,sxt2=0,syt=0,syt2=0,count=0;
      const ox=a.x,oy=a.y,t0=a.t;
      for(const v of p){
        if(![v.t,v.x,v.y].every(Number.isFinite))continue;
        const t=v.t-t0;if(t<0||t>8)continue;
        const t2=t*t;
        st2+=t2;st3+=t2*t;st4+=t2*t2;
        sxt+=t*(v.x-ox);sxt2+=t2*(v.x-ox);
        syt+=t*(v.y-oy);syt2+=t2*(v.y-oy);count++;
      }
      // X(t)=X0+vx*t+0.5*ax*t², mesma convenção do modelo original.
      const determinant=st2*st4-st3*st3;
      if(count>=12&&determinant>1e-6){
        const vx=(sxt*st4-sxt2*st3)/determinant;
        const ax=2*(sxt2*st2-sxt*st3)/determinant;
        const vy=(syt*st4-syt2*st3)/determinant;
        const ay=2*(syt2*st2-syt*st3)/determinant;
        if([vx,vy,ax,ay].every(Number.isFinite)){
          const rms=Math.sqrt(p.reduce((acc,v)=>{
            const t=v.t-t0;
            const dx=v.x-(ox+vx*t+.5*ax*t*t),dy=v.y-(oy+vy*t+.5*ay*t*t);
            return acc+dx*dx+dy*dy;
          },0)/p.length);
          return {x0:ox,y0:oy,vx0:vx,vy0:vy,ax,ay,method:options.ballisticFull?'central-ballistic-ls-fixed-origin':'weave-ls-fixed-origin',residualRms:+rms.toFixed(2)};
        }
      }
    }
    const ax=(c.x-2*b.x+a.x)/(h*h),ay=(c.y-2*b.y+a.y)/(h*h);
    const vx=(b.x-a.x)/h-.5*ax*h,vy=(b.y-a.y)/h-.5*ay*h;
    if(![vx,vy,ax,ay].every(Number.isFinite))return null;
    return {x0:a.x,y0:a.y,vx0:vx,vy0:vy,ax,ay,method:'first-three-ballistic'};
  }
  function compare(predictResult, sample){
    if(!predictResult?.ok)return null;
    const fit=sample.fit||fitPath(sample.path);
    if(!fit)return null;
    const path=sample.path||[];
    let errors=[];
    for(const p of path){
      const t=Array.isArray(p)?p[0]:p.t;
      if(!Number.isFinite(t)||t<0||t>4.5)continue;
      const actualX=Array.isArray(p)?p[1]:p.x,actualY=Array.isArray(p)?p[2]:p.y;
      const x=fit.x0+predictResult.vx*t+.5*predictResult.ax*t*t;
      const y=fit.y0+predictResult.vy*t+.5*predictResult.ay*t*t;
      errors.push(Math.hypot(actualX-x,actualY-y));
    }
    return errors.length?{count:errors.length,average:errors.reduce((a,b)=>a+b,0)/errors.length,last:errors[errors.length-1],max:Math.max(...errors)}:null;
  }
  globalThis.GBWPhysics = Object.freeze({samples,predict,fitPath,compare});
})();
