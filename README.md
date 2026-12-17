# Secret Safe – Scavenger Hunt Page

Kids type a secret code; if it's right, a safe spins open and reveals a paper with the next clue.

Live at: https://or4nga.github.io/scavenger-hunt/

## Set the code and clue

Edit **`config.js`**:

```js
secretCode: "CHANGE-ME",          // what the kids type (case, spaces, punctuation ignored)
clue: "Look under the ________",  // what the paper says (\n = new line)
```

Commit and push to `main`; GitHub Pages redeploys automatically (usually within a minute or two).
You can also edit `config.js` directly on github.com with the pencil icon.

> Note: the code is stored in plain text in `config.js` (and this repo is public), so a
> curious kid who knows how to "View Source" could find it. Fine for a scavenger hunt —
> just don't put anything truly secret in there.

## Preview locally

Open `index.html` in a browser.
