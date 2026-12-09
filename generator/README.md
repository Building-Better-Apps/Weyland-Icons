# Generator (reference)

Python scripts that produced the icons and the theme JSON.

    python3 -I build.py <outDir>      # needs Playwright (Chromium), Pillow and the npm packages simple-icons, @iconify-json/{logos,lucide,devicon}

`build.py` and `maps.py` contain absolute paths of the author's workspace (/home/claude/work/...), the input name lists (files.json, folders.json) are not included. Adjust the paths before running. `audit.py` and `fillmeasure.py` are the checks used before release.
