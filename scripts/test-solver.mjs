#!/usr/bin/env node
// Deterministic unit tests for solver primitives; no browser or GBW session required.
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const context = {
  console,
  Math,
  Uint8Array,
  Array,
  Object,
  Number,
  String,
  Map,
  Set,
  atob,
  structuredClone,
  GBWMaps: { maps: {} },
  GBWMobilePhysics: { get: () => null },
  GBWShotSpecials: { mobiles: {} },
  GBWPhysics: { samples: [], predict: () => ({ ok: false }) },
  GBWShotModels: { get: () => null },
};
context.globalThis = context;
vm.runInNewContext(fs.readFileSync(new URL("../solver.js", import.meta.url), "utf8"), context);
const solver = context.GBWSolver;
assert.ok(solver, "solver API should be registered");

// Point-to-segment distance: interior projection, endpoint clamp, and degenerate segment.
assert.equal(solver.segDist(3, 4, 0, 0, 6, 0).d, 4);
assert.equal(solver.segDist(-2, 0, 0, 0, 6, 0).d, 2);
assert.equal(solver.segDist(3, 4, 3, 0, 3, 0).d, 4);
assert.equal(solver.segDist(3, 4, 3, 0, 3, 0).t, 0);

// Angle convention and facing/rear mirroring.
assert.equal(solver.worldAngle(45, "right", "front", 0), 45);
assert.equal(solver.worldAngle(45, "left", "front", 0), 135);
assert.equal(solver.worldAngle(45, "right", "rear", 0), 135);
assert.equal(solver.worldAngle(45, "right", "front", 5), 40);

// Muzzle origin transformation: facing and body tilt are deterministic.
const origin = solver.sourcePoint({ x: 100, y: 50 }, 10, -5, "right", 0);
assert.deepEqual({ x: origin.x, y: origin.y }, { x: 110, y: 45 });
const mirrored = solver.sourcePoint({ x: 100, y: 50 }, 10, -5, "left", 0);
assert.deepEqual({ x: mirrored.x, y: mirrored.y }, { x: 90, y: 45 });

// Terrain bitmap uses least-significant-bit-first indexing.
const terrain = solver.decodeTerrain("AQ==", 3, 2); // bit 0 solid
assert.ok(terrain);
assert.equal(solver.terrainSolid(terrain, 0, 0), true);
assert.equal(solver.terrainSolid(terrain, 1, 0), false);
assert.equal(solver.terrainSolid(terrain, 3, 0), false);
assert.equal(solver.terrainSolid(terrain, 0, -1), false);
assert.equal(solver.terrainSolid(null, 0, 0), false);
assert.equal(solver.decodeTerrain("AQ==", 9, 2), null); // insufficient bytes
assert.equal(solver.decodeTerrain("not-base64!", 2, 2), null);
assert.equal(solver.decodeTerrain("AQ==", 0, 2), null);

const terrainCheck = solver.terrainCheck(terrain, [{ x: 0, y: 0 }, { x: 1, y: 0 }]);
assert.deepEqual(terrainCheck, { total: 2, solid: 1, ratio: 0.5 });
assert.equal(solver.terrainCheck(null, [{ x: 0, y: 0 }]), null);

console.log("Solver unit tests passed: distance, angle/facing, muzzle origin, terrain decoding and collision checks.");
