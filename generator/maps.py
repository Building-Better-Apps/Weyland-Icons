# id -> (logos_id or None, simple-icons slug or None). Official marks only.
BR = {
 'angular': ('angular-icon', 'angular'), 'astro': ('astro-icon', 'astro'), 'babel': ('babel', 'babel'),
 'c': ('c', 'c'), 'clj': ('clojure', 'clojure'), 'cpp': ('c-plusplus', 'cplusplus'), 'cs': ('c-sharp', None),
 'css': ('css-3', 'css'), 'cypress': ('cypress', 'cypress'), 'dart': ('dart', 'dart'),
 'docker': ('docker-icon', 'docker'), 'docx': (None, None), 'editorconfig': (None, None),
 'ejs': (None, 'ejs'), 'env': (None, None), 'eslint': ('eslint', 'eslint'), 'ex': ('elixir', 'elixir'),
 'expo': ('expo', 'expo'), 'firebase': ('firebase', 'firebase'), 'git': ('git-icon', 'git'), 'go': (None, None),
 'gql': ('graphql', 'graphql'), 'hbs': ('handlebars', 'handlebarsdotjs'), 'hs': ('haskell', 'haskell'),
 'html': ('html-5', 'html5'), 'ipynb': ('jupyter', 'jupyter'), 'java': (None, None), 'jest': (None, None),
 'jl': ('julia', 'julia'), 'js': ('javascript', 'javascript'), 'json': (None, None), 'jsx': ('react', 'react'),
 'kt': ('kotlin-icon', 'kotlin'), 'less': (None, None), 'lua': ('lua', 'lua'), 'make': (None, 'cmake'),
 'md': (None, 'markdown'), 'modcss': (None, None), 'modscss': (None, None), 'nest': ('nestjs', 'nestjs'),
 'next': ('nextjs-icon', 'nextdotjs'), 'nix': (None, 'nixos'), 'npm': ('npm-icon', 'npm'),
 'nvm': ('nodejs-icon', 'nodedotjs'), 'oxlint': (None, 'oxc'), 'pdf': (None, None),
 'pkgjson': ('npm-icon', 'npm'), 'php': ('php', 'php'), 'playwright': ('playwright', 'playwright'),
 'postcss': ('postcss', 'postcss'), 'ppt': (None, None), 'prettier': ('prettier', 'prettier'),
 'prisma': ('prisma', 'prisma'), 'ps1': (None, None), 'pug': ('pug', 'pug'), 'py': ('python', 'python'),
 'r': ('r-lang', 'r'), 'rb': ('ruby', 'ruby'), 'rollup': ('rollupjs', 'rollupdotjs'), 'rs': ('rust', 'rust'),
 'scala': ('scala', 'scala'), 'scss': ('sass', 'sass'), 'sh': (None, None), 'sol': ('solidity', 'solidity'),
 'sqlite': ('sqlite', 'sqlite'), 'storybook': ('storybook-icon', 'storybook'), 'svelte': ('svelte-icon', 'svelte'),
 'svg': (None, 'svg'), 'swift': ('swift', 'swift'), 'tailwind': ('tailwindcss-icon', 'tailwindcss'),
 'tex': (None, 'latex'), 'tf': ('terraform-icon', 'terraform'), 'toml': (None, 'toml'), 'ts': ('typescript-icon', 'typescript'),
 'tsx': ('react', 'react'), 'turbo': ('turborepo-icon', 'turborepo'), 'vite': ('vitejs', 'vite'),
 'vitest': ('vitest', 'vitest'), 'vue': ('vue', 'vuedotjs'), 'wasm': (None, None),
 'webpack': ('webpack', 'webpack'), 'xls': (None, None), 'yaml': (None, None), 'zig': ('zig', 'zig'),
 'x_crystal': ('crystal', 'crystal'), 'x_dlang': (None, 'd'), 'x_dockerfile': ('docker-icon', 'docker'),
 'x_elm': ('elm', 'elm'), 'x_erlang': ('erlang', 'erlang'), 'x_fortran': (None, 'fortran'), 'x_fsharp': ('fsharp', 'fsharp'),
 'x_nim': (None, 'nim'), 'x_ocaml': ('ocaml', 'ocaml'), 'x_perl': ('perl', 'perl'), 'x_postcss': ('postcss', 'postcss'),
 'x_purescript': ('purescript', 'purescript'), 'x_reason': ('reasonml', 'reason'), 'x_typst': (None, 'typst'),
 'x_vlang': (None, 'v'), 'x_vyper': (None, None), 'x_data_numpy': ('numpy', 'numpy'), 'x_data_arrow': (None, 'apachearrow'),
 'x_db_duckdb': (None, 'duckdb'), 'x_db_redis': ('redis', 'redis'), 'x_diagram_mermaid': (None, 'mermaid'),
 'x_diagram_drawio': (None, 'diagramsdotnet'), 'x_diagram_excalidraw': (None, 'excalidraw'), 'x_diagram_graphviz': (None, None),
 'x_diagram_plantuml': (None, None), 'x_diagram_tldraw': (None, 'tldraw'), 'x_ml_onnx': (None, 'onnx'),
 'x_ml_pytorch': ('pytorch-icon', 'pytorch'), 'x_ml_tensorflow': ('tensorflow', 'tensorflow'), 'x_ml_tflite': ('tensorflow', 'tensorflow'),
 'x_ml_keras': (None, 'keras'), 'x_ml_safetensors': (None, 'huggingface'), 'x_package_flatpak': (None, 'flatpak'),
 'x_package_gem': (None, 'rubygems'), 'x_package_nuget': (None, 'nuget'), 'x_package_wheel': (None, 'pypi'),
 'x_package_vsix': (None, None), 'x_image_gimp': (None, 'gimp'), 'x_image_krita': (None, 'krita'),
 'x_image_aseprite': (None, 'aseprite'), 'x_model_gltf': (None, 'gltf'), 'x_model_maya': (None, 'autodeskmaya'),
 'x_matlab': (None, None), 'x_data_matlab': (None, None), 'x_cad_solidworks': (None, None),
 'x_thrift': (None, None), 'x_mdc': (None, 'cursor'), 'x_data_r': ('r-lang', 'r'),
 'x_data_python_pickle': ('python', 'python'), 'x_package_crate': ('rust', 'rust'), 'x_image_clipstudio': (None, None),
 'x_image_procreate': (None, None), 'x_document_ebook': (None, None), 'x_bibtex': (None, None),
 'x_cad_fusion': (None, 'autodesk'),
}

# palette (mid-tones that read on dark and light themes)
C = dict(blue='#3B82F6', purple='#8B5CF6', pink='#EC4899', red='#EF4444', orange='#F97316', amber='#F59E0B',
         green='#22C55E', teal='#14B8A6', cyan='#06B6D4', slate='#8A94A8', lime='#84CC16', indigo='#6366F1', rose='#F43F5E')

# generic glyph files: id -> (lucide id, colour name)
G = {
 'ai': ('sparkles', 'purple'), 'asm': ('cpu', 'slate'), 'audio': ('music', 'pink'), 'bat': ('terminal', 'slate'),
 'bin': ('binary', 'slate'), 'cert': ('shield-check', 'amber'), 'changelog': ('history', 'teal'), 'ci': ('workflow', 'green'),
 'csv': ('table', 'green'), 'deploy': ('rocket', 'orange'), 'design': ('pen-tool', 'pink'), 'docx': ('file-text', 'blue'),
 'dts': ('braces', 'blue'), 'font': ('type', 'rose'), 'http': ('send', 'cyan'), 'image': ('image', 'purple'),
 'ini': ('sliders-horizontal', 'slate'), 'license': ('scale', 'amber'), 'lock': ('lock', 'amber'), 'log': ('scroll-text', 'slate'),
 'muted': ('file-clock', 'slate'), 'pdf': ('file-text', 'red'), 'ppt': ('presentation', 'orange'), 'proto': ('file-code', 'cyan'),
 'ps1': ('square-terminal', 'blue'), 'readme': ('book-open', 'cyan'), 'sql': ('database', 'indigo'), 'test': ('flask-conical', 'green'),
 'toc': ('list', 'slate'), 'tsconfig': ('sliders-horizontal', 'blue'), 'txt': ('file-text', 'slate'), 'video': ('clapperboard', 'rose'),
 'xls': ('sheet', 'green'), 'xml': ('code-xml', 'orange'), 'zip': ('file-archive', 'amber'),
 'x_archive_brotli': ('file-archive', 'amber'), 'x_archive_cab': ('file-archive', 'amber'), 'x_archive_legacy': ('file-archive', 'amber'),
 'x_archive_lz': ('file-archive', 'amber'), 'x_archive_zstd': ('file-archive', 'amber'),
 'x_audio_3ga': ('file-audio', 'pink'), 'x_audio_aac': ('file-audio', 'pink'), 'x_audio_ac3': ('file-audio', 'pink'),
 'x_audio_aiff': ('file-audio', 'pink'), 'x_audio_amr': ('file-audio', 'pink'), 'x_audio_ape': ('file-audio', 'pink'),
 'x_audio_au': ('file-audio', 'pink'), 'x_audio_caf': ('file-audio', 'pink'), 'x_audio_dsd': ('file-audio', 'pink'),
 'x_audio_midi': ('piano', 'pink'), 'x_audio_musepack': ('file-audio', 'pink'), 'x_audio_ogg': ('file-audio', 'pink'),
 'x_audio_opus': ('file-audio', 'pink'), 'x_audio_playlist': ('list-music', 'pink'), 'x_audio_plugin': ('plug', 'pink'),
 'x_audio_project': ('audio-waveform', 'pink'), 'x_audio_real': ('file-audio', 'pink'), 'x_audio_soundfont': ('audio-lines', 'pink'),
 'x_audio_speex': ('file-audio', 'pink'), 'x_audio_tta': ('file-audio', 'pink'), 'x_audio_wavpack': ('file-audio', 'pink'),
 'x_audio_webm': ('file-audio', 'pink'), 'x_audio_wma': ('file-audio', 'pink'),
 'x_bibtex': ('quote', 'cyan'), 'x_bio_bed': ('dna', 'teal'), 'x_bio_fasta': ('dna', 'teal'), 'x_bio_fastq': ('dna', 'teal'),
 'x_bio_gff': ('dna', 'teal'), 'x_bio_sam': ('dna', 'teal'), 'x_bio_vcf': ('dna', 'teal'),
 'x_cad_3mf': ('box', 'orange'), 'x_cad_amf': ('box', 'orange'), 'x_cad_dwg': ('drafting-compass', 'orange'),
 'x_cad_dxf': ('drafting-compass', 'orange'), 'x_cad_fusion': ('box', 'orange'), 'x_cad_ifc': ('building-2', 'orange'),
 'x_cad_iges': ('drafting-compass', 'orange'), 'x_cad_rhino': ('box', 'orange'), 'x_cad_solidworks': ('cog', 'orange'),
 'x_cad_step': ('drafting-compass', 'orange'), 'x_certificate_keystore': ('key-round', 'amber'),
 'x_data_bson': ('braces', 'green'), 'x_data_cbor': ('braces', 'green'), 'x_data_hdf5': ('database', 'green'),
 'x_data_matlab': ('sigma', 'orange'), 'x_data_msgpack': ('braces', 'green'), 'x_data_netcdf': ('database', 'green'),
 'x_data_orc': ('database', 'green'), 'x_data_zarr': ('database', 'green'),
 'x_diagram_bpmn': ('workflow', 'indigo'), 'x_diagram_dbml': ('database', 'indigo'), 'x_diagram_graphviz': ('network', 'indigo'),
 'x_diagram_plantuml': ('git-fork', 'indigo'),
 'x_document_comic': ('book-image', 'rose'), 'x_document_djvu': ('file-text', 'slate'), 'x_document_ebook': ('book-open', 'rose'),
 'x_document_xps': ('file-text', 'slate'), 'x_font_source': ('type', 'rose'),
 'x_gis_flatgeobuf': ('map', 'teal'), 'x_gis_geopackage': ('map', 'teal'), 'x_gis_gpx': ('route', 'teal'), 'x_gis_kml': ('map-pin', 'teal'),
 'x_gis_osm': ('map', 'teal'), 'x_gis_pointcloud': ('scatter-chart', 'teal'), 'x_gis_shapefile': ('map', 'teal'),
 'x_gis_topojson': ('map', 'teal'), 'x_gis_wkt': ('map-pin', 'teal'),
 'x_haptics': ('vibrate', 'slate'), 'x_hlsl_glsl': ('triangle', 'purple'),
 'x_image_apng': ('image', 'purple'), 'x_image_astc': ('image', 'purple'), 'x_image_basis': ('image', 'purple'),
 'x_image_camera_raw': ('camera', 'purple'), 'x_image_cdr': ('image', 'purple'), 'x_image_clipstudio': ('brush', 'purple'),
 'x_image_dds': ('image', 'purple'), 'x_image_dpx': ('image', 'purple'), 'x_image_emf_wmf': ('image', 'purple'),
 'x_image_eps': ('image', 'purple'), 'x_image_exr': ('image', 'purple'), 'x_image_hdr': ('image', 'purple'),
 'x_image_jp2': ('image', 'purple'), 'x_image_jxl': ('image', 'purple'), 'x_image_jxr': ('image', 'purple'),
 'x_image_ktx': ('image', 'purple'), 'x_image_netpbm': ('image', 'purple'), 'x_image_openraster': ('image', 'purple'),
 'x_image_pcx': ('image', 'purple'), 'x_image_procreate': ('brush', 'purple'), 'x_image_pvr': ('image', 'purple'),
 'x_image_qoi': ('image', 'purple'), 'x_image_ras': ('image', 'purple'), 'x_image_sai': ('brush', 'purple'),
 'x_image_sgi': ('image', 'purple'), 'x_image_tga': ('image', 'purple'),
 'x_matlab': ('sigma', 'orange'), 'x_mdc': ('sparkles', 'purple'),
 'x_medical_dicom': ('heart-pulse', 'red'), 'x_medical_nifti': ('brain', 'red'), 'x_medical_nrrd': ('heart-pulse', 'red'),
 'x_ml_engine': ('cpu', 'purple'), 'x_ml_ggml': ('brain-circuit', 'purple'), 'x_ml_gguf': ('brain-circuit', 'purple'),
 'x_ml_weights': ('brain-circuit', 'purple'), 'x_mobile_provisioning': ('smartphone', 'slate'),
 'x_model_3ds': ('box', 'orange'), 'x_model_alembic': ('box', 'orange'), 'x_model_bvh': ('person-standing', 'orange'),
 'x_model_dae': ('box', 'orange'), 'x_model_fbx': ('box', 'orange'), 'x_model_ply': ('box', 'orange'),
 'x_model_stl': ('box', 'orange'), 'x_model_usd': ('layers', 'orange'), 'x_model_vdb': ('cloud', 'orange'), 'x_model_vox': ('box', 'orange'),
 'x_molecular_pdb': ('atom', 'teal'), 'x_move': ('braces', 'cyan'),
 'x_package_appimage': ('package', 'amber'), 'x_package_asar': ('package', 'amber'), 'x_package_extension': ('puzzle', 'amber'),
 'x_package_pkg': ('package', 'amber'), 'x_package_vsix': ('puzzle', 'blue'),
 'x_scientific_fits': ('telescope', 'indigo'), 'x_subtitle_ass': ('captions', 'cyan'), 'x_subtitle_cap': ('captions', 'cyan'),
 'x_subtitle_sami': ('captions', 'cyan'), 'x_subtitle_sbv': ('captions', 'cyan'), 'x_subtitle_scc': ('captions', 'cyan'),
 'x_subtitle_srt': ('captions', 'cyan'), 'x_subtitle_ttml': ('captions', 'cyan'), 'x_subtitle_vtt': ('captions', 'cyan'),
 'x_thrift': ('file-code', 'cyan'), 'x_tree_data': ('folder-tree', 'slate'),
 'x_video_3gp': ('film', 'rose'), 'x_video_divx': ('film', 'rose'), 'x_video_dv': ('film', 'rose'), 'x_video_flv': ('film', 'rose'),
 'x_video_hls': ('film', 'rose'), 'x_video_mpeg': ('film', 'rose'), 'x_video_mxf': ('film', 'rose'), 'x_video_ogg': ('film', 'rose'),
 'x_video_pro_camera': ('video', 'rose'), 'x_video_real': ('film', 'rose'), 'x_video_stream_manifest': ('film', 'rose'),
 'x_video_vob': ('film', 'rose'), 'x_video_wmv': ('film', 'rose'), 'x_vpn_config': ('shield', 'slate'), 'x_vyper': ('file-code', 'indigo'),
 # role-based modules (k_*)
 'k_api': ('arrow-left-right', 'orange'), 'k_app': ('layout-dashboard', 'blue'), 'k_cache': ('zap', 'amber'), 'k_component': ('layers', 'purple'),
 'k_config': ('settings-2', 'slate'), 'k_const': ('hash', 'teal'), 'k_context': ('component', 'purple'), 'k_controller': ('square-function', 'blue'),
 'k_cors': ('globe', 'orange'), 'k_crypto': ('key-round', 'red'), 'k_decorator': ('at-sign', 'pink'), 'k_domain': ('boxes', 'indigo'),
 'k_entry': ('log-in', 'green'), 'k_error': ('@bang', 'red'), 'k_event': ('radio', 'orange'), 'k_flag': ('flag', 'amber'),
 'k_form': ('text-cursor-input', 'cyan'), 'k_guard': ('shield-check', 'red'), 'k_health': ('heart-pulse', 'green'),
 'k_helmet': ('hard-hat', 'red'), 'k_hook': ('webhook', 'pink'), 'k_i18n': ('languages', 'blue'), 'k_init': ('play', 'green'),
 'k_job': ('timer', 'teal'), 'k_log': ('scroll-text', 'slate'), 'k_mail': ('mail', 'blue'), 'k_mapper': ('git-compare-arrows', 'teal'),
 'k_middleware': ('filter', 'orange'), 'k_migration': ('database-backup', 'teal'), 'k_module': ('package', 'rose'),
 'k_pay': ('credit-card', 'green'), 'k_plugin': ('puzzle', 'purple'), 'k_query': ('cloud-download', 'cyan'),
 'k_ratelimit': ('gauge', 'amber'), 'k_repo': ('database', 'teal'), 'k_route': ('signpost', 'lime'), 'k_schema': ('table-properties', 'indigo'),
 'k_search': ('search', 'cyan'), 'k_seed': ('sprout', 'green'), 'k_server': ('server', 'blue'), 'k_service': ('cog', 'indigo'),
 'k_state': ('database-zap', 'purple'), 'k_stories': ('book-marked', 'pink'), 'k_styles': ('palette', 'pink'), 'k_types': ('shapes', 'blue'),
 'k_upload': ('upload', 'cyan'), 'k_utils': ('wrench', 'slate'), 'k_valid': ('badge-check', 'green'),
}

# ---------------- folders ----------------
# brand folders: id -> simple-icons slug (official mark, drawn white/cutout inside the folder)
FB = {
 'angular': 'angular', 'cpp': 'cplusplus', 'dart': 'dart', 'git': 'git', 'github': 'github', 'go': 'go',
 'graphql': 'graphql', 'java': 'openjdk', 'javascript': 'javascript', 'kotlin': 'kotlin', 'lua': 'lua',
 'next': 'nextdotjs', 'node': 'nodedotjs', 'php': 'php', 'python': 'python', 'react': 'react', 'ruby': 'ruby',
 'rust': 'rust', 'storybook': 'storybook', 'svelte': 'svelte', 'swift': 'swift', 'typescript': 'typescript',
 'vue': 'vuedotjs', 'csharp': 'dotnet',
}
# generic folder glyphs: id -> lucide id
FG = {
 'a11y': 'accessibility', 'ai': 'sparkles', 'animations': 'wand-sparkles', 'api': 'arrow-left-right', 'app': 'layout-dashboard',
 'archive': 'archive', 'assets': 'image', 'atoms': 'atom', 'auth': 'log-in', 'backend': 'server', 'bundlers': 'package',
 'cache': 'zap', 'calendar': 'calendar', 'chat': 'message-circle', 'client': 'monitor', 'components': 'layers',
 'components-new': 'blocks', 'config': 'settings', 'config-new': 'settings-2', 'constants': 'hash', 'content': 'newspaper',
 'context': 'component', 'controllers': 'square-function', 'cookies': 'cookie', 'core': 'hexagon', 'cors': 'globe',
 'crypto': 'key-round', 'db': 'database', 'decorators': 'at-sign', 'desktop': 'monitor-smartphone', 'devops': 'container',
 'docs': 'book-open', 'domain': 'boxes', 'entrypoints': 'log-in', 'errors': '@bang', 'events': 'radio',
 'examples': 'lightbulb', 'features': 'puzzle', 'fetching': 'cloud-download', 'flags': 'flag', 'fonts': 'type',
 'forms': 'text-cursor-input', 'games': 'gamepad-2', 'helmet': 'hard-hat', 'home': 'house', 'hooks': 'webhook',
 'http': 'send', 'identity': 'id-card', 'infra': 'cloud-cog', 'jobs': 'timer', 'layouts': 'layout-template',
 'lib': 'library', 'lib-new': 'library-big', 'logs': 'scroll-text', 'mail': 'mail', 'main': 'play', 'mappers': 'git-compare-arrows',
 'maps': 'map', 'media': 'clapperboard', 'middleware': 'filter', 'migrations': 'database-backup', 'mobile': 'smartphone',
 'models': 'table-properties', 'monitoring': 'activity', 'muted-cache': 'zap', 'muted-gen': 'cog', 'muted-modules': 'package',
 'notifications': 'bell', 'pages': 'app-window', 'payments': 'credit-card', 'products': 'shopping-bag', 'public': 'globe',
 'ratelimit': 'gauge', 'repositories': 'database', 'routes': 'signpost', 'scripts': 'terminal', 'search': 'search',
 'security': 'shield-check', 'seeds': 'sprout', 'services': 'cog', 'shared': 'share-2', 'shared-new': 'share-2',
 'src': 'code-xml', 'src-code': 'file-code', 'state-libs': 'database-zap', 'storage': 'hard-drive', 'styles': 'palette',
 'teams': 'users', 'tests': 'flask-conical', 'types': 'shapes', 'ui': 'layout-grid', 'users': 'user', 'validation': 'badge-check',
 'variables': 'variable', 'vscode': 'code', 'web3': 'link', 'webhooks': 'webhook', 'widgets': 'app-window', 'workflows': 'workflow',
 'workspace': 'folder-tree', 'utils': 'wrench',
}
# colour groups for folders (base = folder colour; white glyph must read on it)
FGROUP = {
 'blue':   'src client app main entrypoints core pages home layouts widgets ui shared shared-new src-code desktop mobile components-new lib lib-new workspace examples',
 'purple': 'components atoms features context decorators hooks state-libs animations ai domain',
 'pink':   'styles fonts forms content media chat notifications users teams calendar maps products games',
 'orange': 'api http fetching events webhooks cors routes middleware controllers jobs mappers http',
 'teal':   'db models cache repositories storage migrations seeds services public assets archive',
 'red':    'auth crypto security helmet identity cookies errors a11y',
 'green':  'tests monitoring validation flags logs ratelimit',
 'slate':  'folders config config-new constants variables devops infra scripts workflows bundlers vscode docs types utils backend web3 payments search mail',
}
GROUP_COLOR = dict(blue='#3B82F6', purple='#A855F7', pink='#EC4899', orange='#F59E0B', teal='#14B8A6', red='#EF4444', green='#22C55E', slate='#6B7FA3')
FGROUP_ACC = dict(blue='#60A5FA', purple='#C084FC', pink='#F472B6', orange='#FBBF24', teal='#2DD4BF', red='#F87171', green='#4ADE80', slate='#9AA9C4')
BRAND_BASE = dict(angular='#DD0031', cpp='#00599C', dart='#0175C2', git='#E9472B', github='#3B4455', go='#00ADD8', graphql='#E10098',
                  java='#E76F00', javascript='#A98A00', kotlin='#7F52FF', lua='#3F41A0', next='#3B4455', node='#4E9A3F',
                  php='#777BB4', python='#3776AB', react='#1E9FC9', ruby='#CC342D', rust='#B7410E', storybook='#FF4785',
                  svelte='#FF3E00', swift='#F05138', typescript='#3178C6', vue='#41B883', csharp='#512BD4')
BRAND_ACC = dict(angular='#FF4D6D', cpp='#4DA3E0', dart='#40C4FF', git='#F5613F', github='#E6EDF3', go='#4FD6F2', graphql='#FF4DC3',
                 java='#FFA040', javascript='#F7DF1E', kotlin='#A98BFF', lua='#6B6FF0', next='#E6EDF3', node='#7BC74D',
                 php='#A5A8E0', python='#FFD43B', react='#61DAFB', ruby='#FF6B63', rust='#F4814C', storybook='#FF7BA5',
                 svelte='#FF7A4D', swift='#FF8A6B', typescript='#5AA0F0', vue='#6BE0AE', csharp='#9C7BFF')

G.update({'sh': ('square-terminal','green'), 'json': ('braces','amber'), 'go': ('@go','cyan')})
FG['go']='@go'

G['jest']=('flask-conical','red')

FG['folders']='folders'

G.update({'env': ('key-round','amber'), 'yaml': ('list-tree','red'), 'wasm': ('binary','purple'), 'less': ('paintbrush','blue'),
          'modcss': ('blocks','cyan'), 'modscss': ('blocks','pink'), 'java': ('coffee','orange'),
          'k_controller': ('settings','blue'), 'k_endpoint': ('crosshair','red'), 'k_service': ('waypoints','teal')})
FG.update({'controllers': 'settings', 'config': 'sliders-horizontal', 'config-new': 'toggle-right', 'services': 'waypoints', 'endpoints': 'crosshair'})
FGROUP['orange'] += ' endpoints'

G['lua']=('moon','indigo')
BR['lua']=(None,None)

G.update({'k_layout': ('layout-template','cyan'), 'k_favorite': ('star','amber'), 'k_card': ('panel-top','pink')})
FG.update({'layout': 'layout-template', 'cards': 'panel-top', 'favorites': 'star', 'core': 'cpu'})
FGROUP['blue'] += ' layout cards'
FGROUP['orange'] += ' favorites'

G['editorconfig']=('ruler','slate')

FGROUP = {
 'blue':   'src client app main entrypoints core lib lib-new workspace shared shared-new src-code desktop mobile services backend domain home',
 'purple': 'components components-new atoms features context hooks state-libs decorators widgets ui layouts layout pages animations ai cards',
 'pink':   'styles fonts media assets content forms chat notifications users teams calendar maps products games a11y favorites',
 'orange': 'api http fetching events webhooks cors routes middleware controllers jobs mappers mail endpoints',
 'teal':   'db models cache repositories storage migrations seeds public archive',
 'red':    'auth crypto security helmet identity cookies errors ratelimit',
 'green':  'tests validation monitoring logs flags payments',
 'slate':  'folders config config-new constants variables devops infra scripts workflows bundlers vscode docs types utils web3 search examples',
}
GROUP_COLOR = dict(blue='#3B82F6', purple='#A855F7', pink='#EC4899', orange='#EE8A0E', teal='#0FA896', red='#EF4444', green='#1FB560', slate='#6B7FA3')
