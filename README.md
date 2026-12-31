# Coding Sardar

An Angular landing page for Coding Sardar, built as a static site for GitHub Pages.

## Run locally

```sh
npm ci
npm start
```

## Build

```sh
npm run build
```

The production files are written to `dist/codingsardar/browser`.

## GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` builds and deploys on pushes to `main`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. It uses `/` as the base path when the root `CNAME` file is present; otherwise it builds for the repository path. Keep `CNAME` at the repository root when using the custom domain.
