/* Read-only bridge to the exported GunBound Battle scene class.
   The wrapper calls the game's original updateCamera and observes its real output.
   No gameplay calls are created or suppressed; only numeric telemetry is emitted. */
(() => {
 'use strict';
 const CHANNEL='__GBW_CAMERA_LIVE_V29__';
 if(window.__GBW_CAMERA_HOOK_CORE_V29__)return;
 function finite(v){return typeof v==='number'&&Number.isFinite(v)}
 // O estado autoritativo do BattleScene publica weatherZones como JSON
 // (confirmado em snapshots oficiais). Nao reutilizar efeito do shot_resolved.
 // Retornar null apenas quando a fonte nao existe ou esta malformada;
 // [] e uma informacao valida: zona desapareceu e a previsao deve normalizar.
 function readWeatherZones(raw){
  try{
   if(typeof raw==='string'){
    if(raw.length>8192)return null;
    raw=JSON.parse(raw);
   }
   if(!Array.isArray(raw))return null;
   return raw.slice(0,32).filter(z=>z&&typeof z==='object'&&
    ['tornado','mirror','random','force','lightning','black-force'].includes(z.kind)&&
    finite(z.x)&&finite(z.size)&&z.size>0&&z.size<=400)
    .map(z=>({kind:z.kind,x:z.x,size:z.size,
     variant:typeof z.variant==='string'?z.variant.slice(0,20):null}));
  }catch{return null}
 }
 function install(Scene){
  const p=Scene?.prototype;
  if(!p||typeof p.updateCamera!=='function'||typeof p.cameraTarget!=='function')return false;
  if(p.__GBW_CAMERA_OBSERVED_V29__)return true;
  const original=p.updateCamera;
  let lastSent=0,sceneRef=null;
  // updateCamera pode não ser chamado enquanto o jogador aguarda o seu turno.
  // Observar periodicamente o estado/câmera JÁ EXISTENTES sem chamar updateCamera,
  // alterar a cena ou executar comandos do jogo.
  const observe=function(scene){
   try{
    const cnv=scene.app?.canvas, st=scene.stageSize, world=scene.world;
    if(!cnv?.classList?.contains('gb-battle-canvas') || !st || !world)return;
    // Não reaproveitar uma cena desmontada: evita manter previsão antiga em outra sala.
    if(!cnv.isConnected||document.querySelector('canvas.gb-battle-canvas')!==cnv)return;
    const scale=world.scale?.x;
    if(![scene.camX,scene.camY,world.x,world.y,st.width,st.height,scale].every(finite)||scale<=0)return;
    const t=performance.now();if(t-lastSent<85)return;
    lastSent=t;
    const state=scene.state||{};
    // Replay/offline battle scenes own their own MapSchema state and do not open
    // the server WebSocket watched by state-tracker.js. Observe only public scene
    // fields; never read usernames, auth/session identifiers, or HP.
    const statePlayers=state.players;
    const activeActor=typeof state.activePlayerId==='string'?state.activePlayerId:null;
    const cameraFocusActor=typeof scene.turnFocusPlayerId==='string'?scene.turnFocusPlayerId:null;
    const candidates=[];
    try{
     if(statePlayers&&typeof statePlayers.entries==='function'){
      for(const [actor,player] of statePlayers.entries()){
       if(candidates.length>=16)break;
       if(!finite(player?.x)||!finite(player?.y))continue;
       candidates.push({x:player.x,y:player.y,
         mobile:String(player.mobileId||'').slice(0,32),
         team:String(player.team||'').slice(0,12),
         controller:String(player.controller||'').slice(0,12),
         me:typeof scene.myId==='string'&&scene.myId===actor,
         bodyTilt:finite(player.bodyTilt)?player.bodyTilt:null,
         active:!!activeActor&&activeActor===actor,
         focus:!!cameraFocusActor&&cameraFocusActor===actor});
      }
     }
    }catch{}
    // Native GunBound computes worldAngle=(firingSide-adjusted aim)-bodyTilt.
    // displayAngle reflects >90 degrees, and is the real elevation shown by
    // the game on sloping terrain. Raw scene.angle can differ by tens of degrees.
    const selfPlayer=typeof scene.myId==='string'?statePlayers?.get?.(scene.myId):null;
    const slope=finite(selfPlayer?.bodyTilt)?selfPlayer.bodyTilt:null;
    const rawAngle=finite(scene.angle)?scene.angle:null;
    const angleWorld=typeof scene.worldAngle==='function'?scene.worldAngle():null;
    const angleDisplay=typeof scene.displayAngle==='function'?scene.displayAngle():null;
    let rawBounds=null;
    try{const b=typeof scene.angleBounds==='function'?scene.angleBounds():null;
      if(Array.isArray(b)&&b.length===2&&b.every(finite)&&b[0]<=b[1])rawBounds=b.slice();}
    catch{}
    const nativeAngleGood=finite(angleWorld)&&angleWorld>=0&&angleWorld<=180&&
      finite(angleDisplay)&&angleDisplay>=0&&angleDisplay<=90&&
      slope!==null&&rawAngle!==null&&String(scene.renderSurface||'')!=='replay';
    const payload={
     camX:scene.camX,camY:scene.camY,scale,worldX:world.x,worldY:world.y,
     stageWidth:st.width,stageHeight:st.height,
     canvasWidth:cnv.width,canvasHeight:cnv.height,
     zoom:finite(scene.cameraZoom)?scene.cameraZoom:null,
     mapId:String(state.mapId||'' ).slice(0,64),
     phase:String(state.phase||'').slice(0,32),
     turnNumber:finite(state.turnNumber)?state.turnNumber:null,
     windPower:finite(state.windPower)?state.windPower:(finite(state.wind?.power)?state.wind.power:null),
     windAngleDeg:finite(state.windAngleDeg)?state.windAngleDeg:(finite(state.wind?.angleDeg)?state.wind.angleDeg:null),
     // Fonte viva do renderizador, nao um efeito historico da resolucao.
     weatherZones:readWeatherZones(state.weatherZones),
     weatherRevision:finite(state.weatherRevision)?state.weatherRevision:null,
     terrainSceneId:window.__GBW_TERRAIN_HOOK_V1__?.identity(scene),terrainRevision:window.__GBW_TERRAIN_HOOK_V1__?.revision(scene),
     scenePlayers:candidates,
     hasActiveActor:!!activeActor,
     sceneType:String(scene.renderSurface||'unknown').slice(0,24),
     observer:!!scene.observer,
     // Keep original angle for diagnostics; solver MUST use the native
     // world angle and not the raw 29-degree control angle.
     angle:rawAngle,
     angleRaw:rawAngle,
     angleWorld:nativeAngleGood?angleWorld:null,
     angleDisplay:nativeAngleGood?angleDisplay:null,
     bodyTilt:slope,angleBounds:rawBounds,
     angleNativeValidated:nativeAngleGood,
     power:finite(scene.power)?scene.power:null,
     charging:scene.charging===true,
     shot:['shot1','shot2','ss'].includes(scene.shot)?scene.shot:null,
     facing:['left','right'].includes(scene.facing)?scene.facing:null,
     cameraPanned:!!scene.cameraPan?.camera,
     shotFocus:finite(scene.shotFocusX)&&finite(scene.shotFocusY),
     observedAt:Date.now()
    };
    window.postMessage({channel:CHANNEL,type:'camera_live',details:payload},location.origin);
   }catch{/* Observação nunca interfere no jogo. */}
  };
  const wrapper=function(...args){
   const result=Reflect.apply(original,this,args);
   try{sceneRef=new WeakRef(this);observe(this);}catch{}
   return result;
  };
  // Um heartbeat é essencial quando o updateCamera nativo fica ocioso.
  // Ler vento, posições, terreno atual e world transform a cada ~200ms.
  const heartbeat=setInterval(()=>{
   const scene=sceneRef?.deref();
   if(!scene)return; // Uma nova cena pode reutilizar o mesmo protótipo.
   observe(scene);
  },200);
  Object.defineProperty(p,'updateCamera',{value:wrapper,configurable:true,writable:true});
  // Both live and replay call this native routine to consume server-authored paths.
  if(typeof p.onShotResolved==='function'){
   const nativeResolved=p.onShotResolved;
   const observeShot=function(...args){
    // Never delay, replace or modify the native shot; only read afterward.
    const result=Reflect.apply(nativeResolved,this,args);
    try{
     const value=args[0];
     if(this.renderSurface!=='replay'||!Array.isArray(value?.projectiles))return result;
     const lines=value.projectiles.slice(0,6).map(projectile=>({
      path:(Array.isArray(projectile?.path)?projectile.path:[]).slice(0,240)
       .filter(pt=>finite(pt?.x)&&finite(pt?.y)&&finite(pt?.t))
       .map(pt=>[pt.t,pt.x,pt.y]),
      impact:finite(projectile?.impact?.x)&&finite(projectile?.impact?.y)?
       {x:projectile.impact.x,y:projectile.impact.y}:null
     })).filter(p=>p.path.length>=2);
     if(!lines.length)return result;
     window.postMessage({channel:CHANNEL,type:'replay_shot',details:{
      turnNumber:finite(this.state?.turnNumber)?this.state.turnNumber:null,
      shot:String(value.shot||'').slice(0,12),
      projectiles:lines,
      shooterMobile:String(this.state?.players?.get(value.shooterId)?.mobileId||'').slice(0,32),
      windPower:finite(this.state?.windPower)?this.state.windPower:null,
      windAngleDeg:finite(this.state?.windAngleDeg)?this.state.windAngleDeg:null,
      mapId:String(this.state?.mapId||'').slice(0,60),
      observedAt:Date.now()
     }},location.origin);
    }catch{};
    return result;
   };
   Object.defineProperty(p,'onShotResolved',{value:observeShot,configurable:true,writable:true});
  }
  Object.defineProperty(p,'__GBW_CAMERA_OBSERVED_V29__',{value:true,configurable:true});
  return true;
 }
 Object.defineProperty(window,'__GBW_CAMERA_HOOK_CORE_V29__',{value:Object.freeze({install})});
})();
