/* GBW Solver v2 - mira assistida paramétrica (somente leitura).
   Direção: fórmula autoritativa do jogo ah() — worldAngle(angle,facing,firingSide,tilt).
   Origem: muzzle/aimOffset rotacionado pelo bodyTilt (fórmula do scene reader).
   Velocidade: speedRatio do GBWPhysics.predict (amostras); aceleração idem.
   Terreno opcional: bitmask 1bpp (terrain.canvas) + terrainRevision p/ invalidar.
   Sem terreno: acerto = proximidade <= blastRadius. Experimental. */
(() => {
  'use strict';
  const DEG = Math.PI / 180;
  const finite = v => typeof v === 'number' && Number.isFinite(v);
  const clip = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const tricoT2Of = (mobile,shot) => String(mobile||'').toLowerCase()==='trico'&&shot==='shot2';
  const tricoSSOf = (mobile,shot) => String(mobile||'').toLowerCase()==='trico'&&shot==='ss';
  const turtleT2Of = (mobile,shot) => String(mobile||'').toLowerCase()==='turtle'&&shot==='shot2';
  const turtleSSOf = (mobile,shot) => String(mobile||'').toLowerCase()==='turtle'&&shot==='ss';
  const boomerOf = mobile => String(mobile||'').toLowerCase()==='boomer';
  const specialsOf = id => (globalThis.GBWShotSpecials?.mobiles || {})[String(id || '').toLowerCase()] || null;
  const mobileOf = id => (globalThis.GBWMobilePhysics?.get ? globalThis.GBWMobilePhysics.get(id) : null);
  const mapOf = id => (globalThis.GBWMaps?.maps || {})[String(id || '')] || null;
  const median = a => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

  // Amostras do servidor: acelerações ajustadas nos primeiros ~0,30 s
  // de voo, sem efeitos pós-impacto. Tabela deliberadamente limitada aos
  // móveis/tiros observados; vento sem referência conserva a v3.5.10.
  // Formato: [potência do vento, direção em graus, ax, ay].
  const REA_WIND_FLIGHT = Object.freeze({
    turtle: [
      [0,174,0,390.625],
      [6,12,18.75,387.5],
      [12,126,-26.5625,354.688],
      [13,306,26.5625,431.25],
      [14,309,31.25,431.25],
      [15,355,54.6875,395.312],
      [22,275,3.125,475],
      [22,320,62.5,446.875],
      [23,272,0,479.688],
      [24,277,7.8125,482.812],
    ],
    aduka: [
      [8,319,23.4375,395.312],
      [8,321,23.4375,395.312],
      [9,313,23.4375,400],
      [9,321,23.4375,395.312],
      [9,322,26.5625,395.312],
      [10,312,23.4375,403.125],
      [10,316,26.5625,400],
      [10,318,26.5625,400],
      [10,319,26.5625,400],
    ],
    jd: [
      [1,174,0,390.625],
      [5,27,15.625,382.812],
      [6,12,18.75,387.5],
      [6,14,18.75,387.5],
      [7,24,23.4375,382.812],
      [13,129,-31.25,351.562],
      [14,309,31.25,431.25],
      [14,358,51.5625,390.625],
      [15,356,54.6875,395.312],
      [16,307,35.9375,439.062],
      [16,308,35.9375,439.062],
      [20,320,59.375,439.062],
      [21,318,59.375,446.875],
      [22,319,62.5,446.875],
      [23,323,71.875,443.75],
    ],
    lightning: [
      [1,174,0,359.375],
      [6,12,18.75,354.688],
      [6,14,18.75,354.688],
      [6,15,18.75,354.688],
      [14,129,-31.25,318.75],
      [23,272,0,446.875],
      [23,273,3.125,446.875],
      [24,275,7.8125,451.562],
      [24,277,7.8125,451.562],
    ],
    grub: [
      [0,174,0,390.625],
      [6,14,18.75,387.5],
      [14,309,31.25,431.25],
      [15,306,31.25,439.062],
      [15,309,35.9375,435.938],
      [16,320,46.875,431.25],
      [16,357,59.375,390.625],
      [18,318,51.5625,439.062],
      [22,319,62.5,446.875],
      [22,320,62.5,446.875],
    ],
  });
  // Aduka T2: tabela anonimizada de acelerações [vento, direção, ax, ay].
  // 159 condições de vento medidas em replay + diagnóstico real. Uma região
  // sem vizinhos permanece EXATAMENTE no modelo original. Aplicar somente T2.
  // A correção residual conservadora foi avaliada deixando cada condição
  // de vento fora da sua estimativa (não é uma garantia de impacto).
  const ADUKA_T2_WIND_OBS = Object.freeze([
    [0,183,-0,375],
    [0,184,-0,375],
    [0,185,-0,375],
    [0,216,0,375],
    [0,277,-0,375],
    [0,279,0,375],
    [1,186,-0,375],
    [1,188,-0,375],
    [1,192,0,375],
    [1,271,-0,375],
    [1,273,-0,375],
    [2,191,-3.125,375],
    [2,194,-3.125,375],
    [2,199,-3.125,375],
    [2,212,-3.125,379.688],
    [2,218,-3.125,379.688],
    [2,269,-0,379.688],
    [3,73,-0,367.188],
    [3,146,-7.8125,371.875],
    [3,188,-7.8125,375],
    [3,195,-7.8125,375],
    [3,196,-7.8125,375],
    [3,213,-7.8125,379.688],
    [3,216,-7.8125,379.688],
    [3,245,-3.125,382.812],
    [3,289,0,382.812],
    [4,146,-10.9375,367.188],
    [4,154,-10.9375,371.875],
    [4,194,-10.9375,375],
    [4,196,-10.9375,379.688],
    [4,198,-10.9375,379.688],
    [4,216,-10.9375,382.812],
    [4,243,-3.125,387.5],
    [4,245,-3.125,387.5],
    [5,71,3.125,359.375],
    [5,146,-15.625,367.188],
    [5,155,-15.625,367.188],
    [5,194,-15.625,379.688],
    [5,257,-3.125,390.625],
    [5,258,-3.125,390.625],
    [5,261,-0,390.625],
    [5,287,3.125,390.625],
    [5,290,3.125,390.625],
    [6,69,7.8125,354.688],
    [6,72,3.125,354.688],
    [6,146,-15.625,362.5],
    [6,151,-18.75,367.188],
    [6,153,-18.75,367.188],
    [6,160,-18.75,367.188],
    [6,165,-18.75,371.875],
    [6,168,-18.75,371.875],
    [6,232,-10.9375,390.625],
    [6,259,-3.125,395.312],
    [6,268,-0,395.312],
    [6,289,3.125,395.312],
    [7,38,18.75,359.375],
    [7,39,18.75,359.375],
    [7,40,18.75,359.375],
    [7,148,-18.75,362.5],
    [7,149,-23.4375,362.5],
    [7,156,-23.4375,367.188],
    [7,161,-23.4375,367.188],
    [7,162,-23.4375,367.188],
    [7,166,-23.4375,371.875],
    [7,226,-15.625,395.312],
    [7,227,-15.625,395.312],
    [7,228,-15.625,395.312],
    [7,229,-15.625,395.312],
    [7,261,-3.125,400],
    [7,266,0,400],
    [7,267,0,400],
    [8,73,7.8125,346.875],
    [8,150,-23.4375,359.375],
    [8,158,-26.5625,367.188],
    [8,163,-26.5625,367.188],
    [8,167,-26.5625,371.875],
    [8,169,-26.5625,371.875],
    [8,227,-18.75,395.312],
    [8,229,-18.75,400],
    [8,230,-18.75,400],
    [8,266,0,403.125],
    [9,71,7.8125,343.75],
    [9,151,-26.5625,359.375],
    [9,152,-26.5625,359.375],
    [9,157,-31.25,362.5],
    [9,170,-31.25,371.875],
    [9,230,-18.75,400],
    [9,265,-0,407.812],
    [10,229,-23.4375,403.125],
    [10,230,-23.4375,403.125],
    [10,262,-3.125,410.938],
    [11,69,10.9375,335.938],
    [11,264,-3.125,415.625],
    [12,68,15.625,331.25],
    [12,232,-26.5625,410.938],
    [12,235,-23.4375,410.938],
    [12,237,-23.4375,415.625],
    [12,239,-23.4375,415.625],
    [12,268,-0,418.75],
    [12,271,-0,418.75],
    [13,72,15.625,326.562],
    [13,73,10.9375,326.562],
    [13,231,-31.25,415.625],
    [13,232,-31.25,415.625],
    [13,267,-0,423.438],
    [13,272,-0,423.438],
    [14,35,43.75,343.75],
    [14,36,43.75,343.75],
    [14,38,43.75,343.75],
    [14,233,-31.25,418.75],
    [14,247,-18.75,423.438],
    [16,176,-59.375,371.875],
    [16,244,-26.5625,431.25],
    [16,250,-18.75,435.938],
    [16,253,-15.625,435.938],
    [16,277,3.125,435.938],
    [17,250,-18.75,435.938],
    [17,251,-18.75,439.062],
    [18,166,-67.1875,359.375],
    [18,176,-67.1875,371.875],
    [18,178,-67.1875,375],
    [19,35,59.375,335.938],
    [19,164,-71.875,354.688],
    [19,165,-71.875,359.375],
    [19,169,-71.875,362.5],
    [19,252,-18.75,446.875],
    [19,273,-0,446.875],
    [20,32,62.5,335.938],
    [20,37,59.375,326.562],
    [20,47,51.5625,318.75],
    [20,48,51.5625,318.75],
    [20,167,-75,359.375],
    [20,168,-75,359.375],
    [20,172,-75,367.188],
    [20,176,-75,371.875],
    [20,246,-31.25,446.875],
    [21,37,62.5,326.562],
    [21,41,59.375,323.438],
    [21,46,54.6875,315.625],
    [21,49,51.5625,315.625],
    [21,175,-79.6875,371.875],
    [21,270,0,459.375],
    [22,40,62.5,318.75],
    [22,49,54.6875,310.938],
    [22,176,-82.8125,371.875],
    [22,177,-82.8125,371.875],
    [22,271,0,459.375],
    [23,52,54.6875,303.125],
    [23,71,26.5625,290.625],
    [23,177,-87.5,371.875],
    [23,271,0,462.5],
    [24,70,31.25,287.5],
    [24,72,26.5625,287.5],
    [24,180,-95.3125,375],
    [24,271,0,467.188],
    [25,55,54.6875,295.312],
    [25,70,31.25,282.812],
    [26,70,31.25,279.688],
    [26,176,-100,371.875],
  ]);
  const ADUKA_T2_VECTORS = ADUKA_T2_WIND_OBS.map(([p,deg,ax,ay]) => {
    const wx=p*Math.cos(deg*DEG),wy=p*Math.sin(deg*DEG);
    return [wx,wy,ax-3.8*wx,ay-(375-3.8*wy)];
  });
  const ADUKA_T2_WIND_MEMO=new Map();
  function adukaT2MeasuredNeighborhood(wind){
    if(!finite(wind?.power)||!finite(wind?.angleDeg))return null;
    const p=wind.power,deg=((wind.angleDeg%360)+360)%360;
    if(p===0)return null; // vento zero do Aduka T2 já corresponde exatamente a ax=0, ay=375
    const key=p+'@'+deg;
    if(ADUKA_T2_WIND_MEMO.has(key))return ADUKA_T2_WIND_MEMO.get(key);
    const wx=p*Math.cos(deg*DEG),wy=p*Math.sin(deg*DEG);
    let sum=0,rx=0,ry=0;
    for(const [sx,sy,ex,ey] of ADUKA_T2_VECTORS){
      const d2=(wx-sx)**2+(wy-sy)**2;
      if(d2>4)continue; // distâncias >2 componentes de vento: sem extrapolação
      const weight=Math.exp(-0.5*d2); // sigma 1 componente de vento
      sum+=weight;rx+=weight*ex;ry+=weight*ey;
    }
    // Preservar pelo menos 50% da regra física antiga; amortecimento evita
    // substituir a fórmula por valores pontuais superajustados.
    const result=sum>1e-10?{ax:3.8*wx+0.5*rx/sum,ay:375-3.8*wy+0.5*ry/sum}:null;
    if(ADUKA_T2_WIND_MEMO.size>=32)ADUKA_T2_WIND_MEMO.clear();
    ADUKA_T2_WIND_MEMO.set(key,result);
    return result;
  }
  function measuredWindFlight(mobile,shot,wind){
    // O SS e o Turtle T1 permanecem exatamente como estavam.
    if(mobile==='turtle' && shot!=='shot2')return null;
    if(mobile==='aduka' && shot!=='shot1' && shot!=='shot2')return null;
    if(mobile!=='turtle' && mobile!=='aduka' && shot!=='shot1' && shot!=='shot2')return null;
    const rows=REA_WIND_FLIGHT[mobile];
    if(!rows || !finite(wind?.power) || !finite(wind?.angleDeg))return null;
    const power=wind.power;
    const heading=((wind.angleDeg%360)+360)%360;
    const near=[];
    for(const [p,a,ax,ay] of rows){
      // Não extrapolar para outra intensidade ou direção de vento.
      if(Math.abs(p-power)>1e-6)continue;
      const d=Math.abs(((heading-a+540)%360)-180);
      if(d<1e-6)return {ax,ay};
      if(d<=1.0)near.push({d,ax,ay});
    }
    // Interpolação somente entre direções vizinhas da MESMA intensidade.
    // Nunca substituir o modelo geral por uma regressão global não validada.
    if(!near.length)return null;
    let sum=0,ax=0,ay=0;
    for(const r of near){const w=1/(r.d*r.d);sum+=w;ax+=r.ax*w;ay+=r.ay*w;}
    return {ax:ax/sum,ay:ay/sum};
  }

  // Calibração experimental 20/10/2026, SOMENTE primeiro estágio T2.
  // Substituir apenas onde houve ganho em validação por condição de vento
  // não vista. Nunca ativar fora do intervalo registrado por móvel.
  // A gravidade aqui é a EFETIVA nas amostras de 50 ms, não a nominal.
  const WIND_T2_CALIBRATION_LIMITS=Object.freeze({jfrog:24,kalsiddon:8,grub:24,knight:25,raon:25});
  function windInitialT2Candidate(mobile, shot, wind) {
    const maxObserved=WIND_T2_CALIBRATION_LIMITS[mobile];
    if(shot!=='shot2'||!finite(maxObserved)||!finite(wind?.power)||
       !finite(wind?.angleDeg)||wind.power<0||wind.power>maxObserved)return null;
    const wx=wind.power*Math.cos(wind.angleDeg*DEG);
    const wy=wind.power*Math.sin(wind.angleDeg*DEG);
    const dead=(n,threshold)=>Math.sign(n)*Math.max(0,Math.abs(n)-threshold);
    return {ax:3.9662317415715935*dead(wx,0.6583146738938171),
      ay:(mobile==='jfrog'?367.1875:390.625)-
        3.9320260323019105*dead(wy,0.36895246105631263)};
  }

  // Cobertura inicial REA dos 18 móveis: por móvel, sem emprestar calibração
  // de outro personagem. Uma estimativa não é um tiro especial validado.
  function estimateREA({mobile,shot,power,angle,worldAngle:observedWorld,facing,wind,live,mp,spec}){
    const sp=specialsOf(mobile);
    const speedMult=finite(sp?.launchSpeedMult)?sp.launchSpeedMult:(mp.launchSpeedMult||1);
    const baseline=(String(mobile||'').toLowerCase()==='turtle'?9.35:9.4)*speedMult; // px/s por 1%: calibração-base, sujeita a revisão
    // Ajustar APENAS por amostras do mesmo móvel. Outros móveis têm velocidades distintas.
    const rows=(Array.isArray(live)?live:[]).filter(q=>
      String(q.mobile||'').toLowerCase()===String(mobile||'').toLowerCase() &&
      (q.shot===shot||q.shot==='shot1') && finite(q.power)&&q.power>0 &&
      finite(q.fit?.vx0)&&finite(q.fit?.vy0)).map(q=>({
        ratio:Math.hypot(q.fit.vx0,q.fit.vy0)/q.power, shot:q.shot})).filter(q=>
          q.ratio>=baseline*.65&&q.ratio<=baseline*1.4);
    const own=rows.filter(q=>q.shot===shot).map(q=>q.ratio);
    const ratios=(own.length?own:rows.map(q=>q.ratio)).slice(0,20);
    const measured=median(ratios);
    const blend=measured!==null ? Math.min(.55,ratios.length*.12) : 0;
    const ratio=baseline*(1-blend)+(measured??baseline)*blend;
    const windX=(finite(wind?.power)?wind.power:0)*Math.cos((wind?.angleDeg||0)*DEG);
    const windY=(finite(wind?.power)?wind.power:0)*Math.sin((wind?.angleDeg||0)*DEG);
    const weight=finite(spec?.projectileWeight)&&spec.projectileWeight>0?spec.projectileWeight:
      finite(mp.projectileWeight)&&mp.projectileWeight>0?mp.projectileWeight:1.2;
    const windScale=1.2/weight;
    if(String(mobile).toLowerCase()==='armor' && shot==='shot1' && finite(observedWorld)){
      const h=observedWorld*DEG;
      return {ok:true,power,shot,vx:9.2*power*Math.cos(h)-0.096*windX,
        vy:-9.2*power*Math.sin(h)-9.76+0.095*windY,
        ax:3.814*windX,ay:390.56-3.823*windY,calibratedWorld:true,
        speedRatio:9.2,referenceCount:23,provisional:true,provenance:'Armor S1 Metamine lab V4'};
    }

    // Aduka T2: componentes medidas em 24 disparos independentes, incluindo
    // vento forte, tiros longos e ambas as direções. NÃO aplicar ao T1/SS.
    // A velocidade inicial inclui um impulso vertical fixo, não uma mudança
    // no ângulo da arma. O valor de gravidade é próprio do Aduka.
    if(String(mobile||'').toLowerCase()==='aduka'&&shot==='shot2'){
      const adjusted=measuredWindFlight('aduka',shot,wind)||adukaT2MeasuredNeighborhood(wind);
      const heading=(finite(observedWorld)?observedWorld:(facing==='right'?180-angle:angle))*DEG;
      return {ok:true,power,shot,
        vx:9.6*power*Math.cos(heading)-0.096*windX,
        vy:-9.6*power*Math.sin(heading)-9.33+0.095*windY,
        ax:adjusted?.ax??(3.8*windX),ay:adjusted?.ay??(375-3.8*windY),
        calibratedWorld:true,speedRatio:9.6,referenceCount:24,provisional:true,
        provenance:'Aduka T2: componentes de lançamento e vento medidas'};
    }
    // Nak T2 / SS: 11 tiros próprios com força e ângulo confirmados.
    // T1 fica intocado. O movimento subterrâneo do T2 é simulado separadamente.
    if(String(mobile||'').toLowerCase()==='nak'&&(shot==='shot2'||shot==='ss')){
      const heading=(finite(observedWorld)?observedWorld:(facing==='right'?angle:180-angle))*DEG;
      return {ok:true,power,shot,
        vx:8.2*power*Math.cos(heading)-0.08*windX,
        vy:-8.2*power*Math.sin(heading)-10+0.10*windY,
        ax:3.8*windX,ay:390.625-3.8*windY,
        calibratedWorld:true,speedRatio:8.2,referenceCount:11,provisional:true,
        provenance:'Nak T2/SS: lançamento medido; fases pós-contato separadas'};
    }
    // JFrog T2: lançamento medido em tiros próprios; SS e T1 mantidos.
    // Fator de 10.4 e impulso -9 preservam a escala física da engine.
    if(String(mobile||'').toLowerCase()==='jfrog'&&shot==='shot2'){
      const heading=(finite(observedWorld)?observedWorld:(facing==='right'?angle:180-angle))*DEG;
      const adjusted=windInitialT2Candidate('jfrog',shot,wind);
      return {ok:true,power,shot,
        vx:10.4*power*Math.cos(heading)-0.08*windX,
        vy:-10.4*power*Math.sin(heading)-9+0.10*windY,
        ax:adjusted?.ax??(3.8*windX*windScale),
        ay:adjusted?.ay??((finite(sp?.gravity)?sp.gravity:mp.gravity||368)-3.8*windY*windScale),
        calibratedWorld:true,speedRatio:10.4,referenceCount:12,provisional:true,
        provenance:'JFrog T2: calibração experimental do início do voo (20/10/2026)'};
    }
    // Ice T2: 11 tiros próprios sem tornado no lançamento, medidos em 20/10.
    // Preservar TODA a aceleração existente: somente v0 é alterada no T2.
    // Os 11 disparos incluem diferentes forças/ventos/ângulos e foram
    // avaliados retirando o tiro testado da amostra de referência.
    if(String(mobile||'').toLowerCase()==='ice'&&shot==='shot2'){
      const heading=(finite(observedWorld)?observedWorld:(facing==='right'?angle:180-angle))*DEG;
      return {ok:true,power,shot,
        vx:10.0*power*Math.cos(heading)-0.08*windX,
        vy:-10.0*power*Math.sin(heading)-10+0.10*windY,
        ax:3.8*windX*windScale,
        ay:(finite(sp?.gravity)?sp.gravity:mp.gravity||392)-3.8*windY*windScale,
        calibratedWorld:true,speedRatio:10.0,referenceCount:11,provisional:true,
        provenance:'Ice T2: lançamento observado, 11 tiros sem tornado inicial (20/10/2026)'};
    }
    // Kalsiddon T1/T2/SS: apenas lançamento BALÍSTICO inicial calibrado.
    // Não simular aqui guiagem ou divisão; estes estágios ainda são experimentais.
    // Sete tiros próprios (seis condições de força/vento/ângulo distintas),
    // com aceleração genérica inalterada para evitar ajuste excessivo.
    if(String(mobile||'').toLowerCase()==='kalsiddon'){
      const heading=(finite(observedWorld)?observedWorld:(facing==='right'?angle:180-angle))*DEG;
      const calibratedT2Wind=windInitialT2Candidate('kalsiddon',shot,wind);
      return {ok:true,power,shot,
        vx:9.6*power*Math.cos(heading)-0.096*windX,
        vy:-9.6*power*Math.sin(heading)-9.33+0.095*windY,
        ax:calibratedT2Wind?.ax??(3.8*windX*windScale),
        ay:calibratedT2Wind?.ay??((finite(sp?.gravity)?sp.gravity:mp.gravity||392)-3.8*windY*windScale),
        calibratedWorld:true,speedRatio:9.6,referenceCount:6,provisional:true,
        provenance:'Kalsiddon: lançamento inicial medido; guiagem/divisão pendentes'};
    }
    // Turtle: v0=9.35*força, confirmado pelas novas amostras de T1, T2 e SS.
    // Não misturar o ajuste por três pontos de T2 (contaminado pela oscilação)
    // nem T1 com direção de mira defasada. Outros móveis não mudam.
    const turtle=String(mobile||'').toLowerCase()==='turtle';
    // Turtle: a média das duas trajetórias T2 e os tiros T1/SS
    // confirmam vx=9.2*P*cos(world)-0.08*wx,
    // vy=-9.2*P*sin(world)-10+0.10*wy. Não alterar outros móveis.
    // A reconstrução histórica T2 60°/vento <=1 usa seu lançamento
    // anterior para manter a curva já validada naquela condição.
    const legacyTurtle=turtle && shot==='shot2' &&
      finite(observedWorld) && Math.abs(observedWorld-60)<=3 && Number(wind?.power||0)<=1;
    const useMeasured=turtle && !legacyTurtle;
    const heading=finite(observedWorld)?observedWorld:(facing==='right'?angle:180-angle);
    const speed=(useMeasured?9.2:(turtle?baseline:ratio))*power;
    const w=(useMeasured?heading:angle)*DEG;
    const vx=useMeasured?speed*Math.cos(w)-0.08*windX:(facing==='right'?1:-1)*speed*Math.cos(w);
    const vy=-speed*Math.sin(w)+(useMeasured?-10+0.10*windY:0);
    // Turtle: a pequena componente horizontal do vento sofria extrapolação
    // artificial (ex.: vento 8 a 85° -> +2,65 px/s² na prévia,
    // mas ~0 nas duas trajetórias reais). O erro crescia no retorno/descida.
    // Ajuste por direções observado em T2 reais; preservar o caso histórico
    // a 60°/vento <=1 e tiros baixos fora do problema relatado.
    const turtleHigh=turtle && !legacyTurtle && (heading>=55 && heading<=125);
    const absWx=Math.abs(windX);
    const turtleAx=absWx<1?0:
      (3.45+0.4*Math.min(1,Math.max(0,(absWx-6)/18)))*windX;
    const turtleAy=390.625-(Math.abs(windY)<1.3?0:3.5*windY);
    // Turtle T2, ângulo alto, vento vertical fortemente descendente:
    // quatro tiros recentes mostram desvio crescente no retorno quando
    // ay permanece na calibração 390.625 - 3.5*wy. Os 18 T2 históricos
    // (|vento descendente| < 6) devem conservar exatamente a curva anterior.
    // Transição contínua apenas entre wy=-8 e wy=-16, onde não há amostra;
    // não alterar T1/SS ou a onda das duas bolas do T2.
    const strongDownwindT2=turtleHigh&&shot==='shot2'?
      clip((-windY-8)/8,0,1):0;
    const turtleT2Ay=turtleAy+strongDownwindT2*(392-3.8*windY-turtleAy);
    const adjusted=!(turtle && legacyTurtle)?measuredWindFlight(String(mobile||'').toLowerCase(),shot,wind):null;
    // Preservar correções exatas já calibradas (ex.: Grub v3.5.10).
    const candidate=adjusted?null:windInitialT2Candidate(String(mobile||'').toLowerCase(),shot,wind);
    const flightAccel=adjusted||candidate;
    return {ok:true,power,shot,vx,vy,
      ax:flightAccel?.ax??(turtleHigh?turtleAx:3.8*windX*windScale),
      ay:flightAccel?.ay??(turtleHigh?turtleT2Ay:(finite(sp?.gravity)?sp.gravity:mp.gravity||392)-3.8*windY*windScale),
      calibratedWorld:useMeasured,speedRatio:useMeasured?Math.hypot(vx,vy)/power:(turtle?baseline:ratio),
      referenceCount:ratios.length,provisional:true,
      provenance:useMeasured?'Turtle: componentes reais T1/T2/SS':
        (ratios.length?'REA + amostras do próprio móvel':'REA sem calibração de impacto')};
  }
  function specialLimitations(spec,mobile){
    const a=[];
    if(spec?.weave)a.push('oscilação não calibrada');
    if(spec?.bounce)a.push('ricochete não simulado');
    if(spec?.guidedSplit)a.push('guiagem/divisão não simuladas');
    if(spec?.split)a.push('divisão depois do voo não simulada');
    if(spec?.transform)a.push('transformação após lançamento não simulada');
    if(spec?.curve)a.push('curvatura do Boomer não calibrada');
    if(spec?.satellite)a.push('satélite/raios após impacto não simulados');
    if(spec?.burst)a.push('efeitos após impacto não simulados');
    if(spec?.doubleImpact)a.push('segundo impacto não simulado');
    return a;
  }


  // ah(e,t,n,r) do cliente: (facingEfetivo==='right' ? angle : 180-angle) - tilt.
  // ih() com firingSide 'rear' inverte o facing. tilt = bodyTilt em graus.
  function worldAngle(angle, facing, firingSide, tilt) {
    const face = facing === 'right' ? 'right' : 'left';
    const eff = firingSide === 'rear' ? (face === 'right' ? 'left' : 'right') : face;
    return (eff === 'right' ? angle : 180 - angle) - (finite(tilt) ? tilt : 0);
  }
  // Origem do projétil (scene reader): muzzle/aim girado pelo tilt. facing espelha mx.
  // mx,my: cartesianos locais (aim polar já convertido). Retorna coords de mundo.
  function sourcePoint(p, mx, my, facing, tiltDeg) {
    const fx = (facing === 'right' ? 1 : -1) * (finite(mx) ? mx : 0);
    const myy = finite(my) ? my : 0, rad = (finite(tiltDeg) ? tiltDeg : 0) * DEG;
    const c = Math.cos(rad), s = Math.sin(rad);
    return { x: p.x + fx * c - myy * s, y: p.y + fx * s + myy * c };
  }
  function aimToCart(aim, muzzle) {
    if (aim && finite(aim.angleDeg) && finite(aim.length))
      return { x: Math.cos(aim.angleDeg * DEG) * aim.length, y: -Math.sin(aim.angleDeg * DEG) * aim.length };
    if (muzzle && finite(muzzle.x) && finite(muzzle.y)) return { x: muzzle.x, y: muzzle.y };
    return { x: 0, y: 0 };
  }

  function segDist(px, py, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy;
    let t = L2 > 0 ? ((px - ax) * dx + (py - ay) * dy) / L2 : 0;
    t = clip(t, 0, 1);
    return { d: Math.hypot(px - (ax + dx * t), py - (ay + dy * t)), t };
  }

  function decodeTerrain(bitsB64, w, h) {
    if (typeof bitsB64 !== 'string' || !Number.isInteger(w) || !Number.isInteger(h) || w < 1 || h < 1) return null;
    try {
      const bin = atob(bitsB64), bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      if (bytes.length < Math.ceil(w * h / 8)) return null;
      return { w, h, bytes };
    } catch { return null; }
  }
  // Moldura assumida 1:1 mundo(px)<->pixel, y para baixo. Validar com impactos (ver terrainCheck).
  function terrainSolid(t, x, y) {
    if (!t) return false;
    const xi = Math.floor(x), yi = Math.floor(y);
    if (xi < 0 || yi < 0 || xi >= t.w || yi >= t.h) return false;
    const i = yi * t.w + xi;
    return ((t.bytes[i >> 3] >> (i & 7)) & 1) === 1;
  }

  // Trajetória mundo-absoluta. dt=0.05s = tick do servidor. Com terreno, subpassos
  // de colisão (<=8px) para não tunelar; amostras de saída seguem no tick.
  function simulate({ vx, vy, ax, ay, launch, mapId, fuseMs, dt, tMax, terrain }) {
    const maps = globalThis.GBWMaps || {};
    const geo = mapOf(mapId) || { width: 1800, height: 1800 };
    const step = finite(dt) && dt > 0 ? dt : (maps.serverTickSec || 0.05);
    const fuse = finite(fuseMs) && fuseMs > 0 ? fuseMs / 1000 : null;
    const end = Math.min(finite(tMax) && tMax > 0 ? tMax : 4.5, fuse ?? 8);
    const ceil = maps.ceilingY; // moldura nativa não confirmada no frame do replay
    const T = terrain && finite(terrain.w) ? terrain : null;
    const pts = [{ t: 0, x: launch.x, y: launch.y }];
    let stop = null;
    for (let t = step; t <= end + 1e-9; t += step) {
      const x = launch.x + vx * t + .5 * ax * t * t, y = launch.y + vy * t + .5 * ay * t * t;
      const prev = pts[pts.length - 1];
      if (T) {
        const dist = Math.hypot(x - prev.x, y - prev.y), n = Math.max(1, Math.ceil(dist / 8));
        for (let k = 1; k <= n; k++) {
          const cx = prev.x + (x - prev.x) * k / n, cy = prev.y + (y - prev.y) * k / n;
          if (terrainSolid(T, cx, cy)) { pts.push({ t: +(t - step + step * k / n).toFixed(4), x: cx, y: cy }); stop = 'terrain'; break; }
        }
        if (stop) break;
      }
      pts.push({ t: +t.toFixed(4), x, y });
      if (x < -100 || x > geo.width + 100) { stop = stop || 'bounds-x'; break; }
      if (y > geo.height + 250) { stop = stop || 'below-map'; break; }
      if (finite(ceil) && y < ceil) { stop = stop || 'ceiling'; break; }
    }
    return { pts, stop };
  }

  // Nak T2: fase de perfuração só começa numa máscara de terreno VALIDADA.
  // No subsolo, vx permanece aproximadamente constante e ay=-1440 (shot-specials).
  // Emergência: primeiro retorno para pixel não sólido em movimento ascendente.
  function simulateNakDig({vx,vy,ax,ay,launch,mapId,terrain,maxMs,accelerationY,flightPath}){
    // Zonas especiais mudam a trajetória aérea ANTES do contato. Reutilizar
    // este voo projetado, nunca apagar a fase subterrânea do Nak T2.
    const projected=Array.isArray(flightPath)&&flightPath.length>1;
    const flight=projected?clipProjectilePath(flightPath,terrain,mapId):
      simulate({vx,vy,ax,ay,launch,mapId,terrain,tMax:8});
    if(flight.stop!=='terrain'||!terrain)return {...flight,nak:{stage:'flight-only',verified:false}};
    const entry=flight.pts[flight.pts.length-1],prior=flight.pts[flight.pts.length-2];
    // Após tornado/espelho, a velocidade na entrada não é mais a do
    // lançamento. Reconstruir a tangente local APENAS neste caso.
    const deltaT=prior?entry.t-prior.t:0;
    const vxDig=projected&&deltaT>1e-6?(entry.x-prior.x)/deltaT:vx+ax*entry.t;
    const vyDig=projected&&deltaT>1e-6?(entry.y-prior.y)/deltaT:vy+ay*entry.t;
    const gravity=finite(accelerationY)?accelerationY:-1440;
    const max=Math.max(.1,Math.min(8,(finite(maxMs)?maxMs:8000)/1000));
    const pts=flight.pts.slice(),step=1/60;
    let last=entry,deep=entry,emerge=null;
    for(let elapsed=step;elapsed<=max+1e-8;elapsed+=step){
      const pos={t:+(entry.t+elapsed).toFixed(6),x:entry.x+vxDig*elapsed,
        y:entry.y+vyDig*elapsed+.5*gravity*elapsed*elapsed};
      const dist=Math.hypot(pos.x-last.x,pos.y-last.y),segments=Math.max(1,Math.ceil(dist));
      let exited=false;
      for(let k=1;k<=segments;k++){
        const f=k/segments,x=last.x+(pos.x-last.x)*f,y=last.y+(pos.y-last.y)*f;
        const dt=elapsed-step+step*f;
        if(vyDig+gravity*dt<0 && x>=0 && x<terrain.w && y>=0 && y<terrain.h && !terrainSolid(terrain,x,y)){
          emerge={t:entry.t+dt,x,y};exited=true;break;
        }
      }
      if(pos.y>deep.y && !exited)deep=pos;
      if(exited){pts.push(emerge);break;}
      pts.push(pos);last=pos;
    }
    return {pts,stop:emerge?'nak-emerged':'nak-dig-unresolved',
      nak:{stage:emerge?'emerged':'unresolved',verified:!!emerge,entry,deepest:deep,
        emerge,accelerationY:gravity,vxDig,vyDig}};
  }

  // Mirror: two confirmed Nak reflections at the plane center +/-25.
  // A reflection happens on the next 60-Hz tick, not at size/4 (tornado rule).
  // Only the horizontal component is mirrored; unsupported multiple hits are skipped.
  function projectMirror(path,zones){
    if(!Array.isArray(path)||path.length<2)return {path,used:false};
    const candidates=(Array.isArray(zones)?zones:[]).filter(z=>z?.kind==='mirror'&&finite(z.x));
    if(!candidates.length)return {path,used:false};
    const sample=t=>{
      for(let i=1;i<path.length;i++){
        const a=path[i-1],b=path[i];if(t>b.t+1e-8)continue;
        const f=clip((t-a.t)/Math.max(1e-9,b.t-a.t),0,1);
        return {t,x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f};
      }
      return path[path.length-1];
    };
    let first=null;
    for(const zone of candidates)for(let i=1;i<path.length;i++){
      const a=path[i-1],b=path[i],dx=b.x-a.x;
      if(Math.abs(dx)<1e-9)continue;
      const dir=Math.sign(dx),plane=zone.x-dir*25;
      if((a.x-plane)*dir>0||(b.x-plane)*dir<0)continue;
      const crossing=a.t+(b.t-a.t)*(plane-a.x)/dx;
      const tick=Math.ceil(crossing*60-1e-8)/60;
      if(tick>path[path.length-1].t+1e-8)continue;
      if(!first||tick<first.tick)first={tick,plane,zone};
      break;
    }
    if(!first)return {path,used:false};
    const at=sample(first.tick),result=path.filter(p=>p.t<first.tick-1e-8);
    result.push({t:first.tick,x:first.plane,y:at.y});
    for(const p of path){if(p.t<=first.tick+1e-8)continue;
      result.push({...p,x:first.plane-(p.x-at.x)});
    }
    return {path:result,used:true,reflectionAt:first.tick,plane:first.plane};
  }

  // Colisão de cada uma das 3 trajetórias do Trico T2, independentemente.
  // Amostragem de até 8 px por segmento, usando a mesma máscara do simulador.
  function clipProjectilePath(points,terrain,mapId){
    if(!terrain||!Array.isArray(points)||!points.length)return {pts:points||[],stop:null};
    const pts=[points[0]],geo=mapOf(mapId)||{width:1800,height:1800};
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i],dist=Math.hypot(b.x-a.x,b.y-a.y),n=Math.max(1,Math.ceil(dist/8));
      for(let j=1;j<=n;j++){
        const f=j/n,x=a.x+(b.x-a.x)*f,y=a.y+(b.y-a.y)*f;
        if(terrainSolid(terrain,x,y)){
          pts.push({t:a.t+(b.t-a.t)*f,x,y});return {pts,stop:'terrain'};
        }
      }
      pts.push(b);
      if(b.x < -100 || b.x > geo.width+100)return {pts,stop:'bounds-x'};
      if(b.y > geo.height+250)return {pts,stop:'below-map'};
    }
    return {pts,stop:null};
  }

  // Sem terreno, a menor distância de TODA a parábola cria falsos
  // "quase acertos" para Nak T2: o projétil cavaria antes desse ponto.
  // Usar a primeira passagem DESCENDENTE pela altura do alvo somente como
  // referência horizontal de entrada, NÃO como saída ou dano calculado.
  function nakT2UnverifiedDistance(pts,target){
    for(let i=1;i<pts.length;i++){
      const a=pts[i-1],b=pts[i],dy=b.y-a.y;
      if(dy<=1e-8||target.y<Math.min(a.y,b.y)||target.y>Math.max(a.y,b.y))continue;
      const f=clip((target.y-a.y)/dy,0,1),x=a.x+(b.x-a.x)*f;
      return {d:Math.abs(x-target.x),x,y:target.y,t:a.t+(b.t-a.t)*f};
    }
    // Sem sequer um cruzamento descendente: referência INCOMPLETA.
    // A penalidade é apenas para seleção conservadora de força; não indica erro real.
    const last=pts[pts.length-1],fallback=minDistToTarget(pts,target);
    return {...fallback,d:fallback.d+100,unresolved:true};
  }

  function minDistToTarget(pts, target) {
    let best = { d: Infinity, x: pts[0].x, y: pts[0].y, t: 0 };
    for (let i = 1; i < pts.length; i++) {
      const r = segDist(target.x, target.y, pts[i - 1].x, pts[i - 1].y, pts[i].x, pts[i].y);
      if (r.d < best.d) best = { d: r.d, x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * r.t, y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * r.t, t: pts[i].t };
    }
    return best;
  }

  // Checagem do terreno contra impactos reais: fração de impactos em pixel sólido.
  function terrainCheck(terrain, impacts) {
    if (!terrain || !Array.isArray(impacts) || !impacts.length) return null;
    let solid = 0, total = 0;
    for (const p of impacts) {
      const x = Array.isArray(p) ? p[0] : p.x, y = Array.isArray(p) ? p[1] : p.y;
      if (!finite(x) || !finite(y)) continue;
      total++;
      if (terrainSolid(terrain, x, y) || terrainSolid(terrain, x, y - 2) || terrainSolid(terrain, x, y + 2)) solid++;
    }
    return total ? { total, solid, ratio: +(solid / total).toFixed(3) } : null;
  }

  function solve(o = {}) {
    const warnings = [];
    const shot = o.shot || 'shot1';
    const tricoT2=tricoT2Of(o.mobile,shot),tricoSS=tricoSSOf(o.mobile,shot),turtleT2=turtleT2Of(o.mobile,shot),turtleSS=turtleSSOf(o.mobile,shot),boomer=boomerOf(o.mobile),nakT2=String(o.mobile||'').toLowerCase()==='nak'&&shot==='shot2',nakSS=String(o.mobile||'').toLowerCase()==='nak'&&shot==='ss';
    if(!['shot1','shot2','ss'].includes(shot)) return {ok:false,reason:'Tipo de tiro desconhecido.'};
    const modelGeneric=String(o.mobile||'').toLowerCase()!=='trico'||(shot!=='shot1'&&!tricoT2&&!tricoSS);
    const specialGeneric=shot!=='shot1'&&!tricoT2&&!tricoSS;
    if(tricoT2&&!globalThis.GBWTricoT2?.expand) return {ok:false,reason:'Módulo do Trico T2 ausente.'};
    if(boomer&&!globalThis.GBWBoomer?.predict) return {ok:false,reason:'Módulo de curva do Boomer ausente.'};
    const mp = mobileOf(o.mobile);
    if (!mp) return { ok: false, reason: 'Móvel desconhecido: ' + String(o.mobile) };
    const sp = specialsOf(o.mobile);
    const spec = sp?.shots?.[shot] || null;
    if (!o.self || !finite(o.self.x) || !finite(o.self.y)) return { ok: false, reason: 'Sem posição própria.' };
    if (!o.target || !finite(o.target.x) || !finite(o.target.y)) return { ok: false, reason: 'Sem alvo confirmado.' };
    const wind = o.wind || { power: 0, angleDeg: 0 };
    const maps = globalThis.GBWMaps || {};
    const rear = sp?.firingSide === 'rear';
    if (rear) warnings.push('FiringSide rear (Aduka/Nak): direção efetiva invertida pelo cliente.');
    // Clamp: bounds ao vivo (angleBounds do jogo) > trueAngle da tabela.
    let angle = finite(o.angle) ? o.angle : 45, clamped = false;
    const bnds = Array.isArray(o.bounds) && o.bounds.length === 2 ? o.bounds
      : (Array.isArray(spec?.angleRange) ? spec.angleRange : (mp?.shots?.[shot]?.range || null));
    if (Array.isArray(bnds)) {
      const c = clip(angle, bnds[0], bnds[1]);
      if (c !== angle) { clamped = true; warnings.push('Ângulo de controle limitado a [' + bnds[0] + ',' + bnds[1] + '].'); }
      angle = c;
    } else angle = clip(angle, 0, 90);
    if (o.bounds) warnings.push('Clamp por angleBounds ao vivo.');
    const facing = o.facing === 'right' ? 'right' : 'left';
    const tilt = finite(o.tilt) ? o.tilt : null;
    const useAuthoritative = tilt !== null;
    if (!useAuthoritative) warnings.push('Sem bodyTilt: direção por viés aprendido (menos precisa em ladeira).');
    // Origem: override > mediana launchOffset LIVE > muzzle/aim com tilt > posição.
    let launch = null, launchSrc = 'self';
    if (o.launch && finite(o.launch.x) && finite(o.launch.y)) {
      launch={x:o.launch.x,y:o.launch.y}; launchSrc='override';
    } else if((tricoT2||tricoSS||modelGeneric) && useAuthoritative) {
      // Não reutilizar mediana de muzzle de ladeiras diferentes.
      // A rotação pelo tilt atual reproduz (dx=25,dy=-43) no tiro F49.
      const cart=aimToCart(spec?.aimOffset,spec?.muzzle || mp?.muzzle);
      launch=sourcePoint(o.self,cart.x,cart.y,facing,tilt);
      launchSrc='muzzle+tilt-atual';
    } else {
      const offs = (Array.isArray(o.liveBias || o.live) ? (o.liveBias || o.live) : [])
        .filter(e => e && e.launchOffset && finite(e.launchOffset.dx) && finite(e.launchOffset.dy) &&
          String(e.mobile || o.mobile) === String(o.mobile) && e.shot === shot);
      const mdx=median(offs.map(e=>e.launchOffset.dx)),mdy=median(offs.map(e=>e.launchOffset.dy));
      if(mdx!==null&&offs.length>=2){ launch={x:o.self.x+mdx,y:o.self.y+mdy}; launchSrc='live-median('+offs.length+')'; }
      else {
        const cart=aimToCart(spec?.aimOffset,spec?.muzzle || mp?.muzzle);
        launch=sourcePoint(o.self,cart.x,cart.y,facing,tilt||0);
        launchSrc='muzzle+tilt';
        warnings.push('Origem sem calibração ('+launchSrc+'): valide no backtest.');
      }
    }
    const blast = finite(o.blast) && o.blast > 0 ? o.blast : ((turtleSS?spec?.split?.childBlastRadius:null) || spec?.blastRadius || mp?.shots?.[shot]?.blast || 35);
    const fuseMs = spec?.fuseMs || null;
    // Random zones receive tornado physics ONLY when the explicit variant says tornado.
    const activeZones=!!o.tornadoProjection&&Array.isArray(o.weatherZones)?o.weatherZones:[];
    const tornadoZones=activeZones.filter(z=>(z?.kind==='tornado'||(z?.kind==='random'&&z.variant==='tornado'))&&finite(z.x)&&finite(z.size)&&z.size>0)
      .map(z=>({...z,kind:'tornado'}));
    const mirrorZones=activeZones.filter(z=>(z?.kind==='mirror'||(z?.kind==='random'&&z.variant==='mirror'))&&finite(z.x)).map(z=>({...z,kind:'mirror'}));
    // Zones never change an ordinary shot merely because they exist on the map.
    // Check each candidate's actual, terrain-limited path below.
    const mirrorPossible=mirrorZones.length>0&&!tricoT2&&!turtleT2&&!turtleSS&&!boomer;
    // Trico T2: tornado moves the ballistic CENTER, and the three real
    // projectiles retain their original phase offsets around that center.
    const tornadoPossible=tornadoZones.length>0&&!turtleT2&&!turtleSS&&!boomer;
    const terrain = o.terrain?.bytes instanceof Uint8Array ? o.terrain :
      (typeof o.terrain?.bits==='string'?decodeTerrain(o.terrain.bits,o.terrain.w,o.terrain.h):
      (typeof o.terrainBits==='string'?decodeTerrain(o.terrainBits,o.terrainW,o.terrainH):null));
    if ((o.terrainBits||o.terrain?.bits) && !terrain) warnings.push('Bitmask de terreno inválida; seguindo sem terreno.');
    const nakTerrainProvisional=nakT2&&!!terrain&&o.terrainVerified===false;
    if(nakTerrainProvisional)warnings.push('Nak T2: máscara do mapa capturada, mas ainda NÃO validada; saída subterrânea só como prévia, sem confirmar acerto.');
    if (!terrain) warnings.push(nakT2?'Nak T2 sem terreno: força baseada apenas na passagem descendente; saída e dano NÃO previstos.':'Sem terreno: acerto = proximidade; colina no caminho não é detectada.');
    if(nakT2&&!terrain)warnings.push('Nak T2: sem terreno validado, perfuração/saída não podem ser previstas; nenhuma confirmação de acerto.');
    if(nakSS)warnings.push('Nak SS: projétil atravessa o terreno; contatos e dano NÃO validados.');
    const group = o.group || 'auto', live = Array.isArray(o.live) ? o.live : [];
    const boomerFit=boomer?globalThis.GBWBoomer.calibrate(live):null;
    const Phys = globalThis.GBWPhysics;
    if (!Phys) return { ok: false, reason: 'GBWPhysics indisponível.' };
    const evalPower = (p,boomerFull=false) => {
      // Trico SS tem o mesmo projétil balístico do T1; o burst radial
      // acontece APÓS o contato. Em vez de inventar coeficientes de voo,
      // usar a calibração de velocidade do T1 (2 SS reais confirmam a escala).
      const flightShot=(tricoSS||turtleSS)?'shot1':shot;
      const measuredWorld=useAuthoritative?worldAngle(angle,facing,rear?'rear':'front',tilt):
        ((rear&&String(o.mobile||'').toLowerCase()==='aduka')?
          (facing==='right'?180-angle:angle):(facing==='right'?angle:180-angle));
      const pr = modelGeneric ? estimateREA({mobile:o.mobile,shot:flightShot,power:p,angle,
        worldAngle:measuredWorld,facing,wind,live,mp,spec}) :
        Phys.predict({shot:flightShot,mobile:o.mobile,angle,realAngle:useAuthoritative,
          worldAngle:measuredWorld,power:p,wind,facing,group,live});
      if (!pr?.ok) return null;
      let vx = pr.vx, vy = pr.vy, dirNote = 'bias-aprendido';
      if (useAuthoritative && !pr.calibratedWorld) {
        const w = measuredWorld +
          (String(o.mobile||'').toLowerCase()==='trico' ? (pr.worldCorrectionDeg||0) : 0);
        const speed = Math.hypot(pr.vx, pr.vy);
        vx = speed * Math.cos(w * DEG); vy = -speed * Math.sin(w * DEG);
        dirNote = 'worldAngle=' + w.toFixed(1);
      } else if (pr.calibratedWorld) {
        dirNote='worldAngle=' + measuredWorld.toFixed(1) + ' (componentes calibradas)';
      }
      // O T2 do Trico tem um projétil balístico e dois espirais antissimétricos.
      // Neles, a máscara deve interromper cada projétil independentemente.
      const bTrace=boomer?globalThis.GBWBoomer.predict({power:p,
        worldAngle:useAuthoritative?worldAngle(angle,facing,rear?'rear':'front',tilt):
          (facing==='right'?angle:180-angle),launch,wind,shot,mapWidth:mapOf(o.mapId)?.width,
        mapHeight:mapOf(o.mapId)?.height,fit:boomerFit,fullVolley:boomerFull}):null;
      // Simulate the unchanged/terrain-aware flight FIRST. This path decides if
      // a weather effect is reachable, rather than the zone's mere presence.
      let sim=bTrace?{pts:bTrace.pts,stop:bTrace.stop}:nakT2&&terrain?
        simulateNakDig({vx,vy,ax:pr.ax,ay:pr.ay,launch,mapId:o.mapId,terrain,
          maxMs:spec?.digs?.maxMs,accelerationY:spec?.digs?.accelerationY}):
        simulate({vx,vy,ax:pr.ax,ay:pr.ay,launch,mapId:o.mapId,fuseMs,tMax:(nakT2||String(o.mobile).toLowerCase()==='armor'&&shot==='shot1')?8:4.5,
          terrain:(tricoT2||turtleT2||nakSS||nakT2)?null:terrain});
      let projectilePaths=tricoT2?globalThis.GBWTricoT2.expand(sim.pts,facing):null;
      const turtleTracks=turtleT2?globalThis.GBWTurtleT2?.expand(sim.pts,
        useAuthoritative?worldAngle(angle,facing,rear?'rear':'front',tilt):angle,wind,
        {vx,vy,ax:pr.ax,ay:pr.ay}):null;
      let turtleSplit=null;
      if(turtleSS){
        // A trajetória principal termina ao dividir aos 2100 ms. Cada gota
        // é testada separadamente contra o terreno, sem alterar outros SS.
        const parent=sim.pts.filter(p=>p.t<=2.10001);
        if(parent.length&&parent.at(-1).t>=2.099){
          turtleSplit=globalThis.GBWTurtleT2?.splitSS(parent,{vx,vy,ax:pr.ax,ay:pr.ay},terrain,o.mapId,clipProjectilePath);
        }
      }
      if(turtleTracks?.paths)projectilePaths=turtleTracks.paths;
      if(turtleSplit?.paths)projectilePaths=turtleSplit.paths;
      if(bTrace?.paths)projectilePaths=bTrace.paths;
      // Quando o bundle fornece cadence/ângulo/velocidade, projetar cada
      // lançamento. Valores não publicados ficam neutros; jamais inventar
      // uma oscilação para criar falsas trajetórias separadas.
      const hasGenericVolley=!tricoT2 && !turtleT2 && !turtleSS && !boomer &&
        Array.isArray(spec?.volleyPlan) && spec.volleyPlan.length>1;
      const buildGenericVolley=(flightTerrain)=>spec.volleyPlan.slice(0,10).map((volley,index)=>{
          const angOff=finite(volley.worldAngleOff)?volley.worldAngleOff:0;
          const speedOff=finite(volley.speedOff)?volley.speedOff:0;
          const speed=Math.max(0,Math.hypot(vx,vy)+speedOff);
          const baseWorld=useAuthoritative?worldAngle(angle,facing,rear?'rear':'front',tilt):
            Math.atan2(-vy,vx)/DEG;
          const world=(baseWorld+angOff)*DEG;
          const v=simulate({vx:speed*Math.cos(world),vy:-speed*Math.sin(world),
            ax:pr.ax,ay:pr.ay,launch,mapId:o.mapId,fuseMs,tMax:(nakT2||String(o.mobile).toLowerCase()==='armor'&&shot==='shot1')?8:4.5,terrain:flightTerrain});
          const delay=finite(volley.delayMs)?volley.delayMs/1000:0;
          return {index,path:v.pts.map(z=>({...z,t:z.t+delay})),stop:v.stop,delayMs:delay*1000,
            curvePartial:!!spec.weave};
        });
      if(hasGenericVolley)projectilePaths=buildGenericVolley(terrain);
      // A power candidate without an actual crossing MUST remain exactly the
      // original ballistic/terrain solution, even with zones elsewhere on the map.
      // Tornado/espelho só atuam enquanto o Nak T2 está no ar.
      // Não confundir a subida subterrânea com um cruzamento de zona.
      const nakAirPath=nakT2&&terrain&&sim.nak?.entry?
        sim.pts.filter(pt=>pt.t<=sim.nak.entry.t+1e-8):sim.pts;
      const initialPaths=tricoT2?[sim.pts]:
        (projectilePaths?.length?projectilePaths.map(q=>q.path):[nakAirPath]);
      const mirrorEnabled=mirrorPossible&&initialPaths.some(path=>projectMirror(path,mirrorZones).used);
      const tornadoEnabled=tornadoPossible&&!!globalThis.GBWTornadoProjection?.project&&
        initialPaths.some(path=>globalThis.GBWTornadoProjection.project(path,tornadoZones,{verticalHold:true,armor:String(o.mobile).toLowerCase()==='armor'&&shot==='shot1'}).used);
      if(mirrorEnabled||tornadoEnabled){
        // The weather changes the flight after entry. Rebuild the uninterrupted
        // candidate only if the normal flight actually reaches the zone, then
        // test terrain collisions again AFTER applying the weather effect.
        sim=simulate({vx,vy,ax:pr.ax,ay:pr.ay,launch,mapId:o.mapId,fuseMs,tMax:(nakT2||String(o.mobile).toLowerCase()==='armor'&&shot==='shot1')?8:4.5,terrain:null});
        if(hasGenericVolley)projectilePaths=buildGenericVolley(null);
      }
      let usedMirror=false,usedTornado=false;
      if(mirrorEnabled){
        if(projectilePaths){for(const q of projectilePaths){const r=projectMirror(q.path,mirrorZones);
          q.path=r.path;if(r.used){q.stop='mirror-reflected';usedMirror=true;}
          if(!nakSS&&!nakT2){const clipped=clipProjectilePath(q.path,terrain,o.mapId);q.path=clipped.pts;q.stop=clipped.stop||q.stop;}
        }}else{
          const r=projectMirror(sim.pts,mirrorZones);sim.pts=r.path;
          if(r.used){sim.stop='mirror-reflected';usedMirror=true;}
          if(!nakSS&&!nakT2){const clipped=clipProjectilePath(sim.pts,terrain,o.mapId);sim.pts=clipped.pts;sim.stop=clipped.stop||sim.stop;}
        }
      }
      if(tornadoPossible&&(tornadoEnabled||usedMirror)&&globalThis.GBWTornadoProjection?.project){
        // Own Kalsiddon crossings show gravity paused inside the tornado,
        // similarly to Aduka. Opt-in stays experimental for other mobiles.
        const tornadoOptions={verticalHold:true,armor: String(o.mobile).toLowerCase()==='armor'&&shot==='shot1'};
        // Apply the same boundary crossings to each generic volley projectile;
        // only after that recheck terrain on the projected path.
        if(tricoT2){
          // Never project the two Trico waves independently: this would
          // distort their phase and manufacture extra visual curves.
          const projected=globalThis.GBWTornadoProjection.project(sim.pts,tornadoZones,tornadoOptions);
          sim.pts=projected.path;if(projected.used)usedTornado=true;
          projectilePaths=globalThis.GBWTricoT2.expand(sim.pts,facing);
        }else if(projectilePaths){for(const q of projectilePaths){
          const projected=globalThis.GBWTornadoProjection.project(q.path,tornadoZones,tornadoOptions);
          q.path=projected.path;if(projected.used)usedTornado=true;
          if(!nakSS&&!nakT2){const clipped=clipProjectilePath(q.path,terrain,o.mapId);
            q.path=clipped.pts;q.stop=clipped.stop;}
        }}else{
          const projected=globalThis.GBWTornadoProjection.project(sim.pts,tornadoZones,tornadoOptions);
          sim.pts=projected.path;if(projected.used)usedTornado=true;
          if(!nakSS&&!nakT2){const clipped=clipProjectilePath(sim.pts,terrain,o.mapId);
            sim.pts=clipped.pts;sim.stop=clipped.stop;}
        }
      }
      // Antes esta combinação perdia totalmente a simulação de escavação:
      // ao cruzar a zona, o solver trocava o Nak T2 por uma parábola sem solo.
      if(nakT2&&terrain&&(mirrorEnabled||tornadoEnabled)){
        sim=simulateNakDig({vx,vy,ax:pr.ax,ay:pr.ay,launch,mapId:o.mapId,terrain,
          maxMs:spec?.digs?.maxMs,accelerationY:spec?.digs?.accelerationY,
          flightPath:sim.pts});
      }
      if((tricoT2||turtleT2||boomer)&&projectilePaths){
        for(const q of projectilePaths){
          const clipped=clipProjectilePath(q.path,terrain,o.mapId);
          q.path=clipped.pts;q.stop=clipped.stop;
        }
      }
      const base=projectilePaths?.length?projectilePaths[0].path:sim.pts;
      const scored=projectilePaths?.length?projectilePaths.map(q=>({index:q.index,
        ...minDistToTarget(q.path,o.target)})):[];
      const minBest=nakT2?(sim.nak?.verified&&sim.nak?.emerge?
        {d:Math.hypot(sim.nak.emerge.x-o.target.x,sim.nak.emerge.y-o.target.y),
          x:sim.nak.emerge.x,y:sim.nak.emerge.y,t:sim.nak.emerge.t}:
        nakT2UnverifiedDistance(sim.pts,o.target)):
        scored.length?scored.reduce((a,b)=>a===null||b.d<a.d?b:a,null):minDistToTarget(sim.pts,o.target);
      const hitCount=(tricoT2||turtleT2||turtleSS)?scored.filter(z=>z.d<=blast).length:null;
      const totalMiss=(tricoT2||turtleSS)?scored.reduce((a,z)=>a+Math.max(0,z.d-blast),0):null;
      const maxDistance=(tricoT2||turtleSS)?Math.max(...scored.map(z=>z.d)):null;
      const totalDistance=(tricoT2||turtleSS)?scored.reduce((a,z)=>a+z.d,0):null;
      return {pr,pts:base,stop:projectilePaths?.length?projectilePaths[0].stop:sim.stop,
        nak:sim.nak||null,zoneEffects:{mirror:usedMirror,tornado:usedTornado},
        turtleTracks,turtleSplit,...(boomer?{bTrace}:{}),
        dirNote,projectilePaths,scored,hitCount,totalMiss,maxDistance,totalDistance,best:minBest};
    };
    function better(a,b){
      if(!a)return false;
      if(!b)return true;
      if(!tricoT2&&!turtleT2&&!turtleSS)return a.best.d<b.best.d;
      if(turtleT2){
        const h1=a.hitCount||0,h2=b.hitCount||0;
        if(h1!==h2)return h1>h2;
        return a.best.d<b.best.d;
      }
      if(turtleSS){
        const h1=a.hitCount||0,h2=b.hitCount||0;
        if(h1!==h2)return h1>h2;
        return a.best.d<b.best.d;
      }
      // Preferir acertar 3/3, depois 2/3, depois 1/3.
      if(a.hitCount!==b.hitCount)return a.hitCount>b.hitCount;
      if(a.hitCount===0)return a.best.d<b.best.d;
      if(Math.abs(a.totalMiss-b.totalMiss)>1e-7)return a.totalMiss<b.totalMiss;
      if(Math.abs(a.maxDistance-b.maxDistance)>1e-7)return a.maxDistance<b.maxDistance;
      return a.totalDistance<b.totalDistance;
    }
    let best = null, bestP = 0;
    // Preserve the legacy Aduka-only override. The separate, opt-in and
    // bounded multi-mobile calibration path uses autoCalibratedPower, only
    // supplied by the guarded HUD correction after five matching own shots.
    const adukaForced=String(o.mobile||'').toLowerCase()==='aduka'&&shot==='shot2'&&
      finite(o.calibratedPower)&&o.calibratedPower>=1&&o.calibratedPower<=100;
    const guardedForced=finite(o.autoCalibratedPower)&&o.autoCalibratedPower>=1&&o.autoCalibratedPower<=100;
    const forced=adukaForced||guardedForced;
    if(forced){bestP=guardedForced?o.autoCalibratedPower:o.calibratedPower;best=evalPower(bestP);}
    else{
      for (let p = 1; p <= 100; p += (modelGeneric?2:1)) { const r=evalPower(p);if(better(r,best)){best=r;bestP=p;} }
    }
    if (!best) return { ok: false, reason: 'Sem amostras para prever (predict falhou).' };
    if(!forced)for (let p = Math.max(1,bestP-2); p <= Math.min(100,bestP+2); p+=(modelGeneric?.5:.25)){
      const r=evalPower(Math.round(p*100)/100);
      if(better(r,best)){best=r;bestP=r.pr.power;}
    }
    if(boomer){ const detailed=evalPower(bestP,true); if(detailed)best=detailed; }
    const power = Math.round(bestP * 4) / 4;
    // Nak T2: only a verified emergence can be scored as an impact candidate.
    // Nak SS: ghost contacts/damage are not reconstructed, so no guaranteed hit.
    const nakImpactReliable=!(nakT2||nakSS)||(nakT2&&!nakTerrainProvisional&&!best.zoneEffects.mirror&&!best.zoneEffects.tornado&&!!best.nak?.verified);
    const hit = best.best.d <= blast && nakImpactReliable;
    const predictedHits=tricoT2?best.hitCount:null;
    const projectileDistances=tricoT2?best.scored.map(z=>({index:z.index,distance:+z.d.toFixed(2),withinRadius:z.d<=blast})):null;
    // Explain special physics only when the selected trajectory really used it.
    if(best.zoneEffects.tornado)warnings.push(String(o.mobile||'').toLowerCase()==='aduka'&&shot==='shot2'?
      'TORNADO EXPERIMENTAL Aduka T2: zona cruzada; múltiplas zonas e desaparecimento em pleno voo ainda não validados.':
      'TORNADO EXPERIMENTAL: zona cruzada; modelo ainda não validado para todos os móveis.');
    if(best.zoneEffects.mirror)warnings.push('ESPELHO experimental: trajetória refletida no plano central ±25; somente 2 casos Nak confirmados.');
    if(best.zoneEffects.mirror&&best.zoneEffects.tornado)warnings.push('Espelho + tornado: interação simultânea não calibrada.');
    if (!hit) warnings.push('Sem solução dentro do raio (' + blast + '): ajuste o ângulo.');
    if(tricoT2){
      warnings.unshift('Trico T2: fases dependem da direção; otimização maximiza bolas dentro do raio, sem garantir 3/3.');
      if(predictedHits<3)warnings.push('No ângulo atual o solver prevê '+predictedHits+'/3; ajuste o ângulo para buscar convergência maior.');
    }
    if(turtleSS){
      warnings.unshift(best.turtleSplit?.warning||'Turtle SS: voo principal calibrado, dispersão das gotas ainda estimada.');
    }
    if(turtleT2){
      warnings.unshift(best.turtleTracks?.warning||'Turtle T2: oscilação de dois projéteis experimental.');
      if((Number(wind.power)||0)>14)warnings.push('Turtle T2: vento acima das amostras disponíveis (máximo observado: 14).');
    }
    if(String(o.mobile||'').toLowerCase()==='turtle'&&shot==='shot1'){
      const measured=live.filter(q=>q.mobile==='turtle'&&q.shot==='shot1'&&q.fit&&Number.isFinite(q.worldAngle));
      if(!measured.length)warnings.push('Turtle T1: direção/força estimadas com amostras; conferir em partida real.');
    }
    if(nakT2){warnings.unshift(best.nak?.verified?
      (nakTerrainProvisional?'Nak T2: saída do solo apenas PROVISÓRIA (máscara ainda sem confirmação por tiros reais).':'Nak T2: retorno do subsolo previsto por máscara VALIDADA (candidato de impacto, não dano confirmado).'):
      'Nak T2: força aproximada pela passagem descendente na altura do alvo; sem terreno/saída válida, distância NÃO é previsão de impacto.');}
    if(nakSS)warnings.unshift('Nak SS: voo fantasma atravessa solo; contatos e dano não simulados.');
    if(tricoSS)warnings.unshift('Trico SS: voo balístico calibrado a partir do T1; 8 explosões radiais são efeito visual após impacto, não projéteis.');
    if(boomer){
      warnings.unshift(best.bTrace?.warning||'Boomer: curva de vento experimental.');
      if(shot==='shot2')warnings.push('Boomer T2: 4 projéteis em intervalos de 100ms; possíveis diferenças individuais não calibradas.');
      if(shot==='ss')warnings.push('Boomer SS: pausa de 500ms após 1540ms de voo simulada; transformação ainda requer validação.');
      if(best.bTrace?.fit?.windObservations===0)warnings.push('Sem tiros reais de Boomer com vento para ajustar força/curva; exporte diagnóstico após disparar.');
    }
    if(modelGeneric){
      warnings.unshift(String(o.mobile||'').toLowerCase()==='kalsiddon'?
        'Kalsiddon: lançamento inicial calibrado; guiagem/divisão ainda NÃO simuladas.':
        'COBERTURA REA EXPERIMENTAL: balística principal estimada; NÃO calibrada para este tiro.');
      const missing=(turtleT2||turtleSS)?specialLimitations({...spec,weave:null,split:null},o.mobile):
        boomer?specialLimitations({...spec,curve:null,transform:null},o.mobile):specialLimitations(spec,o.mobile);
      if(missing.length)warnings.push('Etapas especiais pendentes: '+missing.join(', ')+'.');
      if(!turtleT2&&!turtleSS&&!boomer&&Array.isArray(spec?.volleyPlan)&&spec.volleyPlan.length>1){
        warnings.push(spec.volleyPlan.length+' lançamentos REA; cadência conhecida, desvios sem coeficiente podem sobrepor curvas.');
      }
    }
    return {
      ok: true, hit, shot, angle, clamped, facing, mobile: o.mobile, rear,
      confidence: {
        level: approximationOnly ? "provisional" : modelGeneric ? "experimental-base" : "experimental-specific",
        label: approximationOnly ? "Provisória — aproximação ativa" : modelGeneric ? "Experimental — modelo base" : "Experimental — modelo específico",
        basis: approximationOnly ? "Terreno/efeito especial ou impacto ainda não confirmado." : modelGeneric ? "Cobertura balística genérica; coeficientes não validados para este cenário." : "Modelo específico com limitações descritas nos avisos; não é garantia de acerto.",
        calibratedForCurrentConditions: false
      },
      tilt, dirNote:best.dirNote, stop:best.stop, experimentalSpecial:tricoT2, experimentalSS:tricoSS,
      genericREA:modelGeneric,modelStatus:modelGeneric?'experimental-base':'experimental-specific',
      modelLimitations:modelGeneric?specialLimitations((turtleT2||turtleSS)?{...spec,weave:null,split:null}:
        boomer?{...spec,curve:null,transform:null}:spec,o.mobile):[],
      volleyCount:best.projectilePaths?.length||1,
      turtleT2Approx:turtleT2,turtleSSApprox:turtleSS,
      ...(boomer?{boomerApprox:true,boomerWindSamples:boomerFit?.windObservations??0}:{}),
      turtleT2Confidence:turtleT2?(best.turtleTracks?.accuracy||"indisponível"):null,
      burst:tricoSS?{kind:'staged-radial',count:8,spreadPx:50,visualOnly:true}:null,
      nakDig:nakT2?(best.nak||{stage:terrain?'unresolved':'terrain-unavailable',verified:false}):null,
      ...(nakT2?{nakDistanceMode:best.nak?.verified?(nakTerrainProvisional?'provisional-emergence':'emergence'):'descending-surface-proxy'}:{}),
      ...(nakTerrainProvisional?{terrainPreviewUsed:true}:{}),
      approximationOnly:(nakSS||nakTerrainProvisional||(nakT2&&!best.nak?.verified)|| (nakT2&&(best.zoneEffects.mirror||best.zoneEffects.tornado))),
      zoneEffects:best.zoneEffects,
      projectilePaths:best.projectilePaths||null,predictedHits:(turtleT2||turtleSS?best.hitCount:predictedHits),projectileDistances,
      power, holdMs: +(power / 100 * (maps.chargeFullMs || 2400)).toFixed(0),
      holdSec: +(power / 100 * (maps.chargeFullMs || 2400) / 1000).toFixed(2),
      minDistance: +best.best.d.toFixed(1), blast, launch, launchSrc,
      closest: { x: +best.best.x.toFixed(1), y: +best.best.y.toFixed(1), t: best.best.t },
      closestProjectileIndex:tricoT2?best.best.index:null,
      path:best.pts, vx:best.pr?.vx??null, vy:best.pr?.vy??null, speedRatio:best.pr.speedRatio,
      ax:best.pr.ax, ay:best.pr.ay, mapId: o.mapId || null, fuseMs,
      terrainUsed: !!terrain && !nakSS && !nakTerrainProvisional, boundsUsed: Array.isArray(o.bounds) ? o.bounds : null, warnings,
    };
  }

  globalThis.GBWSolver = Object.freeze({ simulate, solve, segDist, worldAngle, sourcePoint, decodeTerrain, terrainSolid, terrainCheck });
})();
