# narration-demo-gallery

Static, dependency-free web page that presents AI narration samples by collection and links listeners to a feedback form. Currently one collection (Station Clock, two takes). Early-stage and small. There is no README, build step or test suite.

## Layout
- `index.html` — page markup: collections, sample players, model credits, feedback card
- `script.js` — one-player-at-a-time playback and the prefilled feedback link
- `style.css` — dark theme and responsive layout
- `audio/` — sample WAV files referenced by `index.html`
- `.nojekyll` — serve files as-is on GitHub Pages (no Jekyll processing)

## Rules
- Keep the page fully static and same-origin. The Content-Security-Policy meta in `index.html` sets `connect-src 'none'` and `form-action 'none'`; feedback leaves only through the external form link, not a fetch or form post.
- Each sample's `id` on its `<audio>` element must match a `<select id="clip">` option value and the `data-context` on its "Comment on this take" link; `script.js` looks players up by that id to attach a timestamp.
- `script.js` prefills one form question by its entry id (`entry.64806827`). If the form changes, update that id and the form URL in `index.html` together.
- Durations shown in `index.html` are typed by hand; update them when an audio file changes.
- Credit the model for each take in the "Reveal the models" list (`index.html`).
- Work on a branch; never commit to `main` directly.

## Memory
- No handoff, plan or decision files exist yet. At handoff, record branch, commit, checks run and the first next action in the PR description.
