# SMAS BTB Smart School Research Lab — V1.0

Prototype for school outreach. The school has not yet confirmed the partnership. No student identity collection.

## Cloudflare Pages deployment (separate project, existing repo)
- Repository: albertsagala/tobafarm
- Production branch: main
- Project name: smasbtb (if available)
- Framework preset: None
- Root directory: school-lab
- Build command: leave blank
- Build output directory: public
- Custom domains: smasbtb.tobasmartfarming.com (add in Pages first, then follow DNS instructions)
- Optional build watch path: school-lab/**

Do not change the existing TobaFarm production project's root directory. Create a separate Pages project connected to the same repo.

Simulation works without database bindings. It never submits generated readings to the server. Live mode does not fall back to synthetic data.

## Enable real sensor ingestion after school approval
1. Create D1 database e.g. smasbtb-sensors. Execute schema.sql in the D1 console.
2. In Pages project settings, bind D1 as DB for production.
3. Add encrypted secret NODE_TOKENS containing a JSON object with unique random tokens, minimum 24 characters per node. Never commit secrets. Example shape (not actual credentials): {"BTB-NODE-01":"REPLACE_WITH_UNIQUE_RANDOM_SECRET"}.
4. Keep PUBLISH_LIVE unset or false until the school approves publication. Set it to true only if public reading access is intended. Redeploy to apply bindings.
5. POST /api/readings with Authorization: Bearer <node token>, Content-Type: application/json, body {"node_id":"BTB-NODE-01","temperature":26.4,"humidity":70.2}. Server assigns UTC timestamp. Suggested 60 second upload interval; minimum 10 seconds. Use HTTPS with certificate verification, time sync, and retry backoff.
6. GET /api/readings returns at most 60 readings per node from recent 24 hours when enabled. Live view polls every 15 seconds. No live data is shown if unavailable.
7. Set a retention policy before permanent deployment; purge old readings according to school approval. No automatic retention job included.

## Test
Run static preview locally (e.g. python -m http.server 8080 --directory public from school-lab). API needs Pages Functions/D1 to work. Static demo requires no internet other than initial page load; linked learning materials require internet.

The diagram is schematic; model is educational, not a calibrated physical plant. Hardware not yet tested. No ML model trained on school data. No official logo or claim of partnership used.
