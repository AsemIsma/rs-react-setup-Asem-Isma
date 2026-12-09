#!/usr/bin/env node
/**
 * Downloads the CO₂ dataset the app loads at runtime (`fetch('/data/owid-co2-data.json')`) into
 * `public/data/`. The file is ~90 MB, so it is not committed: every student clones this template with all
 * branches, and the data would weigh down every module. Runs on `pnpm install` (postinstall); run it again
 * with `pnpm data`.
 *
 * Source is pinned to a commit of the original starter (rolling-scopes-school/react-performance) and
 * checked by SHA-256, so every student profiles the same data. Skipped in CI — `pnpm build` doesn't need it.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const SOURCE =
  'https://raw.githubusercontent.com/rolling-scopes-school/react-performance/2a173d33cea70ad0130190323f1a3ab4c1e0e467/public/data/owid-co2-data.json';
const SHA256 = '094656dc0792685a02e1648789f761e5b319f20657d2b6ed33d1347120aeedec';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const target = join(repoRoot, 'public', 'data', 'owid-co2-data.json');

const sha256 = (buffer) => createHash('sha256').update(buffer).digest('hex');

if (process.env.CI) {
  console.log('fetch-data: CI detected — skipping the CO₂ dataset download.');
  process.exit(0);
}

if (existsSync(target) && sha256(readFileSync(target)) === SHA256) {
  console.log('fetch-data: public/data/owid-co2-data.json is up to date.');
  process.exit(0);
}

console.log('fetch-data: downloading the CO₂ dataset (~90 MB) into public/data/ …');
try {
  // A stalled connection must not hang `pnpm install` forever.
  const response = await fetch(SOURCE, { signal: AbortSignal.timeout(10 * 60 * 1000) });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} ${response.statusText}`);
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  const actual = sha256(buffer);
  if (actual !== SHA256) {
    throw new Error(`checksum mismatch (expected ${SHA256}, got ${actual})`);
  }
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(`${target}.tmp`, buffer);
  renameSync(`${target}.tmp`, target);
  console.log('fetch-data: done.');
} catch (error) {
  // Don't fail `pnpm install` (e.g. offline). Without the file, Vite's SPA fallback serves index.html for
  // the JSON request, so the app shows `Unexpected token '<', "<!doctype "... is not valid JSON`.
  console.warn('');
  console.warn('⚠️  fetch-data: could not download the CO₂ dataset — ' + error.message);
  console.warn('⚠️  The app will fail with "Unexpected token \'<\' … is not valid JSON" until the file exists.');
  console.warn(`⚠️  Run \`pnpm data\` later, or save ${SOURCE} as public/data/owid-co2-data.json.`);
  console.warn('');
}
