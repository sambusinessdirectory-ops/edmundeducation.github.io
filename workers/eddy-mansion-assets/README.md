# Eddy's Mansion

The public route is [Eddy's Mansion](https://edmundeducation.com/eddys-mansion/). The homepage feature stack links to it immediately after Mascot Introduction. The original Ashcombe House art, furniture, room names and credits remain in the interior. The three standalone editions are separate from this build.

## Files and delivery

- `src` contains the Three.js application. The floor plan, motion solver, room generation, portal clipping, reflected camera and materials come from Phase III. `scene.json` describes the offsets and full SHA-256 hashes of the packed inputs. `art` holds only presentation files.
- GitHub Pages ships the small `eddys-mansion/index.html` shell, including its critical styles and script integrity digest. The homepage requests only a small lazy image. Its link works without a click handler.
- Cloudflare serves the versioned code, credits, posters, detail images and the fifteen binary packs. R2 holds identical copies under `edmund-assets/eddy-mansion/{web,v1}/`. An exact allowlist limits fallback reads. No object listing, write handler, public bucket or account secret is needed in the browser.
- Three shared packs and the arrival room, its neighbours and visible reflections are prioritised. Farther lighting can finish after entry. Requests have stall timeouts and retry on the R2 route. A file is checked for size and SHA-256 before use, including Cache Storage hits. The browser may evict cached resources.
- The render target changes on display choice or viewport change. Walking and standing use the same pixel budget. Original uses Phase III's DPR and pixel limits. Touch or constrained devices start at Balanced and can choose Original. Static mesh data is released after GPU upload on those devices. A lost WebGL context offers reload.
- A direct URL fragment selects a destination, for example `#library`, `#master` or `#garden`. M opens the floor plan, H toggles controls and F toggles full screen where supported.

## Rebuild and test

Run from this folder with Node 22 and a fresh output directory. Use the pinned lockfile.

```sh
npm ci
npm run restore
npm run build
npm run verify
mkdir -p checks
python3 -m http.server 8394 --bind 127.0.0.1 --directory ../..
```

The restore step fetches only the 15 pinned packs and verifies each digest. The build checks inputs, creates Cloudflare files below the ignored public directory, and writes the Pages shell, web manifest and homepage poster URL. The verify command compares the deployed primary and R2 paths to the local manifests. It applies to a published asset version. On a changed build run it after deploying the asset service.

In another shell in this folder, use an installed Playwright Chromium. For other browser builds set CHROMIUM_PATH or WEBKIT_PATH. Set P3 to a local Phase III directory only for the camera comparison.

```sh
export URL=http://127.0.0.1:8394/eddys-mansion/
npm test
PHONE=1 npm test
ENGINE=webkit QUICK=1 npm test
node tools/closeups-test.mjs
W=1512 H=900 DPR=2 TOUR=1 npm run motion
EVERY=1 node tools/compare.mjs
```

## Release and recovery

1. For an approved update, preserve the previous release's referenced files while the old shell may still be cached. Retain prior Cloudflare versions and content-addressed R2 objects. Never reuse a filename for different bytes.
2. Build in a clean checkout. Check the generated landing page, artwork, credits and staged diff. The build refuses unexpected files. Test desktop, touch emulation and keyboard routes. Check a physical device before making device-specific frame-rate claims.
3. Use the site's authenticated Wrangler CLI. For changed web files run `node tools/store.mjs`. Include `--with-scene` only to upload new scene packs. Preview with `wrangler deploy --dry-run`. Deploy the dedicated Worker, then verify every deployed file. Never deploy the other asset Workers as part of this release.
4. Use the repository's candidate checks and Pages release coordinator. Recheck the actual homepage, deep links, walking resolution and the public release after publication.
5. To revert a site release, revert the site commit through the same checks. Restore the matching Worker version if its assets changed. Keep the immutable objects for cached visitors.
