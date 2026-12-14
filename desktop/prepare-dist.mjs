#!/usr/bin/env node
// Cross-platform build helper: copies only static web app files + data/ into desktop/dist/
// so Tauri bundles a minimal, fast offline app without .git/, scripts/, or build artifacts.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');
const distDir = path.join(__dirname, 'dist');

const ROOT_FILES = [
  'index.html',
  'styles.css',
  'data.js',
  'translator.js',
  'verbs.js',
  'app.js'
];

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

for (const file of ROOT_FILES) {
  const src = path.join(repoRoot, file);
  const dst = path.join(distDir, file);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required frontend file: ${src}`);
  }
  fs.copyFileSync(src, dst);
}

const dataSrc = path.join(repoRoot, 'data');
const dataDst = path.join(distDir, 'data');
fs.mkdirSync(dataDst, { recursive: true });
for (const entry of fs.readdirSync(dataSrc)) {
  if (!entry.endsWith('.json')) continue;
  fs.copyFileSync(path.join(dataSrc, entry), path.join(dataDst, entry));
}

const copiedCount = ROOT_FILES.length + fs.readdirSync(dataDst).length;
console.log(`Prepared desktop/dist with ${copiedCount} files.`);
