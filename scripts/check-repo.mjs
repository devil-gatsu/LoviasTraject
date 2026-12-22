#!/usr/bin/env node
// Lightweight repository sanity checks; uses Node.js built-ins only.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const manifestPath = path.join(root, "manifest.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const failures = [];

if (manifest.manifest_version !== 3) failures.push("Manifest must be version 3.");
if (!manifest.name?.includes("MathMagic Aim")) failures.push("Manifest branding missing.");
if (!/^\d+\.\d+\.\d+$/.test(manifest.version)) failures.push("Invalid extension version.");

const scripts = (manifest.content_scripts || []).flatMap((item) => item.js || []);
for (const script of scripts) {
  const file = path.join(root, script);
  if (!fs.existsSync(file)) {
    failures.push("Manifest references missing script: " + script);
    continue;
  }
  const check = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  if (check.status !== 0) failures.push("Syntax error in " + script + ":\n" + check.stderr);
}
const unique = new Set(scripts);
if (unique.size !== scripts.length) failures.push("Duplicate content script entries found.");

const tests = spawnSync(process.execPath, [path.join(root, "scripts/test-solver.mjs")], { encoding: "utf8" });
if (tests.status !== 0) failures.push("Solver unit tests failed:\\n" + tests.stdout + tests.stderr);
else console.log(tests.stdout.trim());

if (failures.length) {
  console.error("MathMagic Aim checks FAILED");
  for (const failure of failures) console.error("\n- " + failure);
  process.exitCode = 1;
} else {
  console.log("MathMagic Aim checks passed: manifest, script paths, no duplicates, JS syntax.");
}
