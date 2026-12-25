# Yamamoto Auto backup

- `japan-yamamoto-auto-website-professional-home/`: the shop's files, unchanged.
- `yamamoto-workflows/`: its three GitHub workflows, unchanged.
- Branch `yamamoto-backup`: the whole repo as it was before the swap.
- Its Cloudflare database (`yamamoto-auto-db`) and images (`yamamoto-auto-images`) were not deleted.

Keep the shop folder in here. Cloudflare is also connected to this repo (Workers Builds) and
publishes the shop on every push when the folder is at the top level. While it is in `backup/`
those Cloudflare builds fail, which is expected and leaves the live site alone.

To bring the shop back on the same link:
1. Move the shop folder back to the top level, and the workflows to `.github/workflows/`.
2. Delete `.github/workflows/deploy-site.yml`, so the A/L site does not deploy over it.
3. Push to `main`.

The second link, `yamamotoauto` (no dash), now forwards to the A/L site (`old-link/`).
