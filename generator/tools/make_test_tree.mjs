// Builds create-test-tree.sh / .ps1 that create one folder/file for every name the theme knows, grouped by the icon it should get.
import fs from 'node:fs';
const theme = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const outDir = process.argv[3];
const BAD = /[<>:"/\\|?*\x00-\x1f']|[ .]$/;
const RESERVED = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\..*)?$/i;
const ok = (n) => n && n.length <= 80 && !BAD.test(n) && !RESERVED.test(n);
const variantRe = /^(\d{2}[-_]|_)/;
const label = (id) => '[' + id.replace(/^_(folder|file)_/, '') + ']';

// ---- folders
const fGroups = new Map(); const vGroups = new Map();
for (const [name, id] of Object.entries(theme.folderNames)) {
  if (!ok(name)) continue;
  if (variantRe.test(name)) { const a = vGroups.get(id) ?? []; if (a.length < 4) a.push(name); vGroups.set(id, a); continue; }
  (fGroups.get(id) ?? fGroups.set(id, []).get(id)).push(name);
}
// ---- files: exact names, then one sample per extension, grouped by what VS Code will really pick
const resolve = (file) => {
  const l = file.toLowerCase(); if (theme.fileNames[l]) return theme.fileNames[l];
  const p = l.split('.'); for (let k = 1; k < p.length; k++) { const id = theme.fileExtensions[p.slice(k).join('.')]; if (id) return id; }
  return theme.file;
};
const files = new Set(Object.keys(theme.fileNames));
for (const ext of Object.keys(theme.fileExtensions)) files.add('sample.' + ext);
const gGroups = new Map();
for (const f of files) { if (!ok(f)) continue; const id = resolve(f); (gGroups.get(id) ?? gGroups.set(id, []).get(id)).push(f); }

const lines = []; const ps = []; const made = new Set();
const sh = (s) => `'${s}'`;
const add = (kind, group, name) => {
  const d = `weyland-test/${kind}/${label(group)}`;
  if (kind === 'files' && !made.has(d)) { made.add(d); lines.push(`mkdir -p ${sh(d)}`); }
  lines.push(kind === 'folders' ? `mkdir -p ${sh(d + '/' + name)}` : `touch ${sh(d + '/' + name)}`);
  ps.push(kind === 'folders' ? `$null = New-Item -ItemType Directory -Force -Path ${sh(d + '/' + name)}` : `$null = New-Item -ItemType File -Force -Path ${sh(d + '/' + name)}`);
};
let nf = 0, nd = 0;
for (const [g, names] of [...fGroups].sort()) for (const n of names.sort()) { add('folders', g, n); nd++; }
for (const [g, names] of [...vGroups].sort()) for (const n of names.sort()) { add('folders', 'variants', n); nd++; }
for (const [g, names] of [...gGroups].sort()) for (const n of names.sort()) { add('files', g, n); nf++; }
fs.writeFileSync(outDir + '/create-test-tree.sh', '#!/usr/bin/env bash\n# Creates ./weyland-test with every folder/file name the theme knows, grouped by expected icon.\nset -e\n' + lines.join('\n') + `\necho "done: ${nd} folders, ${nf} files in ./weyland-test"\n`);
fs.writeFileSync(outDir + '/create-test-tree.ps1', '# Creates .\\weyland-test with every folder/file name the theme knows, grouped by expected icon.\n$ErrorActionPreference = "Stop"\n' + ps.join('\n') + `\nWrite-Host "done: ${nd} folders, ${nf} files in .\\weyland-test"\n`);
console.log({ nd, nf, folderGroups: fGroups.size, fileGroups: gGroups.size });
