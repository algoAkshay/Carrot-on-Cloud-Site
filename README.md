# Carrot on Cloud Site

Static website and install guide for the Carrot on Cloud Chrome extension (`v1.2.2`).

## Local Preview

Serve the repository root with any static HTTP server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Updating the Install & Download URLs

Install buttons link to `CHROME_WEB_STORE_URL` and manual fallback links read from `DOWNLOAD_URL` at the top of `script.js`:

```js
const CHROME_WEB_STORE_URL =
  "https://chromewebstore.google.com/detail/carrot-on-cloud/glkembmpddpfbaologfmlbkebjcnakmf";
const DOWNLOAD_URL =
  "https://github.com/algoAkshay/Carrot-on-Cloud/releases/latest/download/carrot-on-cloud-extension.zip";
```

Update those constants in `script.js` to point to a different store listing or release archive.

## Deploy on Cloudflare Pages

- **Framework preset:** None
- **Build command:** *(leave empty)*
- **Build output directory:** `/` *(the repo root)*
- **Production branch:** `main`
