/* GBW terrain reader (MAIN world, somente leitura).
   Captura a máscara de colisão this.terrain.canvas UMA vez por terrainRevision
   (lastTerrainLog) e emite {terrainRevision,width,height,bits} em base64 1bpp.
   Padrão igual ao camera-live-core: install(Scene) chamado pelo loader da página
   com a classe da cena; registrar em manifest no bloco MAIN. */
(() => {
  "use strict";
  if (window.__GBW_TERRAIN_HOOK_V1__) return;
  const CHANNEL = "__GBW_TERRAIN_V1__";
  const MIN_GAP_MS = 2000,
    MAX_PX = 16000000;
  let sceneSerial = 0;
  const ids = new WeakMap();
  function identity(scene) {
    if (!ids.has(scene)) ids.set(scene, ++sceneSerial);
    return ids.get(scene);
  }
  function eligible(scene) {
    try {
      const ps = [...scene.state.players.entries()];
      return (
        scene.renderSurface === "live" &&
        ps.length >= 2 &&
        ps.some(
          ([id, p]) =>
            id === scene.myId &&
            p.controller === "human" &&
            p.mobileId === "nak",
        )
      );
    } catch {
      return false;
    }
  }
  let lastScene = null,
    cachedRev = null,
    lastSent = 0,
    cachedMap = null,
    cachedPayload = null;
  // Uma revisão pelo comprimento não detecta mudanças no terreno de mesmo tamanho.
  function revisionFingerprint(v) {
    const s = String(v ?? "");
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h = Math.imul(h ^ s.charCodeAt(i), 16777619);
    }
    return "fnv32-" + (h >>> 0).toString(16).padStart(8, "0");
  }
  function status(msg) {
    try {
      window.postMessage(
        {
          channel: CHANNEL,
          type: "hook_status",
          details: { message: String(msg).slice(0, 140), at: Date.now() },
        },
        location.origin,
      );
    } catch {}
  }
  function capture(scene) {
    try {
      if (!eligible(scene)) return null;
      const rev = identity(scene) + ":" + String(scene.lastTerrainLog ?? "");
      const mapId = String(scene.state?.mapId || "").slice(0, 64);
      const now = Date.now();
      if (rev === cachedRev && mapId === cachedMap && cachedPayload)
        return { ...cachedPayload, cached: true };
      const cv = scene.terrain?.canvas;
      const w = cv?.width,
        h = cv?.height;
      if (
        !Number.isInteger(w) ||
        !Number.isInteger(h) ||
        w < 1 ||
        h < 1 ||
        w * h > MAX_PX
      )
        return null;
      const data = scene.terrain.ctx.getImageData(0, 0, w, h).data;
      const packed = new Uint8Array(Math.ceil((w * h) / 8));
      for (let i = 0; i < w * h; i++)
        if (data[i * 4 + 3] > 0) packed[i >> 3] |= 1 << (i & 7);
      let binary = "";
      for (let i = 0; i < packed.length; i += 32768)
        binary += String.fromCharCode(...packed.subarray(i, i + 32768));
      cachedRev = rev;
      cachedMap = mapId;
      lastSent = now;
      // An explicit terrain_request can now recover a snapshot missed during startup.
      cachedPayload = {
        terrainRevision: revisionFingerprint(rev),
        sceneId: identity(scene),
        mapId,
        width: w,
        height: h,
        bits: btoa(binary),
      };
      return { ...cachedPayload, cached: false };
    } catch {
      return null;
    }
  }
  function emitCurrent() {
    if (!lastScene) {
      status("Terreno: cena ainda não vista.");
      return;
    }
    const r = capture(lastScene);
    if (!r) {
      status("Terreno indisponível nesta cena.");
      return;
    }
    try {
      window.postMessage(
        {
          channel: CHANNEL,
          type: "terrain",
          details: { ...r, observedAt: Date.now() },
        },
        location.origin,
      );
    } catch {}
    status(r.cached ? "Terreno: revisão já enviada." : "Terreno capturado.");
  }
  function install(Scene) {
    const p = Scene?.prototype;
    if (!p || typeof p.updateCamera !== "function") return false;
    if (p.__GBW_TERRAIN_V1__) return true;
    const original = p.updateCamera;
    let lastCheck = 0;
    const wrapper = function (...args) {
      const result = Reflect.apply(original, this, args);
      try {
        lastScene = this;
        const now = Date.now();
        if (now - lastCheck > MIN_GAP_MS) {
          lastCheck = now;
          const rev = identity(this) + ":" + String(this.lastTerrainLog ?? "");
          if (
            (rev !== cachedRev ||
              String(this.state?.mapId || "") !== cachedMap) &&
            this.terrain?.canvas
          )
            emitCurrent();
        }
      } catch {}
      return result;
    };
    Object.defineProperty(p, "updateCamera", {
      value: wrapper,
      configurable: true,
      writable: true,
    });
    Object.defineProperty(p, "__GBW_TERRAIN_V1__", {
      value: true,
      configurable: true,
    });
    return true;
  }
  window.addEventListener("message", (e) => {
    if (e.source !== window || e.origin !== location.origin) return;
    if (e.data?.channel !== CHANNEL || e.data?.type !== "terrain_request")
      return;
    emitCurrent();
  });
  Object.defineProperty(window, "__GBW_TERRAIN_HOOK_V1__", {
    value: Object.freeze({
      install,
      identity,
      revision: (scene) =>
        revisionFingerprint(
          identity(scene) + ":" + String(scene.lastTerrainLog ?? ""),
        ),
    }),
    configurable: true,
  });
})();
