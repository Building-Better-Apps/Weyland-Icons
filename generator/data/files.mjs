// File icon data.
//   F        – file icon styles (badge = text, or glyph)
//   EXT      – extension (or compound extension like "module.ts", "env.local") -> style id
//   NAMES    – exact file names (case-insensitive) -> style id
//   SEMANTIC – words that become icons in "x.<word>.ts" and bare "<word>.ts"
//   LANG     – VS Code languageId fallback
const T = (c, t, o = {}) => ({ c, t, ...o });
const L = (c, g, o = {}) => ({ c, g, ...o });
const DARK = '#1F2937';

export const F = {
  default: L('#8B9BB4', 'doc'),
  // --- web languages
  ts: T('#3178C6', 'TS'), dts: T('#5B9BD5', 'DTS'), tsx: T('#0891B2', 'TSX'),
  js: T('#F7DF1E', 'JS', { fg: DARK }), jsx: T('#FBBF24', 'JSX', { fg: DARK }), json: L('#EAB308', 'braces', { gfg: DARK }),
  html: L('#E44D26', 'code'), css: T('#1572B6', 'CSS'), scss: T('#CD6799', 'SC'), less: T('#2563EB', 'LE'),
  md: T('#6366F1', 'MD'), svg: T('#FB923C', 'SVG'), image: L('#EC4899', 'picture'), vue: T('#42B883', 'V'), svelte: T('#FF3E00', 'S'),
  astro: T('#FF5D01', 'AS'), pug: T('#A86454', 'PUG'), ejs: T('#B4CA65', 'EJS', { fg: DARK }), hbs: T('#F0772B', 'HB'),
  // --- languages
  py: T('#3776AB', 'PY'), lua: T('#3B3F9E', 'LUA'), c: T('#5C6BC0', 'C'), cpp: T('#00599C', 'C++', { fs: 11 }), cs: T('#68217A', 'C#', { fs: 12 }),
  java: T('#E76F00', 'JV'), go: T('#00ADD8', 'GO'), rs: T('#CE422B', 'RS'), php: T('#777BB4', 'PHP'), rb: T('#CC342D', 'RB'),
  kt: T('#7F52FF', 'KT'), swift: T('#F05138', 'SW'), dart: T('#0175C2', 'DA'), r: T('#276DC3', 'R'), scala: T('#DC322F', 'SCL'),
  hs: T('#5D4F85', 'HS'), ex: T('#6E4A7E', 'EX'), clj: T('#5881D8', 'CLJ'), jl: T('#9558B2', 'JL'), zig: T('#F7A41D', 'ZIG', { fg: DARK }),
  sol: T('#6B7280', 'SOL'), wasm: T('#654FF0', 'WA'), asm: T('#64748B', 'ASM'), tex: T('#3D6117', 'TEX'), nix: T('#7EBAE4', 'NIX', { fg: DARK }),
  sh: L('#22C55E', 'terminal'), bat: L('#475569', 'terminal'), ps1: L('#2563EB', 'terminal'),
  // --- data / config formats
  xml: T('#F97316', 'XML'), yaml: T('#CB171E', 'YML'), toml: T('#9C4221', 'TML'), ini: T('#78716C', 'INI'), env: L('#16A34A', 'key'),
  sql: T('#F29111', 'SQL'), gql: T('#E535AB', 'GQL'), prisma: T('#5A67D8', 'PSM'), proto: T('#3B82F6', 'PB'), tf: T('#7B42BC', 'TF'),
  csv: T('#16A34A', 'CSV', { fs: 11 }), sqlite: L('#0EA5E9', 'database'), http: L('#10B981', 'globe'), ipynb: T('#F37626', 'NB'),
  xls: T('#15803D', 'XLS'), docx: T('#2563EB', 'DOC'), ppt: T('#EA580C', 'PPT'), pdf: T('#EF4444', 'PDF', { fs: 11 }), txt: L('#64748B', 'doc'),
  // --- misc
  lock: L('#94A3B8', 'lock'), log: L('#78716C', 'list'), zip: L('#CA8A04', 'pkg'), audio: L('#E11D48', 'play'), video: L('#BE123C', 'play'),
  font: L('#F59E0B', 'fontA'), git: L('#F97316', 'branch'), license: T('#D97706', '©', { fs: 16 }), readme: L('#3B82F6', 'info'),
  changelog: L('#14B8A6', 'tag'), cert: L('#CA8A04', 'key'), bin: L('#64748B', 'cpu'), muted: L('#94A3B8', 'trayDown'), ai: L('#A855F7', 'sparkle'),
  toc: T('#0EA5E9', 'TOC'), make: L('#F97316', 'gear'), design: L('#A855F7', 'drop'),
  // --- tooling
  pkgjson: L('#16A34A', 'cube'), tsconfig: L('#3178C6', 'sliders'), vite: L('#8B5CF6', 'bolt'), eslint: T('#4B32C3', 'ES'),
  prettier: T('#F7B93E', 'PR', { fg: DARK }), oxlint: T('#10B981', 'OX'), docker: T('#2496ED', 'DK'), editorconfig: L('#94A3B8', 'sliders'),
  webpack: T('#8DD6F9', 'WP', { fg: DARK }), jest: T('#C21325', 'JT'), vitest: T('#6E9F18', 'VT'), tailwind: T('#38BDF8', 'TW'),
  postcss: T('#DD3A0A', 'PC'), next: T('#111827', 'N'), test: L('#10B981', 'flask'), nvm: T('#5FA04E', 'NV'), babel: T('#F5DA55', 'BB', { fg: DARK }),
  rollup: T('#EC4A3F', 'RU'), turbo: L('#FF1E56', 'cpu'), deploy: L('#475569', 'rocket'), npm: T('#CB3837', 'NPM', { fs: 9 }),
  nodemon: T('#76D04B', 'ND'), firebase: T('#F59E0B', 'FB'), ci: L('#6366F1', 'play'), angular: T('#DD0031', 'NG'), nest: T('#E0234E', 'NS'),
  expo: L('#4630EB', 'phone'), storybook: T('#FF4785', 'SB'), cypress: T('#10B981', 'CY'), playwright: T('#2EAD33', 'PW'),
  // --- semantic kinds (user.schema.ts, auth.service.ts, cart.slice.ts ...)
  k_entry: L('#06B6D4', 'entry'), k_app: L('#22C55E', 'window'), k_server: L('#2563EB', 'server'), k_module: L('#E0234E', 'puzzle'),
  k_component: L('#8B5CF6', 'layers'), k_schema: L('#CA8A04', 'schema'), k_valid: L('#14B8A6', 'shieldCheck'), k_service: L('#2563EB', 'server'),
  k_controller: L('#EA580C', 'bolt'), k_route: L('#84CC16', 'turn'), k_middleware: L('#F43F5E', 'funnel'), k_guard: L('#EF4444', 'lock'),
  k_state: L('#764ABC', 'database'), k_context: L('#C026D3', 'ring'), k_hook: L('#06B6D4', 'hook'), k_api: L('#3B82F6', 'arrows'),
  k_query: L('#FF4154', 'cloudDown'), k_types: L('#6366F1', 'tee'), k_const: L('#F59E0B', 'hash'), k_utils: L('#14B8A6', 'gear'),
  k_config: L('#D946EF', 'sliders'), k_stories: L('#FF4785', 'layout'), k_styles: L('#EC4899', 'drop'), k_form: L('#F59E0B', 'form'),
  k_repo: L('#0EA5E9', 'archive'), k_mapper: L('#0D9488', 'shuffle'), k_seed: L('#16A34A', 'sprout'), k_migration: L('#EA580C', 'migrate'),
  k_job: L('#7C3AED', 'clock'), k_event: L('#EC4899', 'wave'), k_decorator: L('#C026D3', 'at'), k_mail: L('#FB7185', 'mail'),
  k_cache: L('#F59E0B', 'boltCircle'), k_log: L('#A8A29E', 'list'), k_error: L('#EF4444', 'bang'), k_ratelimit: L('#F59E0B', 'gauge'),
  k_cors: L('#06B6D4', 'cors'), k_helmet: L('#F97316', 'shieldHalf'), k_crypto: L('#CA8A04', 'key'), k_search: L('#6366F1', 'search'),
  k_flag: L('#A3E635', 'flag'), k_i18n: L('#06B6D4', 'bubble'), k_domain: L('#7C3AED', 'target'), k_plugin: L('#0891B2', 'plug'),
  k_health: L('#10B981', 'chart'), k_init: L('#94A3B8', 'dot'), k_pay: L('#16A34A', 'card'), k_upload: L('#0EA5E9', 'cloud'),
  modscss: L('#CD6799', 'drop'), modcss: L('#1572B6', 'drop'),
};

// ---------------------------------------------------------------- extensions
export const EXT = {
  ts: 'ts', mts: 'ts', cts: 'ts', 'd.ts': 'dts', 'd.mts': 'dts', 'd.cts': 'dts', tsx: 'tsx',
  js: 'js', mjs: 'js', cjs: 'js', jsx: 'jsx', 'min.js': 'muted', 'bundle.js': 'muted', 'chunk.js': 'muted',
  json: 'json', jsonc: 'json', json5: 'json', jsonl: 'json', ndjson: 'json', geojson: 'json', webmanifest: 'json', 'min.css': 'muted',
  html: 'html', htm: 'html', xhtml: 'html', css: 'css', scss: 'scss', sass: 'scss', less: 'less', styl: 'less',
  md: 'md', mdx: 'md', markdown: 'md', rst: 'md', adoc: 'md', svg: 'svg',
  png: 'image', jpg: 'image', jpeg: 'image', gif: 'image', webp: 'image', ico: 'image', icns: 'image', avif: 'image', bmp: 'image', tiff: 'image', heic: 'image',
  psd: 'design', ai: 'design', fig: 'design', sketch: 'design', xd: 'design', figma: 'design', afdesign: 'design', blend: 'design',
  vue: 'vue', svelte: 'svelte', astro: 'astro', pug: 'pug', ejs: 'ejs', hbs: 'hbs', handlebars: 'hbs', njk: 'hbs', liquid: 'hbs', mustache: 'hbs',
  py: 'py', pyw: 'py', pyi: 'py', pyx: 'py', ipynb: 'ipynb', lua: 'lua', c: 'c', h: 'c', cpp: 'cpp', hpp: 'cpp', cc: 'cpp', cxx: 'cpp',
  cs: 'cs', csx: 'cs', csproj: 'cs', sln: 'cs', razor: 'cs', cshtml: 'cs', java: 'java', jar: 'bin', war: 'bin', class: 'bin',
  go: 'go', rs: 'rs', php: 'php', rb: 'rb', erb: 'rb', kt: 'kt', kts: 'kt', swift: 'swift', dart: 'dart', r: 'r', scala: 'scala',
  hs: 'hs', ex: 'ex', exs: 'ex', heex: 'ex', clj: 'clj', cljs: 'clj', jl: 'jl', zig: 'zig', sol: 'sol', wasm: 'wasm', wat: 'wasm', asm: 'asm', s: 'asm', tex: 'tex', nix: 'nix',
  sh: 'sh', bash: 'sh', zsh: 'sh', fish: 'sh', bat: 'bat', cmd: 'bat', ps1: 'ps1', psm1: 'ps1',
  xml: 'xml', xsl: 'xml', xsd: 'xml', plist: 'xml', yaml: 'yaml', yml: 'yaml', toml: 'toml', ini: 'ini', cfg: 'ini', conf: 'ini', properties: 'ini', editorconfig: 'editorconfig',
  env: 'env', sql: 'sql', graphql: 'gql', gql: 'gql', prisma: 'prisma', proto: 'proto', tf: 'tf', tfvars: 'tf', hcl: 'tf',
  csv: 'csv', tsv: 'csv', parquet: 'csv', avro: 'csv', sqlite: 'sqlite', sqlite3: 'sqlite', db: 'sqlite', mdb: 'sqlite', http: 'http', rest: 'http',
  xls: 'xls', xlsx: 'xls', ods: 'xls', doc: 'docx', docx: 'docx', odt: 'docx', rtf: 'docx', ppt: 'ppt', pptx: 'ppt', odp: 'ppt', pdf: 'pdf', txt: 'txt',
  lock: 'lock', log: 'log', zip: 'zip', rar: 'zip', '7z': 'zip', gz: 'zip', tar: 'zip', tgz: 'zip', bz2: 'zip', xz: 'zip',
  mp3: 'audio', wav: 'audio', ogg: 'audio', flac: 'audio', m4a: 'audio', mp4: 'video', mov: 'video', webm: 'video', mkv: 'video', avi: 'video',
  woff: 'font', woff2: 'font', ttf: 'font', otf: 'font', eot: 'font',
  pem: 'cert', crt: 'cert', cer: 'cert', key: 'cert', pfx: 'cert', p12: 'cert', pub: 'cert', gpg: 'cert', asc: 'cert',
  exe: 'bin', dll: 'bin', so: 'bin', dylib: 'bin', bin: 'bin', o: 'bin', obj: 'bin', a: 'bin', lib: 'bin', msi: 'bin', apk: 'bin', ipa: 'bin', dmg: 'bin', deb: 'bin', rpm: 'bin',
  map: 'muted', bak: 'muted', tmp: 'muted', swp: 'muted', orig: 'muted', patch: 'muted', diff: 'muted', cache: 'muted',
  toc: 'toc', mk: 'make', cmake: 'make', gradle: 'java', 'test.mjs': 'test', 'spec.mjs': 'test',
  // tests
  'test.ts': 'test', 'spec.ts': 'test', 'test.tsx': 'test', 'spec.tsx': 'test', 'test.js': 'test', 'spec.js': 'test', 'test.jsx': 'test', 'spec.jsx': 'test',
  'e2e.ts': 'test', 'e2e-spec.ts': 'test', 'cy.ts': 'test', 'cy.js': 'test', 'test.py': 'test', 'test.go': 'test', 'test.rs': 'test', 'snap': 'test',
  // css modules / styles
  'module.scss': 'modscss', 'module.sass': 'modscss', 'module.less': 'modscss', 'module.css': 'modcss',
  'styles.ts': 'k_styles', 'styles.tsx': 'k_styles', 'styled.ts': 'k_styles', 'styled.tsx': 'k_styles', 'css.ts': 'k_styles', 'css.tsx': 'k_styles',
  // config files: anything.config.ts
  'config.ts': 'k_config', 'config.js': 'k_config', 'config.mjs': 'k_config', 'config.cjs': 'k_config', 'config.mts': 'k_config', 'config.cts': 'k_config',
  'rc.js': 'k_config', 'rc.json': 'k_config', 'rc.cjs': 'k_config', 'rc.yml': 'k_config', 'rc.yaml': 'k_config',
  // env helpers
  'env.ts': 'env', 'env.js': 'env', 'env.mjs': 'env', 'env.d.ts': 'env', 'env.json': 'env',
  // framework modules
  'module.ts': 'k_module', 'module.js': 'k_module', 'component.ts': 'k_component', 'component.js': 'k_component', 'component.html': 'k_component',
  'component.scss': 'k_styles', 'component.css': 'k_styles', 'component.spec.ts': 'test',
};

// ".env", ".env.local", ".env.production.local", "production.env", "env.example" ...
for (const v of ['local', 'development', 'dev', 'production', 'prod', 'test', 'testing', 'staging', 'stage', 'preview', 'qa', 'ci', 'example', 'sample', 'template', 'defaults', 'default', 'schema',
  'development.local', 'production.local', 'test.local', 'staging.local', 'local.example', 'example.local', 'docker', 'vault', 'encrypted', 'enc', 'backup', 'prod.local', 'dev.local']) EXT[`env.${v}`] = 'env';

// ---------------------------------------------------------------- semantic words
export const SEMANTIC = {
  k_module: ['module', 'modules'],
  k_component: ['component', 'container-component', 'view-component'],
  k_schema: ['schema', 'schemas', 'model', 'models', 'entity', 'entities', 'dto', 'dtos', 'document', 'table'],
  k_valid: ['validation', 'validations', 'validator', 'validators', 'rules', 'constraint', 'constraints'],
  k_service: ['service', 'services', 'manager', 'facade', 'usecase', 'use-case', 'usecases', 'interactor'],
  k_controller: ['controller', 'controllers', 'handler', 'handlers', 'resolver', 'resolvers', 'view', 'views', 'action', 'actions-server', 'endpoint', 'endpoints'],
  k_route: ['route', 'routes', 'router', 'routing', 'urls', 'paths'],
  k_middleware: ['middleware', 'middlewares', 'interceptor', 'interceptors', 'pipe', 'pipes', 'filter', 'filters'],
  k_guard: ['guard', 'guards', 'auth', 'authentication', 'authorization', 'permissions', 'permission', 'policy', 'policies', 'strategy', 'strategies', 'role', 'roles', 'acl', 'rbac', 'session', 'login', 'passport', 'oauth', 'jwt-strategy'],
  k_state: ['store', 'stores', 'slice', 'slices', 'reducer', 'reducers', 'actions', 'selectors', 'selector', 'saga', 'sagas', 'atoms', 'atom', 'state', 'effects'],
  k_context: ['context', 'provider', 'providers'],
  k_hook: ['hook', 'hooks'],
  k_api: ['api', 'client', 'http', 'rest', 'sdk', 'requests', 'axios', 'fetcher-api', 'rpc', 'grpc', 'trpc'],
  k_query: ['query', 'queries', 'mutation', 'mutations', 'fetcher', 'loader', 'loaders', 'subscription', 'subscriptions'],
  k_types: ['types', 'type', 'interfaces', 'interface', 'typings', 'contract', 'contracts', 'declarations'],
  k_const: ['constants', 'constant', 'consts', 'enums', 'enum', 'defaults', 'config-constants'],
  k_utils: ['utils', 'util', 'helpers', 'helper', 'tools', 'common', 'shared', 'lib', 'misc', 'functions'],
  k_stories: ['stories', 'story'],
  k_styles: ['style', 'styles', 'theme', 'themes', 'tokens', 'colors', 'typography'],
  k_form: ['form', 'forms', 'field', 'fields'],
  k_repo: ['repository', 'repositories', 'repo', 'dao', 'dal', 'datasource', 'data-source', 'persistence'],
  k_mapper: ['mapper', 'mappers', 'serializer', 'serializers', 'transformer', 'transformers', 'converter', 'parser', 'formatter', 'formatters', 'presenter', 'adapter'],
  k_seed: ['seed', 'seeds', 'seeder', 'seeders', 'factory', 'factories', 'fixture-db'],
  k_migration: ['migration', 'migrations', 'migrate'],
  k_job: ['job', 'jobs', 'processor', 'processors', 'worker', 'workers', 'cron', 'task', 'tasks', 'queue', 'queues', 'scheduler', 'schedule', 'consumer', 'producer'],
  k_event: ['event', 'events', 'listener', 'listeners', 'subscriber', 'subscribers', 'emitter', 'gateway', 'gateways', 'socket', 'sockets', 'ws', 'websocket', 'signal', 'signals', 'observer', 'channel', 'channels', 'pubsub'],
  k_decorator: ['decorator', 'decorators', 'directive', 'directives', 'annotation', 'annotations'],
  k_mail: ['mail', 'mailer', 'email', 'emails', 'smtp', 'sms', 'notification', 'notifications', 'template-email'],
  k_cache: ['cache', 'caching', 'memoize', 'lru', 'redis'],
  k_log: ['logger', 'log', 'logging', 'logs', 'audit', 'winston', 'pino'],
  k_error: ['error', 'errors', 'exception', 'exceptions', 'fault', 'error-handler', 'errorhandler', 'failure', 'failures'],
  k_ratelimit: ['ratelimit', 'rate-limit', 'rate-limiter', 'ratelimiter', 'throttle', 'throttler', 'limiter', 'quota', 'debounce'],
  k_cors: ['cors', 'cross-origin'],
  k_helmet: ['helmet', 'csrf', 'xss', 'csp', 'sanitize', 'sanitizer', 'security', 'headers', 'hpp'],
  k_crypto: ['crypto', 'encryption', 'encrypt', 'hash', 'hashing', 'bcrypt', 'argon2', 'token', 'tokens', 'secret', 'secrets', 'jwt', 'cert', 'keys', 'signature', 'cipher'],
  k_search: ['search', 'elastic', 'algolia', 'indexer', 'index-search'],
  k_flag: ['flags', 'feature-flags', 'toggles'],
  k_i18n: ['i18n', 'locale', 'locales', 'lang', 'translation', 'translations', 'intl', 'l10n'],
  k_domain: ['domain', 'aggregate', 'aggregates', 'value-object', 'command', 'commands', 'saga-domain', 'usecase-domain'],
  k_plugin: ['plugin', 'plugins', 'extension', 'extensions', 'addon', 'integration', 'integrations', 'webhook', 'webhooks', 'provider-ext'],
  k_health: ['health', 'healthcheck', 'health-check', 'metrics', 'monitoring', 'telemetry', 'tracing', 'analytics'],
  k_pay: ['payment', 'payments', 'billing', 'stripe', 'checkout', 'order', 'orders', 'cart', 'invoice', 'invoices'],
  k_upload: ['upload', 'uploads', 'storage', 's3', 'bucket', 'multer', 'files'],
  test: ['mock', 'mocks', 'fixtures', 'fixture', 'stub', 'stubs', 'setup-tests', 'testing', 'test-utils', 'testutils', 'factories-test', 'fake', 'fakes', 'spy'],
};
export const SEM_EXTS = ['ts', 'js', 'tsx', 'jsx', 'mts', 'mjs', 'cjs', 'cts', 'py', 'go', 'rs', 'java', 'php', 'rb', 'cs', 'kt'];
export const SEM_COMPOUND_EXTS = ['ts', 'js', 'tsx', 'jsx', 'mts', 'mjs', 'cjs', 'cts'];

// ---------------------------------------------------------------- exact file names
export const NAMES = {
  // node / package managers
  'package.json': 'pkgjson', 'package-lock.json': 'lock', 'npm-shrinkwrap.json': 'lock', 'pnpm-lock.yaml': 'lock', 'yarn.lock': 'lock', 'bun.lockb': 'lock', 'bun.lock': 'lock',
  '.npmrc': 'npm', '.yarnrc': 'npm', '.yarnrc.yml': 'npm', 'pnpm-workspace.yaml': 'npm', '.npmignore': 'npm', '.pnpmfile.cjs': 'npm', 'bunfig.toml': 'npm', '.nvmrc': 'nvm', '.node-version': 'nvm', '.tool-versions': 'nvm', '.python-version': 'nvm', '.ruby-version': 'nvm', '.sdkmanrc': 'nvm',
  // ts / js config
  'tsconfig.json': 'tsconfig', 'tsconfig.app.json': 'tsconfig', 'tsconfig.node.json': 'tsconfig', 'tsconfig.base.json': 'tsconfig', 'tsconfig.build.json': 'tsconfig', 'tsconfig.spec.json': 'tsconfig', 'tsconfig.eslint.json': 'tsconfig', 'tsconfig.lib.json': 'tsconfig', 'tsconfig.paths.json': 'tsconfig', 'tsconfig.dev.json': 'tsconfig', 'tsconfig.prod.json': 'tsconfig', 'tsconfig.test.json': 'tsconfig', 'tsconfig.cjs.json': 'tsconfig', 'tsconfig.esm.json': 'tsconfig', 'jsconfig.json': 'tsconfig', 'tsup.config.ts': 'rollup', 'tsdown.config.ts': 'rollup',
  // vite & friends
  'vite.config.ts': 'vite', 'vite.config.js': 'vite', 'vite.config.mts': 'vite', 'vite.config.mjs': 'vite', 'vite.config.cts': 'vite', 'vite.config.cjs': 'vite', 'vite-env.d.ts': 'vite', 'vite.config.base.ts': 'vite', 'vite.config.dev.ts': 'vite', 'vite.config.prod.ts': 'vite', 'vite.config.lib.ts': 'vite',
  'vitest.config.ts': 'vitest', 'vitest.config.js': 'vitest', 'vitest.config.mts': 'vitest', 'vitest.workspace.ts': 'vitest', 'vitest.workspace.js': 'vitest', 'vitest.setup.ts': 'vitest', 'vitest.setup.js': 'vitest',
  'webpack.config.js': 'webpack', 'webpack.config.ts': 'webpack', 'webpack.common.js': 'webpack', 'webpack.dev.js': 'webpack', 'webpack.prod.js': 'webpack',
  'rollup.config.js': 'rollup', 'rollup.config.ts': 'rollup', 'rollup.config.mjs': 'rollup', 'esbuild.config.js': 'rollup', 'esbuild.config.mjs': 'rollup', 'rspack.config.js': 'rollup', 'rspack.config.ts': 'rollup', 'parcel.config.js': 'rollup', '.parcelrc': 'rollup',
  'babel.config.js': 'babel', 'babel.config.json': 'babel', 'babel.config.cjs': 'babel', '.babelrc': 'babel', '.babelrc.json': 'babel', '.babelrc.js': 'babel', '.swcrc': 'babel',
  'turbo.json': 'turbo', 'nx.json': 'turbo', 'lerna.json': 'turbo', 'rush.json': 'turbo', 'project.json': 'turbo', 'workspace.json': 'turbo',
  'eslint.config.js': 'eslint', 'eslint.config.mjs': 'eslint', 'eslint.config.cjs': 'eslint', 'eslint.config.ts': 'eslint', '.eslintrc': 'eslint', '.eslintrc.json': 'eslint', '.eslintrc.js': 'eslint', '.eslintrc.cjs': 'eslint', '.eslintrc.yml': 'eslint', '.eslintrc.yaml': 'eslint', '.eslintignore': 'eslint', '.eslintcache': 'muted',
  '.prettierrc': 'prettier', '.prettierrc.json': 'prettier', '.prettierrc.js': 'prettier', '.prettierrc.cjs': 'prettier', '.prettierrc.yml': 'prettier', '.prettierrc.yaml': 'prettier', '.prettierrc.toml': 'prettier', 'prettier.config.js': 'prettier', 'prettier.config.mjs': 'prettier', 'prettier.config.cjs': 'prettier', '.prettierignore': 'prettier',
  '.oxlintrc.json': 'oxlint', 'oxlint.json': 'oxlint', '.oxfmtrc.json': 'oxlint', 'biome.json': 'oxlint', 'biome.jsonc': 'oxlint',
  '.stylelintrc': 'editorconfig', '.stylelintrc.json': 'editorconfig', 'stylelint.config.js': 'editorconfig', 'stylelint.config.mjs': 'editorconfig', '.stylelintignore': 'editorconfig', 'commitlint.config.js': 'editorconfig', 'commitlint.config.ts': 'editorconfig', '.commitlintrc.json': 'editorconfig', '.lintstagedrc': 'editorconfig', '.lintstagedrc.json': 'editorconfig', 'lint-staged.config.js': 'editorconfig', 'lefthook.yml': 'editorconfig', '.editorconfig': 'editorconfig', '.browserslistrc': 'editorconfig', 'browserslist': 'editorconfig', '.sassrc': 'editorconfig',
  'jest.config.js': 'jest', 'jest.config.ts': 'jest', 'jest.config.mjs': 'jest', 'jest.config.cjs': 'jest', 'jest.setup.js': 'jest', 'jest.setup.ts': 'jest', 'jest-setup.ts': 'jest', 'setuptests.ts': 'jest', 'setuptests.js': 'jest', '.mocharc.json': 'jest', '.mocharc.js': 'jest', '.mocharc.yml': 'jest', 'karma.conf.js': 'jest',
  'cypress.config.ts': 'cypress', 'cypress.config.js': 'cypress', 'cypress.json': 'cypress', 'playwright.config.ts': 'playwright', 'playwright.config.js': 'playwright',
  'tailwind.config.js': 'tailwind', 'tailwind.config.ts': 'tailwind', 'tailwind.config.cjs': 'tailwind', 'tailwind.config.mjs': 'tailwind',
  'postcss.config.js': 'postcss', 'postcss.config.cjs': 'postcss', 'postcss.config.mjs': 'postcss', '.postcssrc': 'postcss', '.postcssrc.json': 'postcss',
  // frameworks
  'next.config.js': 'next', 'next.config.mjs': 'next', 'next.config.ts': 'next', 'next-env.d.ts': 'next', 'middleware.ts': 'k_middleware', 'middleware.js': 'k_middleware',
  'nuxt.config.ts': 'vue', 'nuxt.config.js': 'vue', 'vue.config.js': 'vue', 'svelte.config.js': 'svelte', 'astro.config.mjs': 'astro', 'astro.config.ts': 'astro', 'remix.config.js': 'next', 'gatsby-config.js': 'next',
  'angular.json': 'angular', '.angular-cli.json': 'angular', 'nest-cli.json': 'nest', '.storybook': 'storybook', 'storybook.config.ts': 'storybook',
  'app.json': 'expo', 'app.config.js': 'expo', 'app.config.ts': 'expo', 'eas.json': 'expo', 'metro.config.js': 'expo', 'capacitor.config.ts': 'expo', 'capacitor.config.json': 'expo', 'ionic.config.json': 'expo',
  'tauri.conf.json': 'deploy', 'electron-builder.yml': 'deploy', 'electron.vite.config.ts': 'vite', 'forge.config.js': 'deploy',
  // db / orm / api tooling
  'schema.prisma': 'prisma', 'drizzle.config.ts': 'k_schema', 'knexfile.js': 'k_schema', 'knexfile.ts': 'k_schema', 'ormconfig.json': 'k_schema', 'ormconfig.js': 'k_schema', 'ormconfig.ts': 'k_schema', '.sequelizerc': 'k_schema', 'mikro-orm.config.ts': 'k_schema', 'typeorm.config.ts': 'k_schema', 'data-source.ts': 'k_schema', 'alembic.ini': 'k_migration', 'migrate.ts': 'k_migration', 'migrate.js': 'k_migration',
  'codegen.yml': 'ai', 'codegen.ts': 'ai', 'codegen.yaml': 'ai', 'openapi.yaml': 'k_api', 'openapi.yml': 'k_api', 'openapi.json': 'k_api', 'swagger.json': 'k_api', 'swagger.yaml': 'k_api', 'swagger.yml': 'k_api', 'postman_collection.json': 'k_api', 'insomnia.json': 'k_api', 'schema.graphql': 'gql', 'schema.gql': 'gql',
  // deploy / ci
  'dockerfile': 'docker', 'dockerfile.dev': 'docker', 'dockerfile.prod': 'docker', '.dockerignore': 'docker', 'docker-compose.yml': 'docker', 'docker-compose.yaml': 'docker', 'docker-compose.override.yml': 'docker', 'docker-compose.dev.yml': 'docker', 'docker-compose.prod.yml': 'docker', 'docker-compose.test.yml': 'docker', 'compose.yml': 'docker', 'compose.yaml': 'docker', 'compose.override.yml': 'docker', 'docker-bake.hcl': 'docker', 'nginx.conf': 'deploy', 'caddyfile': 'deploy', '.htaccess': 'deploy', 'apache.conf': 'deploy', 'haproxy.cfg': 'deploy',
  'vercel.json': 'deploy', 'netlify.toml': 'deploy', 'fly.toml': 'deploy', 'render.yaml': 'deploy', 'railway.json': 'deploy', 'railway.toml': 'deploy', 'wrangler.toml': 'deploy', 'wrangler.json': 'deploy', 'amplify.yml': 'deploy', 'app.yaml': 'deploy', 'serverless.yml': 'deploy', 'serverless.yaml': 'deploy', 'serverless.ts': 'deploy', 'template.yaml': 'deploy', 'samconfig.toml': 'deploy', 'procfile': 'make', 'firebase.json': 'firebase', '.firebaserc': 'firebase', 'firestore.rules': 'firebase', 'firestore.indexes.json': 'firebase', 'cdk.json': 'deploy', 'pulumi.yaml': 'deploy', 'skaffold.yaml': 'deploy', 'chart.yaml': 'deploy', 'values.yaml': 'deploy', 'kustomization.yaml': 'deploy',
  '.gitlab-ci.yml': 'ci', '.travis.yml': 'ci', 'azure-pipelines.yml': 'ci', 'jenkinsfile': 'ci', 'cloudbuild.yaml': 'ci', 'bitbucket-pipelines.yml': 'ci', '.drone.yml': 'ci', 'appveyor.yml': 'ci', 'buildkite.yml': 'ci', 'codecov.yml': 'ci', '.codecov.yml': 'ci', 'dependabot.yml': 'ci', 'renovate.json': 'ci', '.renovaterc': 'ci', 'renovate.json5': 'ci',
  // env
  '.env': 'env', '.envrc': 'env', '.env.local': 'env', '.env.development': 'env', '.env.production': 'env', '.env.test': 'env', '.env.example': 'env', '.env.sample': 'env', '.env.staging': 'env', 'env.example': 'env', 'example.env': 'env',
  // git & repo meta
  '.gitignore': 'git', '.gitattributes': 'git', '.gitmodules': 'git', '.gitkeep': 'git', '.gitconfig': 'git', '.mailmap': 'git', '.git-blame-ignore-revs': 'git', '.hgignore': 'git', 'codeowners': 'git', 'funding.yml': 'git', 'pull_request_template.md': 'git',
  'readme.md': 'readme', 'readme.txt': 'readme', 'readme': 'readme', 'readme.rst': 'readme', 'contributing.md': 'readme', 'code_of_conduct.md': 'readme', 'security.md': 'readme', 'support.md': 'readme', 'authors': 'readme', 'authors.md': 'readme', 'contributors.md': 'readme', 'notice': 'readme', 'architecture.md': 'readme', 'roadmap.md': 'readme', 'todo': 'readme', 'todo.md': 'readme', 'notes.md': 'readme', 'install.md': 'readme', 'usage.md': 'readme', 'faq.md': 'readme',
  'license': 'license', 'license.md': 'license', 'license.txt': 'license', 'licence': 'license', 'licence.md': 'license', 'copying': 'license', 'unlicense': 'license',
  'changelog.md': 'changelog', 'changelog.txt': 'changelog', 'changelog': 'changelog', 'changes.md': 'changelog', 'history.md': 'changelog', 'releases.md': 'changelog', 'release-notes.md': 'changelog', 'version': 'changelog', '.versionrc': 'changelog',
  'claude.md': 'ai', 'agents.md': 'ai', 'gemini.md': 'ai', '.cursorrules': 'ai', '.clinerules': 'ai', 'copilot-instructions.md': 'ai', 'prompt.md': 'ai', 'prompts.md': 'ai', 'skill.md': 'ai', 'llms.txt': 'ai', '.mcp.json': 'ai', 'mcp.json': 'ai',
  // web root files
  'index.html': 'html', 'robots.txt': 'k_search', 'sitemap.xml': 'k_search', 'humans.txt': 'txt', 'manifest.json': 'json', 'manifest.webmanifest': 'json', 'sw.js': 'k_plugin', 'service-worker.js': 'k_plugin', 'service-worker.ts': 'k_plugin', 'workbox-config.js': 'k_plugin', '_redirects': 'deploy', '_headers': 'deploy', 'favicon.ico': 'image', 'security.txt': 'k_helmet', 'cors.json': 'k_cors', 'cors.ts': 'k_cors', 'cors.js': 'k_cors',
  // python
  'requirements.txt': 'py', 'requirements-dev.txt': 'py', 'requirements.in': 'py', 'pyproject.toml': 'py', 'pipfile': 'py', 'pipfile.lock': 'lock', 'poetry.lock': 'lock', 'uv.lock': 'lock', 'setup.py': 'py', 'setup.cfg': 'py', 'tox.ini': 'py', 'pytest.ini': 'test', 'conftest.py': 'test', 'manage.py': 'py', 'wsgi.py': 'py', 'asgi.py': 'py', '__init__.py': 'k_init', '__main__.py': 'py', 'app.py': 'py', 'main.py': 'py',
  'models.py': 'k_schema', 'schemas.py': 'k_schema', 'schema.py': 'k_schema', 'entities.py': 'k_schema', 'views.py': 'k_controller', 'viewsets.py': 'k_controller', 'urls.py': 'k_route', 'routes.py': 'k_route', 'routers.py': 'k_route', 'router.py': 'k_route', 'serializers.py': 'k_mapper', 'forms.py': 'k_form', 'admin.py': 'k_guard', 'permissions.py': 'k_guard', 'auth.py': 'k_guard', 'security.py': 'k_helmet', 'tasks.py': 'k_job', 'signals.py': 'k_event', 'settings.py': 'k_config', 'config.py': 'k_config', 'utils.py': 'k_utils', 'helpers.py': 'k_utils', 'constants.py': 'k_const', 'tests.py': 'test', 'dependencies.py': 'k_guard', 'database.py': 'k_state', 'db.py': 'k_state', 'crud.py': 'k_repo', 'exceptions.py': 'k_error', 'middleware.py': 'k_middleware', 'celery.py': 'k_job', 'apps.py': 'k_module',
  // go / rust / java / dotnet / php / ruby
  'go.mod': 'go', 'go.sum': 'lock', 'go.work': 'go', 'main.go': 'go', 'cargo.toml': 'rs', 'cargo.lock': 'lock', 'main.rs': 'rs', 'lib.rs': 'rs', 'mod.rs': 'k_module', 'build.rs': 'rs', 'rust-toolchain.toml': 'rs',
  'pom.xml': 'java', 'build.gradle': 'java', 'build.gradle.kts': 'java', 'settings.gradle': 'java', 'settings.gradle.kts': 'java', 'gradle.properties': 'java', 'gradlew': 'java', 'gradlew.bat': 'java', 'application.properties': 'k_config', 'application.yml': 'k_config', 'application.yaml': 'k_config', 'main.java': 'java',
  'program.cs': 'cs', 'startup.cs': 'cs', 'appsettings.json': 'k_config', 'appsettings.development.json': 'k_config', 'appsettings.production.json': 'k_config', 'launchsettings.json': 'k_config', 'global.json': 'k_config', 'directory.build.props': 'cs', 'nuget.config': 'cs', 'packages.config': 'cs',
  'composer.json': 'php', 'composer.lock': 'lock', 'artisan': 'k_entry', 'gemfile': 'rb', 'gemfile.lock': 'lock', 'rakefile': 'rb', 'config.ru': 'rb', '.rubocop.yml': 'rb', 'makefile': 'make', 'cmakelists.txt': 'make', 'justfile': 'make', 'taskfile.yml': 'make', 'build.sh': 'sh',
  'deno.json': 'npm', 'deno.jsonc': 'npm', 'deno.lock': 'lock', 'pubspec.yaml': 'dart', 'pubspec.lock': 'lock', 'analysis_options.yaml': 'dart', 'package.swift': 'swift', 'podfile': 'swift', 'podfile.lock': 'lock',
  // lua / ESO addon helpers
  'init.lua': 'lua', 'main.lua': 'lua', 'bindings.xml': 'k_config', 'pregameuiinit.lua': 'k_entry', '.luacheckrc': 'editorconfig', '.luarc.json': 'editorconfig', 'stylua.toml': 'editorconfig', '.stylua.toml': 'editorconfig',
  // JS entry points
  'index.ts': 'k_entry', 'index.js': 'k_entry', 'index.tsx': 'k_entry', 'index.jsx': 'k_entry', 'index.mjs': 'k_entry', 'index.cjs': 'k_entry', 'index.mts': 'k_entry', 'index.d.ts': 'dts', 'main.ts': 'k_entry', 'main.js': 'k_entry', 'main.tsx': 'k_entry', 'main.jsx': 'k_entry', 'main.mjs': 'k_entry', 'bootstrap.ts': 'k_entry', 'bootstrap.js': 'k_entry', 'entry.ts': 'k_entry', 'entry.js': 'k_entry', 'entry.client.tsx': 'k_entry', 'entry.server.tsx': 'k_entry',
  'app.ts': 'k_server', 'app.js': 'k_server', 'app.mjs': 'k_server', 'server.ts': 'k_server', 'server.js': 'k_server', 'server.mjs': 'k_server', 'server.tsx': 'k_server', 'serve.ts': 'k_server', 'serve.js': 'k_server', 'api.ts': 'k_api', 'api.js': 'k_api', 'app.tsx': 'k_app', 'app.jsx': 'k_app', 'app.vue': 'k_app', 'app.svelte': 'k_app', 'app.component.ts': 'k_app', 'app.component.html': 'k_app', 'app.module.ts': 'k_module', 'root.tsx': 'k_app', '_app.tsx': 'k_app', '_app.js': 'k_app', '_document.tsx': 'k_app', '_document.js': 'k_app', 'layout.tsx': 'k_app', 'page.tsx': 'k_app', 'layout.jsx': 'k_app', 'page.jsx': 'k_app', 'loading.tsx': 'k_app', 'error.tsx': 'k_error', 'not-found.tsx': 'k_error', 'route.ts': 'k_route', 'global.d.ts': 'dts', 'globals.d.ts': 'dts', 'custom.d.ts': 'dts', 'declarations.d.ts': 'dts', 'types.d.ts': 'dts',
  'globals.css': 'css', 'global.css': 'css', 'global.scss': 'scss', 'reset.css': 'css', 'normalize.css': 'css', 'variables.scss': 'k_styles', '_variables.scss': 'k_styles', '_mixins.scss': 'k_styles', 'mixins.scss': 'k_styles', '_functions.scss': 'k_styles', '_base.scss': 'k_styles', 'main.scss': 'scss', 'main.css': 'css', 'index.scss': 'scss', 'index.css': 'css', 'tokens.css': 'k_styles', 'theme.css': 'k_styles', 'theme.ts': 'k_styles',
};

// ---------------------------------------------------------------- languageIds (unsaved files, plain editors)
export const LANG = {
  typescript: 'ts', typescriptreact: 'tsx', javascript: 'js', javascriptreact: 'jsx', json: 'json', jsonc: 'json', html: 'html', css: 'css', scss: 'scss', sass: 'scss', less: 'less',
  markdown: 'md', python: 'py', lua: 'lua', yaml: 'yaml', xml: 'xml', shellscript: 'sh', bat: 'bat', powershell: 'ps1', dockerfile: 'docker', sql: 'sql', go: 'go', rust: 'rs', php: 'php',
  ruby: 'rb', java: 'java', csharp: 'cs', cpp: 'cpp', c: 'c', vue: 'vue', svelte: 'svelte', graphql: 'gql', toml: 'toml', ini: 'ini', dart: 'dart', kotlin: 'kt', swift: 'swift', makefile: 'make',
  terraform: 'tf', prisma: 'prisma', astro: 'astro', pug: 'pug', handlebars: 'hbs', dotenv: 'env', properties: 'ini', jsonl: 'json', r: 'r', scala: 'scala', haskell: 'hs', elixir: 'ex',
  clojure: 'clj', julia: 'jl', zig: 'zig', solidity: 'sol', wasm: 'wasm', latex: 'tex', nix: 'nix', proto3: 'proto', http: 'http', ignore: 'git', log: 'log', csv: 'csv',
};
