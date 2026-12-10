# Changelog

## 0.9.2

- README updated (layout of the preview images, folder colour legend).

## 0.9.0

- Only two themes are kept: **Weyland Icons** (glyph folders) and **Weyland Icons — Folders: Solid** (filled folders that open and close).
- Folder shapes now fill the whole 16x16 cell (smaller tab, bigger glyph); the open folder is no longer smaller than the closed one.
- Folder colours regrouped by meaning (source, UI, content, network, data, security, tests, config).
- README images redrawn for the new icons.

## 0.8.0 (not published)

- Experimental: 9 folder-shape themes. Superseded by 0.9.0.
- File icons are identical in all themes (with light-theme variants for pale icons).
- Go, C#, Lua and Java folders now read correctly in every style.

## 0.7.4

- New icon set. Every icon now fills the whole 16x16 cell (glyphs are cropped to their real bounds, no inner padding).
- Folders are plain colored glyph icons instead of folder shapes. One base folder icon for unknown names; an open folder changes its colour (lighter on dark themes, darker on light themes).
- Official logos for files where they exist; HTML5 and CSS3 shields without text, round Sass mark, Go as bold GO letters, Java cup, Lua moon, `.env` key.
- Roles by name: controller (gear), endpoint (crosshair), route (signpost), api (two-way arrows), types, layout, card, favorites; `main-layout`, `mainLayout`, `main_layout` and similar variants.
- Language files (`.py`, `.go`, `.rs`, ...) always show the language logo.
- Dedicated light-theme variants for open folders and low-contrast icons.
- Smaller theme file (about 0.9 MB, 33k rules) for fast loading.
- Logo, banner, publisher and repository unchanged.

## 0.7.3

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
- 125 folder categories (was 73) for backend, frontend, infra and many languages: cors, ratelimit/throttle, helmet/csrf/xss, crypto/secrets, cookies, cache, queues/jobs, events/websocket, webhooks, repositories, domain/usecases, mappers, decorators, migrations, seeds, monitoring/health, errors, mail, payments, storage/s3, search, teams/tenants, feature flags, maps, content/blog, and more.
- Topic folders for libraries and languages (react, vue, next, angular, svelte, node, nest, express, typescript, python/django/fastapi, lua, rust, go, java/spring, c#/.net, php/laravel, ruby/rails, kotlin, swift, dart/flutter, redux/zustand/jotai, tanstack/react-query/swr, forms, zod/yup, vite/webpack, docker/k8s ...).
- Numbered and underscore variants for the main names of every category (01-react ... 12-react, 01_zod, _hooks, __tests__).
- Files: .env and every .env.* variant, declaration files (d.ts, vite-env.d.ts, next-env.d.ts, env.d.ts), module files (x.module.ts, x.module.scss), config files (x.config.ts), x.component.ts, test/spec files, entry files (index/main/app/server), semantic compound names (user.schema.ts, auth.service.ts, cart.slice.ts, x.validation.ts, x.guard.ts, x.cors.ts ...) and ~600 exact tool/config file names (vite, vitest, eslint, prettier, tailwind, docker, CI, prisma, django, spring, laravel, flutter ...).
- Optional custom.json in the generator to add your own names without touching code.

## 0.2.0

- Libraries, frameworks and languages as folders, numbered variants (01-react), compound file names, more languages.

## 0.1.0

- First release.
