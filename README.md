# Carrot on Cloud Site

Static website and install guide for the Carrot on Cloud Chrome extension (`v1.1.1`).

## Local Preview

Serve the repository root with any static HTTP server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Updating the Download URL

All download buttons and links read from the single `DOWNLOAD_URL` constant at the top of `script.js`:

```js
const DOWNLOAD_URL =
  "https://github.com/algoAkshay/Carrot-on-Cloud/releases/latest/download/carrot-on-cloud-extension.zip";
```

Update that constant in `script.js` to point to a different release archive.

## Deploy on Cloudflare Pages

- **Framework preset:** None
- **Build command:** *(leave empty)*
- **Build output directory:** `/` *(the repo root)*
- **Production branch:** `main`
