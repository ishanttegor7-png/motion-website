#!/usr/bin/env node
// Fill {{PLACEHOLDERS}} in a template from a JSON file.
// Usage: node scripts/fill.mjs templates/01-clinic-noir/index.html data.json out/index.html
//        (several data files can be joined with commas: common.json,clinic.json — later files win)
// Values are HTML-escaped. Unfilled placeholders are listed at the end so nothing ships half-done.
import fs from 'node:fs';
import path from 'node:path';
const [, , src, dataFile, out] = process.argv;
if (!src || !dataFile || !out) {
  console.error('Usage: node fill.mjs <template.html> <data.json> <out.html>');
  process.exit(1);
}
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const data = Object.assign({}, ...dataFile.split(',').map((f) => JSON.parse(fs.readFileSync(f, 'utf8'))));
let html = fs.readFileSync(src, 'utf8');
html = html.replace(/\{\{([A-Z0-9_]+)\}\}/g, (m, k) => (k in data ? esc(data[k]) : m));
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
const left = [...new Set(html.match(/\{\{[A-Z0-9_]+\}\}/g) || [])];
console.log(left.length ? 'UNFILLED: ' + left.join(' ') : 'All placeholders filled.');
