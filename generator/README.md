# Generator

Builds the extension from data files. Needs Node 18+.

    node build.mjs ..            # writes icons/, theme/, package.json, README.md ... into the repo root (it wipes the target folder first!)

Run it into an empty temp folder (`node build.mjs /tmp/out`) and copy the result over, or just edit data/folders.mjs and data/files.mjs.
Edit meta.json (publisher, author, GitHub user/repo) before building.
