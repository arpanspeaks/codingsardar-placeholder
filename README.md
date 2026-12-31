# Coding Sardar static site

A small, dependency-free static landing page for `codingsardar.com`. It uses plain HTML, CSS, and one local SVG favicon. There is no backend, database, paid API, or build step.

## Preview locally

Open `index.html` directly in a browser, or serve this folder with any local static file server.

## Publish with GitHub Pages

1. Create a **public** GitHub repository and upload the contents of this folder to its root.
2. In the repository, open **Settings → Pages** and choose **Deploy from a branch**, then select the `main` branch and `/ (root)`. The included `CNAME` file sets `codingsardar.com` as the custom domain.
3. In the Route 53 hosted zone, add four apex `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`. Add a `www` `CNAME` pointing to `arpanspeaks.github.io`.
4. Keep the existing Route 53 `NS` and `SOA` records. Once DNS is set and GitHub has issued the certificate, enable **Enforce HTTPS** in **Settings → Pages**.

GitHub Pages is available for public repositories on GitHub Free. The page itself adds no AWS hosting resources or AWS usage charges. Your existing domain registration and Route 53 hosted zone may still have their normal registrar or DNS charges.

For current domain setup details, see [GitHub's custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
