# OrdnanceOS Ecosystem Hub

Static landing hub for [ordnanceos.org](https://ordnanceos.org).

## Editing `site.config.js`

Domain and store settings live in `site.config.js`:

```js
window.SITE_CONFIG = {
  PRIMARY_DOMAIN: "ordnanceos.org",
  ALT_DOMAINS: ["ordnanceos.com", "ordnanceos.dev"],
  STORE_URL: "https://store.ordnanceos.org",
  STORE_LIVE: false,
};
```

- **Launch the Merch Store:** Change `STORE_LIVE` from `false` to `true`. This removes the `"Soon"` tag in the navbar and activates the store links in the navigation bar, merch banner, and footer using `STORE_URL`.
- **Change the Store URL:** Update `STORE_URL` to the live storefront address.
- **Update Domains:** Edit `PRIMARY_DOMAIN` / `ALT_DOMAINS` (and update `CNAME` if the primary custom domain changes).

## Deployments

Publishing is handled automatically by `.github/workflows/deploy.yml`:

- Every push to `main` and every version tag matching `v*` (e.g., `v1.0.0`) stages the static files (`index.html`, `styles.css`, `app.js`, `site.config.js`, `CNAME`, `assets/`) and deploys them to GitHub Pages.
- In GitHub repository settings under **Pages**, ensure the build source is set to **GitHub Actions**.
