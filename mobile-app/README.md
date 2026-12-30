# FredJo mobile app

Standalone shopping PWA for FredJo. It reads the live catalog from `fredjoclothing.com` and sends checkout to Shopify.

This folder is listed in `.shopifyignore`. It does not ship with the live theme.

## Run

```
node mobile-app/serve.js
```

Open `http://127.0.0.1:4173`.

## Vercel

Import `fredericnjoh-lab/Shopify-` and set Root Directory to `mobile-app`.
Framework Preset: Other. Build Command: empty. Output Directory: `.`


French uses EUR. English uses USD. Cart and favorites stay in the browser.
