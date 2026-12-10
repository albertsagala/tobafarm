# Business Activation — Phase 1: editorial pilot and measurement

V3.5 remains stable; changes in this PR are content-only plus regression tests. Two new Indonesian articles are staged without invented author attribution or publication date; add actual publication date to metadata on release approval if known. Until then they appear in the catalogue but are excluded from dated RSS. LIMS remains at its original canonical URL; add relevant free resources and a course syllabus link only. No paywall or confirmed training date.

## Evidence and limits
Search Console domain property was verified on Dec 10 2026. First reported 28-day aggregate: 38 clicks, 2,230 impressions, CTR 1.7%, average position 8.3; exact date interval was not independently confirmed. A second report gave 78 clicks and 3,383 impressions for Oct 23–Dec 7 (not 28 days), so do not calculate growth against the first. Five LIMS queries accounted for 40 clicks in the latter report, indicating observed interest in that topic, not proof of willingness to pay. Sitemap submission succeeded, 121 discovered URLs. Reported index counts 58 indexed, 37 excluded, last update Dec 6. Of excluded URLs, 25 alternate canonical and 7 redirects are not necessarily defects; inspect three 404, one duplicate and one robots-blocked route before changing redirects.

## Sustainable editorial calendar (proposed)
Week 1: Defensive audit logs / SIEM and ESP32 practice (two staged tutorials; technical review before publication).
Week 2: ESP32 to AWS IoT Core, certificates and least privilege; link existing research project.
Week 3: Static routing and troubleshooting, link free Network Lab.
Week 4: VPD and sensor quality, link indoor-farming Research Hub.
Keep future cadence one substantial article per week. LIMS traffic should not lead to publication of interception instructions, unverified accusations or sensational claims.

## Conversion path
Technical article -> related free tutorial -> free lab -> relevant Academy syllabus -> interest form after activation. Track course link clicks separately from actual leads. Keep all existing public materials free.

## Measurement and activation gates
Separate GA4 account/property for TobaFarm, not the institution's unrelated analytics property. Confirm account ownership and legal terms, web stream, consent behavior and custom event delivery before reporting users/sessions. Do not send form values or sensitive information. Retain the no-PII custom events. Test only in isolated preview D1, not shared public previews with actual collection. Production registration remains closed until privacy contact, retention, access control, rate limiting and readiness are approved.

## ESP32 pilot teaching plan (draft)
6 hours incl 30 minutes break; 30 min architecture, 45 min ESP32, 60 min sensor wiring, 60 min lab/CSV, 90 min local authorized MQTT and dashboard concepts, 45 min mini project. Use the existing lab firmware reference and simulate if hardware unavailable. Assessment 100 points: architecture 20, sensor configuration 20, labelled CSV and analysis 25, troubleshooting 25, safety/data integrity 10. No claims of official certification; full firmware and local broker practice must be tested by instructor before paid delivery. Proposed 10 participants at Rp200,000 each, gross Rp2,000,000, not confirmed revenue.
