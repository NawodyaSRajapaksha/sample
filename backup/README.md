# Yamamoto Auto backup

The shop's files are unchanged in `japan-yamamoto-auto-website-professional-home/`.
The branch `yamamoto-backup` holds the whole repo as it was before the swap.
Its Cloudflare database (`yamamoto-auto-db`) and images (`yamamoto-auto-images`) were not deleted.

To bring the shop back on the same link:
1. Move `backup/yamamoto-deploy-cloudflare.yml` to `.github/workflows/deploy-cloudflare.yml`.
2. Delete `.github/workflows/deploy-site.yml`, so the A/L site does not deploy over it.
3. Push to `main`.

To run both at once, change `name` in the root `wrangler.jsonc` first; the A/L site then gets its own link.
