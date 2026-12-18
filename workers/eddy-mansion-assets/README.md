# Eddy's Mansion · Five Friends

The public route is [Eddy's Mansion](https://edmundeducation.com/eddys-mansion/). The homepage feature stack links to it immediately after Mascot Introduction. The original Ashcombe House art, furniture, room names and credits remain in the interior. The three standalone editions are separate from this build.

## Five Friends and the homework stage

- The mansion opens in character view. X opens the portrait menu and 1–5 select Eddy, Phoebe, Noir, Celeste and Elsie. R turns the active character, V changes perspective, C opens Wardrobe, G opens Actions and U toggles footsteps. WASD moves and Shift runs. Tap the icons, drag the view and use the joystick on touchscreens. Room detail links open in first person.
- The homework page uses the same five complete rigs only in Adventure mode. Drag horizontally, double-click to face front or press the 360° button. The focused button also responds to arrow keys and Home. Classic mode keeps the original renderer. Homework continues to save outfits per student, character and mode. Mansion preferences are separate.
- Body and garment files are fetched from the same immutable URLs in either experience. The game starts with one character. Handled separately are the fitted garment geometry, a shared texture atlas, colour variations, rest poses, thumbnails and portraits. A decoded GLB must match the original SHA-256. A failed primary transfer retries the R2 copy.
- The new source is in `src/character.js`, `src/collection.js`, `src/adventure.js`, `src/vault.js` and `src/engine.js`. The build also writes the same-origin `schedule-companion-upright.mjs` using the site's existing Three.js imports. Update the version parameters on the consuming modules when shipping new code.
- The published pack manifest in `src/friends.json` allows a normal restore without Blender. Only for new art, use `node tools/pack-friends.mjs /path/to/Five-Friends-Source`. This takes the exported model, wardrobe, pose, action and fabric files from the source project. Include previously deployed resources in `prior-web.json` for cached clients before starting a new release.

## Files and delivery

- `src` contains the Three.js application. The floor plan, motion solver, room generation, portal clipping, reflected camera and materials come from Phase III. `scene.json` describes the offsets and full SHA-256 hashes of the packed inputs. `art` holds only presentation files.
- GitHub Pages ships the small `eddys-mansion/index.html` shell, including its critical styles and script integrity digest. The homepage requests only a small lazy image. Its link works without a click handler.
- Cloudflare serves the versioned code, credits, posters, detail images and the fifteen binary packs. R2 holds identical copies under `edmund-assets/eddy-mansion/{web,v1}/`. An exact allowlist limits fallback reads. No object listing, write handler, public bucket or account secret is needed in the browser.
- Three shared packs and the arrival room, its neighbours and visible reflections are prioritised. Farther lighting can finish after entry. Requests have stall timeouts and retry on the R2 route. A file is checked for size and SHA-256 before use, including Cache Storage hits. The browser may evict cached resources.
- The render target changes on display choice or viewport change. Walking and standing use the same pixel budget. Original uses Phase III's DPR and pixel limits. Touch or constrained devices start at Balanced and can choose Original. Those devices release static shading arrays after GPU upload and retain the triangle data used by camera and foot placement. A lost WebGL context offers reload.
- A direct URL fragment selects a destination, for example `#library`, `#master` or `#garden`. M opens the floor plan, H toggles controls and F toggles full screen where supported.

## Rebuild and test

Run from this folder with Node 22 and a fresh output directory. Use the pinned lockfile.

```sh
npm ci
npm run restore
npm run build
node tools/check-friends.mjs
node ../../tools/test-schedule-character-level.mjs
npm run verify
mkdir -p checks
python3 -m http.server 8394 --bind 127.0.0.1 --directory ../..
```

The restore step fetches the 15 pinned scene packs, previous web assets and friend resources. It verifies every digest. The build checks inputs, creates Cloudflare files below the ignored public directory, and writes the Pages shell, web manifest and homepage poster URL. The verify command compares the deployed primary and R2 paths to the local manifests. It applies to a published asset version. On a changed build run it after deploying the asset service.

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
3. Use the site's authenticated Wrangler CLI. Use `node tools/store.mjs --friends` for friend inputs and `node tools/store.mjs --code` for the new web files. Include `--with-scene` only to upload new scene packs. Preview with `wrangler deploy --dry-run`. Deploy the dedicated Worker, then verify every deployed file. Never deploy the other asset Workers as part of this release.
4. Use the repository's candidate checks and Pages release coordinator. Recheck the actual homepage, deep links, walking resolution and the public release after publication.
5. To revert a site release, revert the site commit through the same checks. Restore the matching Worker version if its assets changed. Keep the immutable objects for cached visitors.
