# Paper 4 Speaking lessons

The bank uses the site's public lesson hosting pattern. Only published learning materials go in the edmund-assets bucket under dse-arguments/v1. The Worker can read versioned lesson JSON by paper and SHA-256. It has no student state, listing, upload or session route. Account and recording handling remain in the existing app.

1. Keep the original imports, edited JSON, catalogue and library in Git. Each paper has one library entry and an 11-prompt index. Preserve module IDs and the order of original synonyms for bookmarks.
2. Run the DSE checks and register new module IDs and synonym bounds in the database before enabling them. From a trusted checkout run `python3 tools/publish-dse-arguments.py --publish` with an authenticated Wrangler CLI, setting WRANGLER_BIN if needed. Each new file gets its own path. The publisher reads back every file and verifies all bytes before writing editions/delivery.json.
3. Use `python3 tools/publish-dse-arguments.py --check` for local validation and `--verify` for read-only remote verification. Include the sources and receipt in the same commit. The Pages inventory packs a copy of the library, pins the hashes and omits verified duplicates in the build directory. Test with `python3 tools/pack-dse-arguments.py PATH_TO_SITE_COPY` and HTTPS or localhost for Web Crypto.
4. Previous revisions must remain available to cached clients. Roll back by restoring the previous matching sources and receipt in a normal release. Worker changes deploy separately from this directory with `wrangler deploy`.
