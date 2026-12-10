# TobaFarm V3.4 — Content & Growth playbook

## Editorial workflow

The repository is the editorial source of truth; there is no web-based admin CMS. New public articles are committed as Next.js pages under `src/app/articles/<slug>/page.tsx` (EN) or `src/app/id/artikel/<slug>/page.tsx` (ID). Existing activity pages are also indexed. Keep existing URLs stable. For a new article supply literal metadata (or local string constants): title, description, self-canonical path, openGraph.type=article, publishedTime as the actual publication date, and authors only when known. For translations use reciprocal alternates.languages entries. Do not invent dates, DOI, publication status, experiments or authors.

The build generates the editorial registry from metadata using TypeScript AST; no page code is executed by the registry generator. Undated entries remain visible in the catalogue, below dated entries, and are omitted from RSS. Non-self-canonical entries and nonindexable pages are omitted. Review qa-artifacts/editorial-registry.json for skipped routes. Update the topic rules if new domains are introduced. Add a relevant link to a research record, lab or innovation profile when it is pedagogically appropriate. Do not claim the educational simulator reproduces a published study.

## Content search

After static export and canonical sitemap finalization, content-index.json is generated from visible main HTML text of self-canonical public pages, capped at 20,000 characters per page. Scripts, style and quiz routes are excluded; email-like strings are redacted. PDFs, private apps and independent simulators are not crawled. Noindex search pages are excluded from the sitemap. Search queries are processed in the browser and passed from header to search via sessionStorage, not URL query parameters. The static JSON index is public; do not publish confidential material to source pages.

## Publishing cadence (proposed, not scheduled)

| Week | Technical article | Research/education companion |
|---|---|---|
| 1 | ESP32 to AWS IoT Core: TLS, device certificate provisioning, least privilege | ESP32 Live IoT experiment |
| 2 | IPv4 subnetting, static routes and ICMP | Toba Network Lab exercise |
| 3 | Air-VPD and spatial sensor placement | Indoor farming research record and simulator |
| 4 | Sensor data integrity and anomaly detection | AgroClimate or research documentation update |

Target eight pieces per month, only when quality and review capacity allow. Cite official vendor documentation and peer-reviewed studies; label synthetic data and unpublished results. Do not publish private certificates, keys, IP addresses, identifiable research data or unpublished thesis novelty.

## Measurement

Existing Google Analytics integration requires a valid NEXT_PUBLIC_GA_MEASUREMENT_ID at build time and visitor consent. V3.4 allows the custom events article_open, related_article, search_result, platform_launch, lab_open, offline_download and collaboration_open. Parameters: source_path and destination_path (external launches use a generic label). No raw search terms or form inputs in these custom events. An event is a click, not proof of completed download, workshop enrollment or revenue. Existing GA automatic collection and retention settings must be reviewed separately.

Before interpreting results, check GA4 DebugView after consent, Realtime, and rejection/withdrawal behavior. Register custom dimensions if needed. Review Google Search Console canonical sitemap and indexing; submit updated sitemap manually if necessary. Baseline the first 28 days, then compare the next 28 days:
- Organic clicks, impressions, indexed canonical pages and CTR (Search Console).
- Engaged sessions, engagement rate and top entry pages (GA4).
- Article-to-lab and article-to-research navigation; count custom events by page.
- Collaboration and workshop inquiry clicks; separately verify actual inquiries or enrollments.
- Monitor Core Web Vitals from field data when available.

No live traffic or revenue baseline is included. Do not fabricate metrics or ranking improvements. Growth targets should be set after baseline collection.

## Release and validation

Run npm ci, npm run build and the portal acceptance workflow. Check the generated index, both RSS feeds, search, catalogue, related links, mobile layouts, and the previous research/innovation/lab regression suite. Production deploy and analytics delivery require verification on the public site.
