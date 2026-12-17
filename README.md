# OrdnanceOS Ecosystem Hub

Static landing hub for [ordnanceos.org](https://ordnanceos.org).

## Editing `site.config.js`

Domain and store settings live in `site.config.js`:

```js
window.SITE_CONFIG = {
  PRIMARY_DOMAIN: "ordnanceos.org",
  ALT_DOMAINS: ["ordnanceos.com", "ordnanceos.dev"],
  STORE_URL: "https://store.ordnanceos.org",
  STORE_LIVE: true,
};
```

- **Store Configuration:** `STORE_URL` controls the storefront destination used across the navigation bar, merch banner CTA, and footer (`STORE_LIVE` is currently `true`).
- **Update Domains:** Edit `PRIMARY_DOMAIN` / `ALT_DOMAINS` (and update `CNAME` if the primary custom domain changes).

## Deployments

Publishing is handled automatically by `.github/workflows/deploy.yml`:

- Every push to `main` and every version tag matching `v*` (e.g., `v1.0.0`) stages the static files (`index.html`, `styles.css`, `app.js`, `site.config.js`, `CNAME`, `assets/`) and deploys them to GitHub Pages.
- In GitHub repository settings under **Pages**, ensure the build source is set to **GitHub Actions**.
