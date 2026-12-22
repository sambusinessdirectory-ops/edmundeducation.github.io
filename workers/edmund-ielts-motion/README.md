# IELTS motion delivery

Git tracks the editable materials and player. The read-only Worker serves public JSON at one versioned route per lesson. Use the existing edmund-assets bucket with the ielts-motion/v1 prefix. No score, recording, login or student record belongs in this location.

## Update a lesson

1. Run the authoring checks for the affected family. Inspect the comparison scenes and both essay links.
2. From a trusted checkout with Wrangler signed in, run `node tools/publish-ielts-motion.mjs --publish`. Set WRANGLER_BIN to the executable path if needed. The command uploads missing revisions and reads back every file before updating tools/ielts-motion-release.json. Never upload unreviewed changes.
3. Run `node tools/publish-ielts-motion.mjs --check` and `node tools/test-ielts-motion-delivery.mjs`. The optional `--verify` mode reads published JSON without writing anything. Bump the material import revision and the HTML → auth → app chain when publishing edits.
4. Include the manifest and sources in the same release. The Pages inventory checks the exact source hashes, replaces the authoring loader with pinned digests and omits only matched modules. For a stale snapshot rebuild from the complete source. Test the deployed entry and playback in both browsers.
5. Previous revisions stay readable, including for cached clients. Roll back by restoring the matching source and manifest through a normal release. Do not remove objects used by a deployed version. A Worker code change is a separate deploy from this directory using `wrangler deploy`.

A local checkout uses the source modules. To rehearse Cloudflare delivery, copy the app into a separate temporary site and run `python3 tools/pack-ielts-motion.py PATH_TO_COPY`. Serve via HTTPS or localhost, since content verification uses Web Crypto.
