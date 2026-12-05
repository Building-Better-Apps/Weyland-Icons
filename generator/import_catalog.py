"""Import a third-party icon *catalog* (CSV registry, no artwork) into Weyland Icons' dictionary.

Usage:  python3 -I import_catalog.py <catalog_dir> <weyland_theme_json_built_without_import> <out_json>

Idea: for every catalog identity, look at which of its names/extensions my theme ALREADY knows.
If it knows some, the identity is "anchored" to my category/style and the remaining names join it.
Otherwise the identity is new: folders go to a hand-written target category, files get an auto-generated badge.
My own names always win over imported ones (build.mjs only fills gaps).
"""
import collections
import csv
import json
import sys
import zlib

cat_dir, theme_path, out_path = sys.argv[1:4]
theme = json.load(open(theme_path, encoding='utf-8'))
my_folders = theme['folderNames']
my_ext = theme['fileExtensions']
my_names = theme['fileNames']
my_lang = theme['languageIds']


def rd(name):
    return list(csv.DictReader(open(f'{cat_dir}/{name}', encoding='utf-8-sig')))


fol, fa, ex, br, amb = (rd(n) for n in (
    'folder-associations.csv', 'file-associations.csv', 'exact-filename-associations.csv',
    'technology-brands.csv', 'ambiguous-extensions.csv'))

# ------------------------------------------------------------------ folders
NEW_FOLDER_TARGET = {
    # frontend.forms
    'checkboxes': 'forms', 'radios': 'forms', 'buttons': 'components', 'sliders': 'forms', 'sorting': 'layouts', 'pagination': 'layouts',
    'wizards': 'forms', 'steps': 'forms', 'masks': 'forms', 'editors': 'forms', 'code-editors': 'forms',
    # frontend.ui
    'slots': 'components', 'portals': 'components', 'chunks': 'components', 'patterns': 'components', 'popovers': 'components',
    'tooltips': 'components', 'dropdowns': 'components', 'aside': 'layouts', 'gestures': 'components', 'accessibility': 'a11y',
    # utilities
    'number-utils': 'utils', 'collection-utils': 'utils', 'regex-utils': 'utils', 'identity-utils': 'utils', 'device-utils': 'utils',
    'dom-utils': 'utils', 'encoding': 'utils', 'compression': 'utils', 'media-utils': 'utils', 'parsers': 'mappers',
    # gamedev
    'game-scenes': 'games', 'prefabs': 'games', 'game-behaviors': 'games', 'physics': 'games', 'game-animation': 'games',
    'game-ai': 'games', 'hud': 'games', 'save-games': 'games', 'multiplayer': 'games',
    # data
    'relations': 'db', 'deserializers': 'mappers', 'partitions': 'db', 'replication': 'db', 'cdc': 'db', 'data-lake': 'db',
    # architecture
    'entrypoints': 'entrypoints', 'boundaries': 'shared', 'value-objects': 'domain', 'functions': 'utils',
    # routing
    'redirects': 'routes', 'route-params': 'routes', 'protected-routes': 'routes', 'dynamic-routes': 'routes',
    # validation
    'responses': 'api', 'results': 'api', 'diagnostics': 'errors', 'problem-details': 'errors',
    # assets
    'subtitles': 'media', '3d-assets': 'assets', 'textures': 'assets', 'documents-assets': 'docs',
    # blockchain / generated / state / communication / search
    'web3-deployments': 'web3', 'networks': 'web3', 'web3-tokens': 'web3', 'oracles': 'web3',
    'logs-generated': 'logs', 'backups-generated': 'muted-cache', 'framework-build': 'muted-gen', 'storybook-build': 'muted-gen',
    'reducers': 'state-libs', 'selectors': 'state-libs', 'machines': 'state-libs',
    'campaigns': 'mail', 'outbox': 'mail', 'sent': 'mail',
    'indexers': 'search', 'ranking': 'search', 'query-parsers': 'search',
    # misc
    'scientific-data': 'ai', 'medical-imaging': 'ai', 'bioinformatics': 'ai', 'http-clients': 'api', 'mock-api': 'tests',
    'exception-filters': 'middleware', 'domain-services': 'domain', 'decryption': 'crypto', 'captcha': 'security',
    'ml-models': 'ai', 'evals': 'ai', 'feature-store': 'ai', 'mlops': 'ai', 'cloud-config': 'devops', 'serverless': 'devops',
    'publishers': 'events', 'load-balancing': 'devops', 'test-results': 'tests', 'tasks-dev': 'scripts', 'config-files': 'config',
    'nx-config': 'bundlers', 'mobile-screens': 'mobile', 'network-security': 'crypto',
}
by_id = collections.OrderedDict()
for r in fol:
    by_id.setdefault(r['identity'], []).append(r['folder_name'].strip().lower())

folder_alias = {}
unmapped = []
for ident, names in by_id.items():
    votes = collections.Counter(my_folders[n].replace('_folder_', '') for n in names if n in my_folders)
    if votes:
        target = votes.most_common(1)[0][0]
    else:
        target = NEW_FOLDER_TARGET.get(ident)
    if not target:
        unmapped.append(ident)
        continue
    for n in names:
        if n and '/' not in n and '*' not in n and n not in my_folders:
            folder_alias[n] = target

# technology brands -> folder names
ECO = {
    'databases': 'db', 'ai-ml': 'ai', 'cloud-devops': 'devops', 'backend-frameworks': 'backend', 'media-graphics': 'animations',
    'css-ui': 'styles', 'state-data': 'state-libs', 'database-orm': 'db', 'frontend-frameworks': 'src', 'validation-forms': 'validation',
    'observability': 'monitoring', 'mobile-game': 'mobile', 'meta-frameworks': 'next', 'auth-security': 'auth', 'email-messaging': 'mail',
}
TEST_WORDS = ('test', 'spec', 'cypress', 'jest', 'vitest', 'playwright', 'mocha', 'karma', 'puppeteer', 'selenium', 'chai', 'sinon', 'msw')
SEARCH_WORDS = ('elastic', 'algolia', 'meili', 'typesense', 'solr', 'lucene', 'opensearch')
for r in br:
    eco = r['ecosystem']
    for n in r['folder_names'].split(';'):
        n = n.strip().lower()
        if not n or n in my_folders or n in folder_alias or '/' in n or '*' in n:
            continue
        low = (r['id'] + ' ' + r['name']).lower()
        if eco == 'build-testing':
            tgt = 'tests' if any(w in low for w in TEST_WORDS) else 'bundlers'
        elif eco == 'blockchain-search':
            tgt = 'search' if any(w in low for w in SEARCH_WORDS) else 'web3'
        else:
            tgt = ECO.get(eco)
        if tgt:
            folder_alias[n] = tgt

# ------------------------------------------------------------------ files
ROLE_STYLE = {
    'package-manifest': 'pkgjson', 'generated-source': 'muted', 'test-source': 'test', 'file-role-component': 'k_component', 'file-role-layout': 'k_app',
    'file-role-page': 'k_app', 'file-role-route': 'k_route', 'file-role-router': 'k_route', 'file-role-controller': 'k_controller',
    'file-role-service': 'k_service', 'file-role-repository': 'k_repo', 'file-role-middleware': 'k_middleware', 'file-role-schema': 'k_schema',
    'file-role-validator': 'k_valid', 'file-role-dto': 'k_schema', 'file-role-model': 'k_schema', 'file-role-entity': 'k_schema',
    'file-role-types': 'k_types', 'file-role-hooks': 'k_hook', 'file-role-store': 'k_state', 'file-role-slice': 'k_state',
    'file-role-reducer': 'k_state', 'file-role-selector': 'k_state', 'file-role-context': 'k_context', 'file-role-provider': 'k_context',
    'file-role-utils': 'k_utils', 'file-role-helper': 'k_utils', 'file-role-constants': 'k_const', 'file-role-config': 'k_config',
    'file-role-factory': 'k_seed', 'file-role-mapper': 'k_mapper', 'file-role-serializer': 'k_mapper', 'file-role-worker': 'k_job',
    'file-role-job': 'k_job', 'file-role-task': 'k_job', 'file-role-event': 'k_event', 'file-role-listener': 'k_event',
    'file-role-action': 'k_state', 'file-role-query': 'k_query', 'file-role-mutation': 'k_query', 'file-role-resolver': 'k_controller',
    'file-role-guard': 'k_guard', 'file-role-pipe': 'k_middleware', 'file-role-filter': 'k_middleware', 'file-role-interceptor': 'k_middleware',
    'file-role-email': 'k_mail', 'file-role-mail': 'k_mail', 'file-role-notification': 'k_mail', 'file-role-migration': 'k_migration',
    'file-role-seed': 'k_seed', 'file-role-fixure': 'test',
    # special exact-filename groups
    'special-agent-config': 'ai', 'special-editor-config': 'editorconfig', 'special-devops-config': 'deploy', 'special-next-conventions': 'next',
    'special-build-config': 'rollup', 'special-entrypoint': 'k_entry', 'special-api-contract': 'k_api', 'special-docs': 'readme',
    'special-vscode-config': 'k_config', 'special-package-manager': 'npm',
}
PALETTE = ['#6366F1', '#0EA5E9', '#14B8A6', '#F59E0B', '#EC4899', '#8B5CF6', '#22C55E', '#F97316', '#06B6D4', '#E11D48', '#84CC16', '#A855F7']
CAT_COLOR = [
    ('media.image', '#EC4899'), ('media.audio', '#E11D48'), ('media.video', '#BE123C'), ('media.streaming', '#BE123C'), ('media.playlist', '#BE123C'),
    ('media.3d', '#8B5CF6'), ('media.cad', '#0EA5E9'), ('media.subtitles', '#64748B'), ('media.', '#A855F7'), ('science', '#14B8A6'),
    ('data.scientific', '#14B8A6'), ('geo', '#22C55E'), ('binary', '#64748B'), ('ai.', '#A855F7'), ('data', '#D97706'),
    ('design', '#6366F1'), ('archive', '#CA8A04'), ('documentation', '#38BDF8'), ('document', '#2563EB'), ('security', '#CA8A04'),
]
amb_skip = {r['extension'].lower() for r in amb if not r['default_identity']}
amb_default = {r['extension'].lower(): r['default_identity'] for r in amb if r['default_identity']}

ident = collections.OrderedDict()
for r in fa:
    v = ident.setdefault(r['identity'], {'label': r['label'], 'cat': r['category'], 'ext': [], 'suffix': [], 'lang': []})
    val = r['value'].strip().lstrip('.')
    t = r['association_type']
    if t in ('extension', 'compound-extension'):
        v['ext'].append(val.lower())
    elif t == 'filename-suffix':
        v['suffix'].append(val.lower())
    elif t == 'language-id':
        v['lang'].append(val)

new_styles = {}
style_of = {}


def badge_text(i, v):
    src = v['ext'][0] if v['ext'] else ''.join(w[0] for w in v['label'].replace('/', ' ').replace('-', ' ').split())[:3]
    src = src.replace('.', '')
    return (src[:3] or v['label'][:2]).upper()


for i, v in ident.items():
    if i in ROLE_STYLE:
        style_of[i] = ROLE_STYLE[i]
        continue
    votes = collections.Counter(my_ext[e].replace('_file_', '') for e in v['ext'] if e in my_ext)
    if votes:
        style_of[i] = votes.most_common(1)[0][0]
        continue
    usable = [e for e in v['ext'] if e not in amb_skip and (e not in amb_default or amb_default[e] == i)]
    if not usable and not v['lang']:
        continue
    color = next((c for p, c in CAT_COLOR if v['cat'].startswith(p)), PALETTE[zlib.crc32(i.encode()) % len(PALETTE)])
    if v['cat'] == 'language':
        color = PALETTE[zlib.crc32(i.encode()) % len(PALETTE)]
    sid = 'x_' + i.replace('-', '_')
    new_styles[sid] = {'c': color, 't': badge_text(i, v)}
    style_of[i] = sid

file_ext, file_names, languages = {}, {}, {}
for i, v in ident.items():
    s = style_of.get(i)
    if not s:
        continue
    for e in v['ext']:
        if e in amb_skip or (e in amb_default and amb_default[e] != i):
            continue
        if e and e not in my_ext:
            file_ext[e] = s
    for sfx in v['suffix']:
        if sfx not in my_ext:
            file_ext[sfx] = s
        if sfx not in my_names:
            file_names[sfx] = s
    for lg in v['lang']:
        if lg not in my_lang and lg.isidentifier():
            languages[lg] = s
for r in ex:
    n = r['filename_casefolded'].strip().lower()
    s = style_of.get(r['identity'])
    if n and s and n not in my_names:
        file_names[n] = s

used = set(file_ext.values()) | set(file_names.values()) | set(languages.values())
new_styles = {k: v for k, v in new_styles.items() if k in used}

json.dump({'folderAliases': folder_alias, 'newFileStyles': new_styles, 'fileExtensions': file_ext, 'fileNames': file_names, 'languageIds': languages},
          open(out_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=0, sort_keys=True)
print(json.dumps({'folderAliasesAdded': len(folder_alias), 'unmappedFolderIdentities': unmapped, 'newFileStyles': len(new_styles),
                  'extensionsAdded': len(file_ext), 'fileNamesAdded': len(file_names), 'languageIdsAdded': len(languages)}, ensure_ascii=False))
