/* GunBound world-camera import: attach to the already-loaded battle module.
   The source is the same-origin Vite bundle already loaded by the game.
   No generated guesses, pixel recognition, credentials, or gameplay commands.
   [GBW Data Collector] Adaptado da Beta: guard de loader próprio para não
   impedir o loader da Beta (que também instala o terreno) quando ambas as
   extensões estão ativas; a instalação do hook permanece única via
   __GBW_CAMERA_HOOK_CORE_V29__ compartilhado. */
(() => {
 'use strict';
 if(window.__GBW_DCOLLECT_LOADER_V1__)return;
 window.__GBW_DCOLLECT_LOADER_V1__=true;
 const CHANNEL='__GBW_CAMERA_LIVE_V29__';
 const fileRE=/\/assets\/ui-[A-Za-z0-9_-]+\.js(?:\?.*)?$/;
 let ready=false,attempt=false,lastAttempt=0,timer;
 function status(value){try{window.postMessage({channel:CHANNEL,type:'hook_status',details:{message:String(value).slice(0,140),at:Date.now()}},location.origin)}catch{}}
 function asset(){
  const urls=[...document.querySelectorAll('link[href],script[src]')].map(e=>e.href||e.src||'');
  try{urls.push(...performance.getEntriesByType('resource').map(x=>x.name))}catch{}
  for(const u of urls){try{const url=new URL(u,location.href);if(url.origin===location.origin&&fileRE.test(url.pathname))return url.href;}catch{}}
  // Pinned public bundle (REA 2026-10-14); fail safely if a deployment replaces it.
  return null;
 }
 async function attach(){
  if(ready||attempt||!document.querySelector('canvas'))return;
  const t=Date.now();if(t-lastAttempt<2500)return;
  attempt=true;lastAttempt=t;
  try{
   const pageModuleUrl=asset();
   if(!pageModuleUrl||!pageModuleUrl.startsWith(location.origin+'/assets/'))throw Error('origem de módulo recusada');
   const module=await import(/* webpackIgnore: true */ pageModuleUrl);
   const scenes=Object.values(module).filter(v=>typeof v==='function'&&typeof v.prototype?.updateCamera==='function'&&typeof v.prototype?.cameraTarget==='function');
   if(scenes.length!==1)throw Error('Battle class not uniquely resolved ('+scenes.length+')');
   if(!window.__GBW_CAMERA_HOOK_CORE_V29__?.install(scenes[0]))throw Error('Battle camera wrapper unavailable');
   window.__GBW_TERRAIN_HOOK_V1__?.install(scenes[0]);
   ready=true;clearInterval(timer);status('Módulo do jogo conectado; aguardando atualização da câmera');
  }catch(e){status('Falha ao importar módulo do jogo: '+String(e?.message||e));}
  finally{attempt=false}
 }
 timer=setInterval(attach,1200);
 if(document.readyState!=='loading')attach();else document.addEventListener('DOMContentLoaded',attach,{once:true});
})();
