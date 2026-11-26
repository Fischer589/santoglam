# SANTOGLAM — BLACKTHORNE Brand Gateway

SANTOGLAM is a static, three-panel gateway for THORNE, SORDO, and COIL. Its built-in Node.js copy step writes to `out/` for the existing Netlify site; the account-level custom domain remains configured outside this repository.

## Local development

Serve `index.html` with any local static server while developing.

## Production build

```sh
npm run build
```

The site has no runtime or development package dependencies. Its output contains only HTML, CSS, and local image assets. It does not use serverless functions, scheduled jobs, Blob storage, remote image loading, or runtime image optimization.

## Creative assets

- `public/images/thorne.webp` — THORNE campaign hero, from the THORNE repository.
- `public/images/sordo.webp` — SORDO Panther Studies campaign portrait, from the SORDO repository.
- `public/images/coil-brand.webp` — official COIL brand artwork, from the COIL frontend repository.
- `public/images/coil-structure.webp` — compressed WebP rendering of the real saved COIL WICK-RELEASE structural observation in the COIL verification references. The source describes geometry for human review, not a trade signal.
