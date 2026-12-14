# querycyan.github.io

Minimal bilingual personal academic homepage for Yujie Pu (浦钰杰).

## Structure

- `index.html` — Single-file semantic markup (About + Misc tabs, EN/ZH bilingual content)
- `style.css` — Lightweight responsive academic stylesheet (no build step required)
- `script.js` — Language toggle (`?lang=en` / `?lang=zh`) and hash tab routing

## Local Preview

Open `index.html` directly in a browser, or run a lightweight static server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploying to GitHub Pages

1. Create a public repository named `querycyan.github.io` under `github.com/querycyan`.
2. Push this directory to the `main` branch.
3. GitHub Pages will serve the site automatically at `https://querycyan.github.io/`.
