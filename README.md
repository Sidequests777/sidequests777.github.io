# Bill Split

A small bill and tip splitter (English and Hebrew, works offline, no accounts, collects no data), served by GitHub
Pages at https://sidequests777.github.io. It is the sample app for play-autopilot
(`play-launcher`), which wraps it as an Android app and takes it to a Play closed test.

- `.well-known/assetlinks.json` is written by the kit (`play-kit/scripts/assetlinks.py`); it must stay at the site root.
- `.nojekyll` makes Pages serve `.well-known/`.
- Bump `CACHE` in `sw.js` when a file changes.
