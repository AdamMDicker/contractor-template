# VibeBackend static site pilot

This branch connects only the services heading and introductory paragraph. It does not touch design, routes, other demo sites, forms, checkout, or the live website. Its default config is null; no network request happens until configured.

1. Set up a dedicated VibeBackend staging workspace and site after the CMS foundation passes its build and tenant-isolation gates.
2. Create a published page with slug `services`, title `What we build.`, and body `Inside your home, from one room to the whole house.`.
3. In the staging copy only, set `pilot-config.mjs` default export to an object with the HTTPS API URL ending in /api/v1, siteId, and publicReadToken copied from VibeBackend. Do not add any administrative secret. These public site credentials allow page reads and form submissions.
4. Serve this branch over HTTP for preview (not file://). Change the title in VibeBackend, reload and confirm only the mapped text changes. Disconnect the API and verify the original text remains. Test desktop and mobile layout.
5. Run `node --test vibebackend/pilot.test.mjs` for mock API checks. This does not constitute a live CMS end-to-end test.
6. Do not merge/deploy until approved. Roll back by removing the module script and data-vibe attributes, or by discarding the branch. This static browser pilot is not intended as a final SEO-heavy integration; use build-time or server-side loading for those sites.
