(() => {
  "use strict";
  let frame = null,
    at = 0,
    lastFired = null,
    brandHud = null,
    panel,
    overlay,
    status,
    enabled,
    target = null,
    match = null,
    cacheKey = "",
    result = null,
    lastSolve = 0,
    cursor = null,
    guide = null;
  const finite = Number.isFinite;
  window.addEventListener("message", (e) => {
    if (e.source !== window || e.origin !== location.origin) return;
    const m = e.data;
    if (m?.channel === "__GBW_CAMERA_LIVE_V29__" && m.type === "camera_live") {
      const d = m.details;
      const players = d?.scenePlayers;
      const wellFormed =
        d && typeof d === "object" &&
        d.sceneType === "live" &&
        Array.isArray(players) && players.length >= 1 && players.length <= 16 &&
        players.every((p) => p && typeof p === "object" &&
          finite(p.x) && finite(p.y) &&
          typeof p.mobile === "string" && p.mobile.length <= 32) &&
        players.some((p) => p.me === true) &&
        typeof d.mapId === "string" && d.mapId.length <= 64 &&
        finite(d.scale) && d.scale > 0 &&
        finite(d.stageWidth) && d.stageWidth > 0 &&
        finite(d.stageHeight) && d.stageHeight > 0;
      if (wellFormed) {
        frame = d;
        at = performance.now();
      } else {
        frame = null;
        reset();
      }
    }
  });
  let terrainCache = null,
    lastTerrainRequest = 0;
  function nakTerrain(c) {
    return valid(c) &&
      c.scenePlayers.find((p) => p.me)?.mobile === "nak" &&
      c.shot === "shot2" &&
      terrainCache?.sceneId === c.terrainSceneId &&
      terrainCache?.revision === c.terrainRevision &&
      terrainCache?.mapId === c.mapId
      ? terrainCache
      : null;
  }
  window.addEventListener("message", (e) => {
    if (
      e.source !== window ||
      e.origin !== location.origin ||
      e.data?.channel !== "__GBW_TERRAIN_V1__" ||
      e.data.type !== "terrain" ||
      !valid(frame)
    )
      return;
    const d = e.data.details;
    if (
      !d ||
      !Number.isInteger(d.width) || d.width < 1 ||
      !Number.isInteger(d.height) || d.height < 1 ||
      d.width * d.height > 16000000 ||
      typeof d.bits !== "string" ||
      d.bits.length > Math.ceil((d.width * d.height) / 8) * 2 + 8 ||
      d.sceneId !== frame.terrainSceneId ||
      d.mapId !== frame.mapId ||
      d.terrainRevision !== frame.terrainRevision
    )
      return;
    const t = GBWSolver.decodeTerrain(d.bits, d.width, d.height);
    if (t) {
      terrainCache = {
        ...t,
        sceneId: d.sceneId,
        revision: d.terrainRevision,
        mapId: d.mapId,
      };
      cacheKey = "";
      result = null;
      console.info(
        "[GBW Nak] Máscara recebida; validação de alinhamento pendente",
        d.width,
        d.height,
      );
    }
  });
  function canvas() {
    return (
      document.querySelector("canvas.gb-battle-canvas") ||
      [...document.querySelectorAll("canvas")]
        .filter(
          (x) =>
            x.width >= 640 &&
            x.height >= 360 &&
            x.getBoundingClientRect().width > 100,
        )
        .sort((a, b) => b.width * b.height - a.width * a.height)[0]
    );
  }
  function valid(c) {
    const players = c?.scenePlayers;
    // Fail closed on stale, partial, or malformed scene snapshots.
    // Multiplayer snapshots are valid; require the local player to be present.
    return (
      c?.sceneType === "live" &&
      Array.isArray(players) &&
      players.length >= 1 &&
      players.length <= 16 &&
      players.every((p) => p && typeof p === "object") &&
      players.some((p) => p.me === true)
    );
  }
  function geometry(c) {
    return (
      [c.worldX, c.worldY, c.scale, c.stageWidth, c.stageHeight].every(
        finite,
      ) &&
      c.scale > 0 &&
      c.stageWidth > 0 &&
      c.stageHeight > 0
    );
  }
  function reset() {
    target = null;
    result = null;
    cacheKey = "";
  }
  function init() {
    status = document.createElement("div");
    enabled = { checked: true };
    overlay = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    overlay.style.cssText =
      "position:fixed;pointer-events:none;z-index:2147483646;overflow:hidden";
    document.body.append(overlay);

    // Persistent on-screen product branding, independent of trajectory state.
    const brand = document.createElement("div");
    brand.setAttribute("role", "group");
    brand.setAttribute("aria-label", "MathMagic Aim telemetry");
    brand.style.cssText =
      "position:fixed;right:12px;bottom:10px;z-index:2147483647;pointer-events:none;" +
      "padding:8px 10px;border:1px solid rgba(140,185,220,.22);border-radius:5px;" +
      "background:rgba(8,14,24,.72);color:#d7e4ef;font:11px/1.55 Arial,sans-serif;" +
      "letter-spacing:.15px;box-shadow:0 2px 8px rgba(0,0,0,.16);min-width:150px";
    const title = document.createElement("div");
    title.textContent = "MathMagic Aim";
    title.style.cssText = "font:600 12px Arial,sans-serif;color:#91cfff;letter-spacing:.3px;margin-bottom:4px";
    brandHud = document.createElement("div");
    brandHud.style.cssText = "color:#c8d4df;font-weight:400;white-space:pre-line";
    brand.append(title, brandHud);
    document.body.append(brand);
    loop();
  }
  window.addEventListener(
    "pointermove",
    (e) => {
      cursor = { clientX: e.clientX, clientY: e.clientY, target: e.target };
    },
    true,
  );
  window.addEventListener("blur", () => {
    cursor = null;
    ctrlCaptured = false;
  });
  let ctrlCaptured = false;
  window.addEventListener(
    "keyup",
    (e) => {
      if (e.key === "Control" && ctrlCaptured) {
        e.preventDefault();
        e.stopImmediatePropagation();
        ctrlCaptured = false;
      }
    },
    true,
  );
  window.addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Escape") {
        reset();
        return;
      }
      if (e.key !== "Control") return;
      if (ctrlCaptured) {
        e.preventDefault();
        e.stopImmediatePropagation();
        return;
      }
      if (e.repeat || !cursor) return;
      const c = frame,
        cv = canvas();
      if (
        !enabled?.checked ||
        panel?.contains(cursor.target) ||
        !valid(c) ||
        !geometry(c) ||
        !cv ||
        performance.now() - at > 1800
      )
        return;
      const r = cv.getBoundingClientRect();
      const { clientX, clientY } = cursor;
      if (
        !r.width ||
        !r.height ||
        clientX < r.left ||
        clientX > r.right ||
        clientY < r.top ||
        clientY > r.bottom
      )
        return;
      e.preventDefault();
      e.stopImmediatePropagation();
      ctrlCaptured = true;
      target = {
        x: (((clientX - r.left) * c.stageWidth) / r.width - c.worldX) / c.scale,
        y:
          (((clientY - r.top) * c.stageHeight) / r.height - c.worldY) / c.scale,
      };
      cacheKey = "";
      result = null;
    },
    true,
  );
  let charge = null,
    altCaptured = false,
    solutionAt = 0,
    pending = null;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const calibrationKey = "gbw-training-space-calibration-v1";
  let lead = 2,
    samples = 0;
  try {
    const saved = JSON.parse(localStorage.getItem(calibrationKey) || "null");
    if (saved && finite(saved.lead)) {
      lead = clamp(saved.lead, 0, 20);
      samples = Number.isInteger(saved.samples) ? saved.samples : 0;
    }
  } catch {}
  window.addEventListener("message", (e) => {
    const m = e.data,
      r = pending;
    if (
      e.source !== window ||
      e.origin !== location.origin ||
      m?.channel !== "GBW_TRAINING_FIRE_V16" ||
      !r ||
      !valid(frame) ||
      !finite(m.power) ||
      m.power < 0 ||
      m.power > 100 ||
      m.at < r.released ||
      m.at - r.released > 1500 ||
      m.shot !== r.shot ||
      m.facing !== r.facing ||
      Math.abs(m.angle - r.angle) > 1.25
    )
      return;
    pending = null;
    const error = m.power - r.power;
    if (r.power > 5 && r.power < 95 && m.power > 0 && m.power < 100) {
      lead = clamp(lead + clamp(error, -8, 8) * 0.45, 0, 20);
      samples++;
      try {
        localStorage.setItem(calibrationKey, JSON.stringify({ lead, samples }));
      } catch {}
    }
    console.info("[GBW Calibration]", {
      desired: r.power,
      sent: m.power,
      error,
      lead,
      samples,
    });
  });
  window.addEventListener("message", (e) => {
    const m = e.data;
    if (e.source !== window || e.origin !== location.origin || m?.channel !== "GBW_TRAINING_FIRE_V16") return;
    if (!finite(m.power) || m.power < 0 || m.power > 100 || !finite(m.angle)) return;
    const self = valid(frame) ? frame.scenePlayers.find((p) => p.me) : null;
    lastFired = { mobile: self?.mobile || "não identificado", angle: m.angle, power: m.power, shot: String(m.shot || "shot1"), at: performance.now() };
  });
  function updateBrandHud() {
    const fresh = valid(frame) && performance.now() - at < 1800;
    const self = fresh ? frame.scenePlayers.find((p) => p.me) : null;
    const mobile = self?.mobile || "Aguardando partida";
    const angle = self && finite(frame.angleWorld) ? `${frame.angleWorld.toFixed(1)}°` : self && finite(frame.angleRaw) ? `${frame.angleRaw.toFixed(1)}° (nativo)` : "—";
    const fired = lastFired && performance.now() - lastFired.at < 1800000
      ? `${lastFired.power.toFixed(1)}% · ${lastFired.shot}` : "Nenhum disparo observado";
    if (brandHud) brandHud.textContent = `Mobile: ${mobile}\nÚltimo ângulo: ${angle}\nÚltima força disparada: ${fired}`;
  }
  function ownTurn() {
    const c = frame;
    return (
      valid(c) &&
      performance.now() - at < 350 &&
      c.phase === "TURN" &&
      c.scenePlayers.filter((p) => p.active).length === 1 &&
      c.scenePlayers.some((p) => p.me && p.active)
    );
  }
  function space(type, cv) {
    cv.dispatchEvent(
      new KeyboardEvent(type, {
        key: " ",
        code: "Space",
        keyCode: 32,
        which: 32,
        bubbles: true,
        cancelable: true,
        composed: true,
      }),
    );
  }
  function finishCharge(reason, learn = false) {
    const run = charge;
    if (!run) return;
    charge = null;
    if (learn) pending = { ...run, released: performance.now() };
    else pending = null;
    space("keyup", run.cv);
    console.info("[GBW Training]", reason);
  }
  function tickCharge() {
    const r = charge;
    if (!r) return;
    const c = frame,
      t = performance.now();
    if (
      !ownTurn() ||
      document.hidden ||
      canvas() !== r.cv ||
      c.shot !== r.shot ||
      c.facing !== r.facing ||
      Math.abs(c.angleRaw - r.angle) > 1.25 ||
      target !== r.target
    ) {
      finishCharge("Carga interrompida; soltura pode disparar");
      return;
    }
    if (c.charging && finite(c.power) && c.power >= 0 && c.power <= 100) {
      r.seen = true;
      if (c.power >= Math.max(0.5, r.power - lead)) {
        finishCharge("Liberação antecipada: " + c.power, true);
        return;
      }
    } else if (r.seen) {
      finishCharge("Carga encerrada pelo jogo");
      return;
    }
    if ((!r.seen && t - r.start > 520) || t - r.start > 5000)
      finishCharge("Limite de segurança; verifique o disparo");
  }
  window.addEventListener(
    "keydown",
    (e) => {
      if (
        e.code !== "AltLeft" ||
        e.ctrlKey ||
        e.shiftKey ||
        e.metaKey ||
        !e.isTrusted
      )
        return;
      if (altCaptured) {
        e.preventDefault();
        e.stopImmediatePropagation();
        return;
      }
      if (
        e.repeat ||
        charge ||
        !ownTurn() ||
        !target ||
        !result?.ok ||
        performance.now() - solutionAt > 250 ||
        !finite(result.power) ||
        result.power < 1 ||
        result.power > 100 ||
        frame.charging ||
        !frame.angleNativeValidated ||
        !finite(frame.angleRaw) ||
        document.hidden ||
        e.target?.closest?.("input,textarea,select,[contenteditable=true]")
      )
        return;
      const cv = document.querySelector("canvas.gb-battle-canvas");
      if (!cv) return;
      const c = frame,
        self = c.scenePlayers.find((p) => p.me);
      if (self.mobile === "nak" && c.shot === "shot2") return;
      const key = JSON.stringify({
        mobile: self.mobile,
        shot: c.shot || "shot1",
        self: { x: self.x, y: self.y },
        target,
        angle: c.angleRaw,
        tilt: c.bodyTilt,
        facing: c.facing,
        wind: { power: c.windPower, angleDeg: c.windAngleDeg },
        bounds: c.angleBounds,
        mapId: c.mapId,
        weatherZones: c.weatherZones,
        weatherRevision: c.weatherRevision,
        tornadoProjection: true,
      });
      if (key !== cacheKey) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      altCaptured = true;
      pending = null;
      charge = {
        cv,
        power: result.power,
        angle: c.angleRaw,
        shot: c.shot,
        facing: c.facing,
        target,
        start: performance.now(),
        seen: false,
      };
      space("keydown", cv);
    },
    true,
  );
  window.addEventListener(
    "keyup",
    (e) => {
      if (e.code === "AltLeft" && altCaptured) {
        altCaptured = false;
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    },
    true,
  );
  window.addEventListener("blur", () => {
    altCaptured = false;
    finishCharge("Janela perdeu foco; soltura pode disparar");
  });
  window.addEventListener("pagehide", () => finishCharge("Página fechada"));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) finishCharge("Aba oculta; soltura pode disparar");
  });
  function hideGuide() {
    if (guide) guide.style.display = "none";
  }
  function showGuide(power, color) {
    if (!finite(power) || power < 0 || power > 100) return false;
    // GBW UI class names can change; try known gauge selectors, then a
    // visible power-row/container as a fallback.
    const selectors = [
      ".powerrow .pgauge", ".pgauge", ".powerrow .power-gauge",
      ".powerrow .powerbar", ".powerrow [role=progressbar]",
      "[aria-label*='power' i]", "[class*='power-gauge' i]",
      "[class*='powerbar' i]", "[class*='gauge' i]"
    ];
    const candidates = selectors.flatMap(s => {
      try { return [...document.querySelectorAll(s)]; } catch { return []; }
    });
    const usable = el => {
      const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
      return r.width >= 70 && r.height >= 4 && r.height <= 80 &&
        r.width < window.innerWidth * .9 && cs.display !== "none" &&
        cs.visibility === "visible" && Number(cs.opacity) > 0;
    };
    let gauge = [...new Set(candidates)].find(usable);
    if (!gauge) {
      const rows = [...document.querySelectorAll(".powerrow, [class*='power-row' i], [class*='power' i]")];
      for (const row of rows) {
        if (!usable(row)) continue;
        const descendants = [...row.querySelectorAll("*")].filter(usable);
        gauge = descendants.sort((a,b) => {
          const ra=a.getBoundingClientRect(), rb=b.getBoundingClientRect();
          return (rb.width / Math.max(1,rb.height)) - (ra.width / Math.max(1,ra.height));
        })[0] || row;
        break;
      }
    }
    if (!gauge) return false;
    const r = gauge.getBoundingClientRect();
    if (!guide) {
      guide = document.createElement("div");
      guide.setAttribute("aria-hidden", "true");
      guide.style.cssText =
        "position:fixed;pointer-events:none;z-index:2147483647;width:3px;transform:translateX(-50%);box-shadow:0 0 4px #000";
      const label = document.createElement("span");
      label.style.cssText =
        "position:absolute;bottom:calc(100% + 3px);left:50%;transform:translateX(-50%);background:#17202a;padding:2px 5px;border-radius:3px;font:bold 12px Arial;white-space:nowrap";
      guide.append(label);
      document.body.append(guide);
    }
    guide.style.display = "block";
    guide.style.left = r.left + (r.width * power) / 100 + "px";
    guide.style.top = r.top - 3 + "px";
    guide.style.height = r.height + 6 + "px";
    guide.style.background = color;
    guide.firstChild.style.color = color;
    guide.firstChild.textContent = power.toFixed(2);
    return true;
  }
  function node(tag, attrs) {
    const n = document.createElementNS(overlay.namespaceURI, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    overlay.append(n);
    return n;
  }
  function loop() {
    requestAnimationFrame(loop);
    tickCharge();
    updateBrandHud();
    hideGuide();
    const c = frame,
      cv = canvas();
    const clear = (s) => {
      overlay.replaceChildren();
      status.textContent = s;
    };
    if (!valid(c) || performance.now() - at > 1800 || !cv) {
      reset();
      match = null;
      return clear("Aguardando treino contra bots");
    }
    const id = c.mapId;
    if (match !== id || (c.phase === "PLACEMENT" && loop.phase !== "PLACEMENT"))
      reset();
    match = id;
    loop.phase = c.phase;
    if (!enabled.checked) return clear("Oculto");
    if (!geometry(c)) return clear("Câmera indisponível");
    if (!target) return clear("Posicione o cursor e pressione Ctrl");
    const r = cv.getBoundingClientRect();
    if (!r.width || !r.height) return clear("Canvas indisponível");
    overlay.style.left = r.left + "px";
    overlay.style.top = r.top + "px";
    overlay.style.width = r.width + "px";
    overlay.style.height = r.height + "px";
    overlay.setAttribute("viewBox", `0 0 ${r.width} ${r.height}`);
    overlay.replaceChildren();
    const project = (p) => [
      ((c.worldX + c.scale * p.x) * r.width) / c.stageWidth,
      ((c.worldY + c.scale * p.y) * r.height) / c.stageHeight,
    ];
    const [x, y] = project(target);
    node("circle", {
      cx: x,
      cy: y,
      r: 9,
      fill: "none",
      stroke: "#ffcf56",
      "stroke-width": 1.25,
    });
    node("path", {
      d: `M${x - 13} ${y}h26 M${x} ${y - 13}v26`,
      stroke: "#ffcf56",
      "stroke-width": 1,
    });
    const self = c.scenePlayers.find((p) => p.me);
    if (
      !c.angleNativeValidated ||
      ![
        self.x,
        self.y,
        c.angleRaw,
        c.bodyTilt,
        c.windPower,
        c.windAngleDeg,
      ].every(finite)
    ) {
      status.textContent = "Dados nativos incompletos";
      return;
    }
    const args = {
      mobile: self.mobile,
      shot: c.shot || "shot1",
      self: { x: self.x, y: self.y },
      target,
      angle: c.angleRaw,
      tilt: c.bodyTilt,
      facing: c.facing,
      wind: { power: c.windPower, angleDeg: c.windAngleDeg },
      bounds: c.angleBounds,
      mapId: c.mapId,
      weatherZones: c.weatherZones,
      weatherRevision: c.weatherRevision,
      tornadoProjection: true,
    };
    const isNak = self.mobile === "nak" && c.shot === "shot2";
    const terrain = nakTerrain(c);
    if (isNak && !terrain && performance.now() - lastTerrainRequest > 2000) {
      lastTerrainRequest = performance.now();
      window.postMessage(
        { channel: "__GBW_TERRAIN_V1__", type: "terrain_request" },
        location.origin,
      );
    }
    const key = JSON.stringify({
      ...args,
      ...(isNak
        ? {
            terrainRevision: terrain?.revision ?? null,
            terrainSceneId: c.terrainSceneId,
          }
        : {}),
    });
    if (terrain) {
      args.terrain = terrain;
      args.terrainVerified = false;
    }
    if (key !== cacheKey) {
      if (performance.now() - lastSolve < 100) {
        status.textContent = "Recalculando…";
        return;
      }
      try {
        result = GBWSolver.solve(args);
        cacheKey = key;
        lastSolve = performance.now();
      } catch (e) {
        result = { ok: false, reason: e.message };
        cacheKey = key;
      }
    }
    if (!result?.ok) {
      status.textContent = result?.reason || "Calculando…";
      return;
    }
    solutionAt = performance.now();
    const color = isNak
      ? "#ffb347"
      : result.warnings?.some((w) => /TORNADO|ESPELHO|Espelho/.test(w))
        ? "#ffb347"
        : result.hit
          ? "#39ff88"
          : "#ffb347";
    const dig = isNak ? result.nakDig : null;
    const entry = dig?.entry;
    const paths = entry
      ? [
          {
            points: result.path.filter((p) => p.t <= entry.t),
            underground: false,
          },
          {
            points: [entry, ...result.path.filter((p) => p.t > entry.t)],
            underground: true,
          },
        ]
      : (result.projectilePaths?.length
          ? result.projectilePaths.map((p) => p.path)
          : [result.path]
        ).map((points) => ({ points, underground: false }));
    for (const { points: path, underground } of paths) {
      if (!Array.isArray(path)) continue;
      node("polyline", {
        points: path
          .filter((p) => finite(p.x) && finite(p.y))
          .map((p) => project(p).join(","))
          .join(" "),
        fill: "none",
        stroke: underground ? "#ffd166" : color,
        "stroke-width": underground ? 1.6 : 1.25,
        "stroke-dasharray": underground ? "2 4" : "4 3",
      });
    }
    if (entry) {
      for (const [point, radius] of [
        [entry, 4],
        [dig.emerge, 6],
      ]) {
        if (!point) continue;
        const [cx, cy] = project(point);
        node("circle", {
          cx,
          cy,
          r: radius,
          fill: "none",
          stroke: "#ffd166",
          "stroke-width": 2,
        });
      }
    }
    status.textContent = `${self.mobile} | ${c.shot} | ângulo ${c.angleWorld}° | vento ${c.windPower} / ${c.windAngleDeg}°`;
    const modelNotice = document.createElement("div");
    modelNotice.style.cssText = "font-size:11px;color:#ffd166;margin-top:4px";
    modelNotice.textContent = (result.confidence && result.confidence.label ? result.confidence.label : "MODELO EXPERIMENTAL") + " · " + (result.confidence && result.confidence.basis ? result.confidence.basis : "precisão balística ainda não validada");
    status.append(modelNotice);

    const power = document.createElement("div");
    power.style.cssText = "font-size:24px;font-weight:bold;color:" + color;
    power.textContent = "Força: " + result.power.toFixed(2);
    const gaugeFound = showGuide(result.power, color);
    status.append(
      power,
      document.createTextNode(
        isNak
          ? !terrain
            ? "Nak T2: aguardando máscara; somente voo aéreo"
            : dig?.emerge
              ? "Nak T2: entrada e saída estimadas (máscara provisória)"
              : "Nak T2: saída não localizada (máscara provisória)"
          : `${result.hit ? "Dentro do raio estimado" : "Ajuste o ângulo"} · distância mínima ${result.minDistance} · sem colisão de terreno${gaugeFound ? "" : " · barra nativa não localizada"}`,
      ),
    );
  }
  if (document.body) init();
  else document.addEventListener("DOMContentLoaded", init, { once: true });
})();
