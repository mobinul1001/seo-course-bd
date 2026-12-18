# seocourseinbangladesh.com
Build: `npm install && npm run build` (writes the static site to `docs/`).
Deploy: GitHub Pages, branch `main`, folder `/docs`, custom domain `seocourseinbangladesh.com`, Enforce HTTPS.
DNS: four A records for `@` (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) and a CNAME for `www` to `<github-username>.github.io`.
Then submit `https://seocourseinbangladesh.com/sitemap.xml` in Google Search Console.
