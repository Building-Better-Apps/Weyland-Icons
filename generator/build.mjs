// Weyland Icons generator.
// Usage: node build.mjs <outDir>
// Optional: put your own names in custom.json next to this file (see README in the extension).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { glass } from './glass.mjs';
import { iconSvg } from './icon-art.mjs';
import { FOLDERS } from './data/folders.mjs';
import { F, EXT, NAMES, SEMANTIC, SEM_COMPOUND_EXTS, LANG } from './data/files.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(process.argv[2] ?? path.join(HERE, '../weyland-icons'));
const VERSION = '0.7.3';
const META = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'meta.json'), 'utf8'));
const REPO = `https://github.com/${META.githubUser}/${META.repoName}`;
const NUM_MAX = 12; // numbered variants 01-..12-  (raise if you number more topics; JSON grows)

const THEME_DIR = path.join(OUT, 'theme');
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(THEME_DIR, { recursive: true });

// ---------------------------------------------------------------- visual themes (renderers live in styles.mjs)
const THEMES = [{ id: 'glass', extId: 'weyland-icons', label: 'Weyland Icons', folder: glass.folder, file: glass.file }];
const queue = []; // [relPath, 'folder'|'file', args]
const addFolderIcon = (rel, color, glyph, open) => queue.push([rel, 'folder', [color, glyph, open]]);
const addFileIcon = (rel, d) => queue.push([rel, 'file', [d]]);

// ---------------------------------------------------------------- build theme
const iconDefinitions = {};
const theme = {
  iconDefinitions,
  file: '_file_default', folder: '_folder_default', folderExpanded: '_folder_default_open',
  rootFolder: '_folder_default', rootFolderExpanded: '_folder_default_open',
  folderNames: {}, folderNamesExpanded: {}, fileExtensions: {}, fileNames: {}, languageIds: {},
};
const def = (id, rel) => { iconDefinitions[id] = { iconPath: rel }; };

// custom.json (optional): { "folders": {"my-name": "react"}, "fileNames": {"foo.bar": "ts"}, "fileExtensions": {"xyz": "ts"} }
let custom = {};
const customPath = path.join(HERE, 'custom.json');
if (fs.existsSync(customPath)) custom = JSON.parse(fs.readFileSync(customPath, 'utf8'));

// optional third-party catalog import (see import_catalog.py); my own names always win, imports only fill gaps
let imported = { folderAliases: {}, newFileStyles: {}, fileExtensions: {}, fileNames: {}, languageIds: {} };
const importedPath = path.join(HERE, 'data/imported.json');
if (!process.env.NO_IMPORT && fs.existsSync(importedPath)) imported = JSON.parse(fs.readFileSync(importedPath, 'utf8'));
Object.assign(F, imported.newFileStyles);

const DEFAULT_FOLDER = '#7C8DB5';
addFolderIcon('folders/default.svg', DEFAULT_FOLDER, null, false);
addFolderIcon('folders/default-open.svg', DEFAULT_FOLDER, null, true);
def('_folder_default', 'folders/default.svg');
def('_folder_default_open', 'folders/default-open.svg');

function folderVariants(name) {
  const out = [name, `_${name}`, `__${name}__`];
  for (let n = 0; n <= NUM_MAX; n++) {
    const p = String(n).padStart(2, '0');
    out.push(`${p}-${name}`, `${p}_${name}`);
  }
  return out;
}

let dupes = 0, folderKeys = 0;
const ids = new Set();
for (const [id, color, glyph, names, vcount = 2] of FOLDERS) {
  if (ids.has(id)) throw new Error('duplicate folder category id: ' + id);
  ids.add(id);
  addFolderIcon(`folders/${id}.svg`, color, glyph, false);
  addFolderIcon(`folders/${id}-open.svg`, color, glyph, true);
  def(`_folder_${id}`, `folders/${id}.svg`);
  def(`_folder_${id}_open`, `folders/${id}-open.svg`);
  const all = names.flatMap((n, i) => (i < vcount ? folderVariants(n) : [n, `_${n}`, `__${n}__`]));
  for (const n of all) {
    const k = n.toLowerCase();
    if (theme.folderNames[k]) { dupes++; continue; }
    theme.folderNames[k] = `_folder_${id}`;
    theme.folderNamesExpanded[k] = `_folder_${id}_open`;
    folderKeys++;
  }
}
let importedFolders = 0;
for (const [alias, cat] of Object.entries(imported.folderAliases)) {
  if (!ids.has(cat)) throw new Error(`imported.json: unknown folder category "${cat}" for "${alias}"`);
  if (theme.folderNames[alias]) continue;
  theme.folderNames[alias] = `_folder_${cat}`;
  theme.folderNamesExpanded[alias] = `_folder_${cat}_open`;
  importedFolders++;
}
for (const [name, cat] of Object.entries(custom.folders ?? {})) {
  if (!ids.has(cat)) throw new Error(`custom.json: unknown folder category "${cat}"`);
  for (const k of folderVariants(name.toLowerCase())) {
    theme.folderNames[k] = `_folder_${cat}`;
    theme.folderNamesExpanded[k] = `_folder_${cat}_open`;
  }
}

// files
for (const [key, d] of Object.entries(F)) {
  addFileIcon(`files/${key}.svg`, d);
  def(`_file_${key}`, `files/${key}.svg`);
}
const need = (key, where) => { if (!F[key]) throw new Error(`unknown file style "${key}" in ${where}`); };
for (const [e, k] of Object.entries(EXT)) { need(k, 'EXT ' + e); theme.fileExtensions[e.toLowerCase()] = `_file_${k}`; }
for (const [kind, words] of Object.entries(SEMANTIC)) {
  need(kind, 'SEMANTIC');
  for (const w of words) for (const e of SEM_COMPOUND_EXTS) {
    theme.fileExtensions[`${w}.${e}`] = `_file_${kind}`; // user.<w>.ts
    if (!NAMES[`${w}.${e}`]) NAMES[`${w}.${e}`] = kind;    // bare <w>.ts
  }
}
for (const [n, k] of Object.entries(NAMES)) { need(k, 'NAMES ' + n); theme.fileNames[n.toLowerCase()] = `_file_${k}`; }
for (const [l, k] of Object.entries(LANG)) { need(k, 'LANG ' + l); theme.languageIds[l] = `_file_${k}`; }
let importedFiles = 0;
for (const [e, k] of Object.entries(imported.fileExtensions)) { need(k, 'imported ext ' + e); if (!theme.fileExtensions[e]) { theme.fileExtensions[e] = `_file_${k}`; importedFiles++; } }
for (const [n, k] of Object.entries(imported.fileNames)) { need(k, 'imported name ' + n); if (!theme.fileNames[n]) { theme.fileNames[n] = `_file_${k}`; importedFiles++; } }
for (const [l, k] of Object.entries(imported.languageIds)) { need(k, 'imported lang ' + l); if (!theme.languageIds[l]) theme.languageIds[l] = `_file_${k}`; }
for (const [n, k] of Object.entries(custom.fileNames ?? {})) { need(k, 'custom.fileNames'); theme.fileNames[n.toLowerCase()] = `_file_${k}`; }
for (const [n, k] of Object.entries(custom.fileExtensions ?? {})) { need(k, 'custom.fileExtensions'); theme.fileExtensions[n.toLowerCase()] = `_file_${k}`; }

for (const th of THEMES) {
  for (const [rel, kind, args] of queue) {
    const out = path.join(OUT, 'icons', th.id, rel);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, kind === 'folder' ? th.folder(...args) : th.file(...args));
  }
  const defs = Object.fromEntries(Object.entries(theme.iconDefinitions).map(([k, v]) => [k, { iconPath: `../icons/${th.id}/${v.iconPath}` }]));
  fs.writeFileSync(path.join(THEME_DIR, `${th.id}.json`), JSON.stringify({ ...theme, iconDefinitions: defs }) + '\n');
}
// reference copy (paths relative to icons/, used by import_catalog.py)
fs.writeFileSync(path.join(THEME_DIR, 'weyland-icons-theme.json'), JSON.stringify(theme) + '\n');

// ---------------------------------------------------------------- extension manifest & docs
const nFolderCats = FOLDERS.length;
const pkg = {
  name: 'weyland-icons', displayName: 'Weyland Icons',
  description: `Bright futuristic file & folder icons drawn for 16px. Smart folders for auth, api, hooks, react, redux, zod, docker, backend/frontend structures and ${nFolderCats}+ categories; 3500+ file names, 3800+ extensions.`,
  version: VERSION, publisher: META.publisher, license: 'MIT', author: { name: META.author },
  engines: { vscode: '^1.80.0' }, categories: ['Themes'],
  keywords: ['icons', 'icon theme', 'file icons', 'folder icons', 'file icon theme', 'material', 'neon', 'glass', 'futuristic', 'colorful', 'typescript', 'javascript', 'react', 'node', 'nodejs', 'express', 'backend', 'frontend', 'fullstack', 'python', 'docker', 'vite', 'redux', 'zod'],
  icon: 'icon.png', galleryBanner: { color: '#0B1020', theme: 'dark' }, pricing: 'Free',
  repository: { type: 'git', url: `${REPO}.git` }, bugs: { url: `${REPO}/issues` }, homepage: `${REPO}#readme`,
  contributes: { iconThemes: THEMES.map((t) => ({ id: t.extId, label: t.label, path: `./theme/${t.id}.json` })) },
};
fs.writeFileSync(path.join(OUT, 'package.json'), JSON.stringify(pkg, null, 2) + '\n');
fs.writeFileSync(path.join(OUT, '.vscodeignore'), '.vscode/**\n**/*.map\nthemes-ref/**\ntheme/weyland-icons-theme.json\nimages/**\ngenerator/**\n.github/**\n');
fs.mkdirSync(path.join(OUT, 'images'), { recursive: true });
for (const f of ['banner.png', 'explorer-dark.png', 'explorer-light.png', 'all-folders.png', 'files.png']) if (fs.existsSync(path.join(HERE, 'assets', f))) fs.copyFileSync(path.join(HERE, 'assets', f), path.join(OUT, 'images', f));
fs.writeFileSync(path.join(OUT, 'THIRD_PARTY_NOTICES.md'), `# Third-party notices

## Inter (typeface outlines used for text badges)

The letters inside icons (JS, TS, PY, CSS ...) are vector outlines taken from the Inter ExtraBold typeface,
Copyright 2016-2023 The Inter Project Authors (https://github.com/rsms/inter), licensed under the SIL Open Font License 1.1.
No font file is shipped, only the shapes of individual letters drawn as SVG paths.

\`\`\`
${fs.readFileSync(path.join(HERE, 'assets', 'INTER-LICENSE.txt'), 'utf8')}
\`\`\`

## Name dictionary

Part of the folder/file name dictionary was extended with a list of names and extensions prepared by the author with an AI assistant (names only, no artwork).
All icon artwork in this extension is original and generated by code.
`);

const stats = {
  folderCategories: FOLDERS.length, folderNameKeys: folderKeys, fileStyles: Object.keys(F).length,
  importedFolderAliases: importedFolders, importedFileKeys: importedFiles,
  extensions: Object.keys(theme.fileExtensions).length, fileNames: Object.keys(theme.fileNames).length, languageIds: Object.keys(theme.languageIds).length, dupesSkipped: dupes,
};
fs.writeFileSync(
  path.join(OUT, 'CHANGELOG.md'),
  `# Changelog

## ${VERSION}

- Extension icon and README banner replaced with the final Weyland Icons artwork. Publisher and repository set (WeylandYurii, Building-Better-Apps/weyland-icons).

## 0.7.2

- New extension icon: WY monogram with planets and an ICONS wordmark. Notices: name dictionary credited to the author's own AI-assisted list.

## 0.7.1

- Release prep: marketplace metadata (repository, bugs, homepage, gallery banner, keywords), README with screenshots, THIRD_PARTY_NOTICES (Inter OFL), author in LICENSE.

## 0.7.0

- Audit pass: language folders (python, go, rust, java, c#, php, ruby, c++, kotlin, swift, dart, lua, typescript, javascript, graphql) now carry letter labels instead of the same </> glyph; core/pages/client/components/shared/lib got their own glyphs everywhere (also for imported aliases); entry files of non-JS languages (main.py, main.go, main.rs, lib.rs, program.cs ...) show the language icon again.

## 0.6.3

- errors folder and error files: bold red exclamation mark instead of the bug drawing. routes folder and route files: clear turn-arrow instead of the signpost.

## 0.6.2

- Brighter colours: lighter gradients on folders and files, glyphs get a dark halo for contrast instead of darkening the colour. New orange main folder (letter M) and routes (signpost).

## 0.6.1

- Distinct folders: app (window), src (</>), main (play), client; config (sliders) vs http (globe) vs api (arrows); ui (toggle), components (3 boxes), widgets (grid+plus); variables/vars/var (x); shared (share nodes), core, infrastructure (cloud); lib (books). React redrawn and darker (was a white blob). Light folder colours are auto-darkened so white glyphs stay readable.

## 0.6.0

- Only the Glass Neon look is kept (Holo and mixed removed).
- Redrawn for 16px: edges on the pixel grid, no hairlines, labels converted to outlines (Inter ExtraBold, OFL) so they render the same everywhere, bolder glyphs; long labels shortened (SCSS -> SC, LESS -> LE, d.ts -> DTS, .http -> globe icon).

## 0.5.1

- Bigger, bolder icons for 16px: shapes fill the whole box, larger labels and glyphs.
- New folders: identity (iam, ldap ...), logs/logger with a scroll glyph.

## 0.5.0

- Three looks in one extension (later reduced to Glass Neon only).

## 0.4.0

- Name dictionary extended from an external icon catalog (File & Folder Icons Registry v3.2, names only, no artwork): about 800 more folder aliases (accessibility, tooltips, gamedev, web3, ML, cloud, payments ...), about 600 extensions, 100 file names and role suffixes (x.controller.go, x.worker.py ...), plus about 190 generated badges for formats like Erlang, OCaml, Fortran, 3D/CAD, audio/video/archive containers, GIS and ML model files. My own names take priority over imported ones.
- New folder categories: a11y, entrypoints.

## 0.3.0

- New look: gradient "glass" folders with a neon glyph and LED accent, cyber-cut file tags with a folded corner.
- ${FOLDERS.length} folder categories (was 73) for backend, frontend, infra and many languages: cors, ratelimit/throttle, helmet/csrf/xss, crypto/secrets, cookies, cache, queues/jobs, events/websocket, webhooks, repositories, domain/usecases, mappers, decorators, migrations, seeds, monitoring/health, errors, mail, payments, storage/s3, search, teams/tenants, feature flags, maps, content/blog, and more.
- Topic folders for libraries and languages (react, vue, next, angular, svelte, node, nest, express, typescript, python/django/fastapi, lua, rust, go, java/spring, c#/.net, php/laravel, ruby/rails, kotlin, swift, dart/flutter, redux/zustand/jotai, tanstack/react-query/swr, forms, zod/yup, vite/webpack, docker/k8s ...).
- Numbered and underscore variants for the main names of every category (01-react ... 12-react, 01_zod, _hooks, __tests__).
- Files: .env and every .env.* variant, declaration files (d.ts, vite-env.d.ts, next-env.d.ts, env.d.ts), module files (x.module.ts, x.module.scss), config files (x.config.ts), x.component.ts, test/spec files, entry files (index/main/app/server), semantic compound names (user.schema.ts, auth.service.ts, cart.slice.ts, x.validation.ts, x.guard.ts, x.cors.ts ...) and ~600 exact tool/config file names (vite, vitest, eslint, prettier, tailwind, docker, CI, prisma, django, spring, laravel, flutter ...).
- Optional custom.json in the generator to add your own names without touching code.

## 0.2.0

- Libraries, frameworks and languages as folders, numbered variants (01-react), compound file names, more languages.

## 0.1.0

- First release.
`,
);
fs.writeFileSync(
  path.join(OUT, 'README.md'),
  `# Weyland Icons

![Weyland Icons](images/banner.png)

Bright, futuristic **file and folder icons** for VS Code. Glass-style gradient folders with bold glyphs and file tags with readable labels, drawn pixel-aligned for the real 16px explorer size.

![Explorer, dark theme](images/explorer-dark.png)

## Why

- **Smart folders.** \`auth\`, \`components\`, \`hooks\`, \`api\`, \`cors\`, \`ratelimit\`, \`helmet\`, \`redux\`, \`zod\`, \`docker\`, \`logger\`, \`identity\`, \`routes\`, \`variables\` and ${nFolderCats} categories in total each get their own colour and glyph, so a project structure reads at a glance.
- **Numbered and prefixed names.** \`03-react\`, \`_hooks\`, \`data-fetching\` and similar variants are pre-generated for the main names.
- **Languages and tooling.** About ${Object.keys(theme.fileNames).length} exact file names, ${Object.keys(theme.fileExtensions).length} extensions (including compound ones such as \`module.ts\`, \`d.ts\`, \`env.local\`), language folders with letter labels (PY, GO, RS, TS, JS ...).
- **Semantic files.** \`user.service.ts\`, \`auth.guard.ts\`, \`cart.slice.ts\`, \`*.schema.ts\`, \`*.routes.ts\`, error and config files get role icons.
- **Looks the same everywhere.** Labels are drawn as vector outlines, so no font is needed.
- Works on dark and light themes.

![Explorer, light theme](images/explorer-light.png)

## Install

1. Install the extension.
2. Press \`Ctrl+Shift+P\`, run **Preferences: File Icon Theme**, choose **Weyland Icons**.

## How names are matched

VS Code icon themes match folder and file names **exactly** (case-insensitive); wildcards and "contains" rules do not exist.
Variants such as \`03-react\` work because they are generated in advance for the main names of each category. A folder that is not in the dictionary gets the default violet folder.

## All folder icons

![All folder icons](images/all-folders.png)

## Customise or extend

The theme is generated from plain data files (folder categories, file styles, names). If you want extra names or colours, open an issue or a pull request at ${REPO}.

## Credits and license

MIT, see LICENSE. Text badges use letter outlines from the Inter typeface (SIL OFL 1.1), see THIRD_PARTY_NOTICES.md. Icons are original artwork generated by code. Developed with the help of an AI assistant (Claude).
`,
);
fs.writeFileSync(
  path.join(OUT, 'LICENSE'),
  `MIT License\n\nCopyright (c) 2026 ${META.author}\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.\n`,
);

// extension icon (png rendered by make.sh)
fs.writeFileSync(path.join(HERE, 'icon-src.svg'), iconSvg());
