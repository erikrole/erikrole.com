# Portfolio and RSS

For portfolio work, use the design and content conventions in `CLAUDE.md`. Keep Astro static, retain verified credits and check both themes. Run `npm ci` and `npm run build`. Verify deployment targets against the current config and README.

The RSS hostname has its own Worker. Read the RSS section of `README.md`. Preserve API routing, browser redirects, credential separation and query redaction. Run `node --test ops/rss-proxy/worker.test.mjs` and `wrangler deploy --dry-run --config ops/rss-proxy/wrangler.jsonc`. Never use the portfolio config for RSS. Check live redirects and unauthenticated rejection separately from a signed-in client.
