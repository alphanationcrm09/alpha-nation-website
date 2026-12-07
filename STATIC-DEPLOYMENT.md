# Static production deployment

- Public HTML, sitemap, robots.txt, and static assets are served from `static-site/`.
- `/api`, `/api/*`, `/auth`, and `/auth/*` are routed Worker-first to the OpenNext runtime.
- `wrangler.jsonc` is the deployment configuration. Keep its `assets.directory`, `run_worker_first`, and `html_handling` settings aligned with `static-site/`.
- `wrangler.build.jsonc` is only for the OpenNext build step; it points to `.open-next/assets` and omits `html_handling` because the OpenNext build validator rejects the static deployment setting.
- `npm run build` builds the OpenNext API/auth runtime with `wrangler.build.jsonc`.
- `npm run deploy` builds, then deploys using `wrangler.jsonc`.
- When public pages change, regenerate/copy the complete static export into `static-site/` and commit it with the sitemap source. Do not deploy `.open-next/assets` as the public HTML source.
