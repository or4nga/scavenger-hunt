# Secret Safe – Scavenger Hunt Pages

Kids type a secret code; if it's right, a safe spins open and reveals a paper with the next clue.

| Kid    | Live page                                         | Settings file       |
|--------|---------------------------------------------------|---------------------|
| Adrian | https://or4nga.github.io/scavenger-hunt/adrian/   | `adrian/config.js`  |
| Julian | https://or4nga.github.io/scavenger-hunt/julian/   | `julian/config.js`  |

## Set the code and clue

Edit the kid's **`config.js`**:

```js
secretCode: "CHANGE-ME",   // what the kid types (case, spaces, punctuation ignored)
treasure: null,            // where the X goes on the map (see below)
clue: "",                  // optional text under the map (\n = new line)
```

### Treasure map and the X

The safe reveals a treasure map (`shared/map.svg`, the same map for both kids).
To place each kid's red X:

1. Open the kid's page with `?place` on the end, e.g.
   https://or4nga.github.io/scavenger-hunt/adrian/?place (it skips the code).
2. Click where the X should go. Copy the line it shows, e.g. `treasure: { x: 26.5, y: 74.3 },`
3. Paste it over `treasure: null,` in that kid's `config.js`.

Set `showMap: false` to go back to a plain text clue on paper.

Commit and push to `main`; GitHub Pages redeploys automatically (usually within a minute or two).
You can also edit the file directly on github.com with the pencil icon.

> Note: codes are stored in plain text (and this repo is public), so a curious kid who
> knows how to "View Source" could find them. Fine for a scavenger hunt.

## Layout

- `shared/safe.css`, `shared/safe.js` — the look and animation, used by every page.
- `shared/map.svg` — the treasure map (traced from a hand drawing). Replace it to change the map.
- `<name>/index.html` + `<name>/config.js` — one page per kid. To add another kid,
  copy a folder and change its `config.js`.

## Preview locally

Serve the folder (e.g. `ruby -run -e httpd . -p 8000`) and open `http://localhost:8000/adrian/`.
