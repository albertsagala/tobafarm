# V3.5 pilot release and V3.4 feature freeze

V3.4 is the stable baseline (commit 80111fc). No redesign or removal of free resources. V3.5 adds proposed training offers, service inquiry and a private lead intake. Fees are indicative assumptions, not surveyed market prices or binding offers. No payment, confirmed class, official certificate, product stock or institution endorsement. Obtain institutional permission for facilities, IP and staff before using them commercially.

## Activation gates
1. Review course scope, fees, instructor availability, and a privacy contact channel. Decide who is allowed to handle leads and document the deletion/request procedure. Do not require paid participation in regular courses.
2. Create a **new dedicated** Cloudflare D1 database, separate from IoT. Apply database/academy-interest.sql. Bind it as ACADEMY_INTEREST_DB to Pages preview first (isolated test DB); only set ACADEMY_INTEREST_ENABLED=true after authorization, privacy review and operational readiness. Never expose credentials or add a public read endpoint. No production DB is provisioned by this PR.
3. Verify GET availability and submit a synthetic test lead in preview; verify via authenticated D1 console, remove test data, check failure and duplicate handling. The public form stays disabled if binding/schema is absent.
4. Before opening publicly, configure endpoint rate limiting / abuse monitoring in Cloudflare (the app includes a 100-record daily global limit and duplicate protection, not full bot protection). Review logging settings and implement a documented retention process; suggested deletion of unresolved requests after 90 days, using authenticated D1 console or an approved scheduled maintenance job. Confirm applicable privacy requirements.
5. Production enable only after approval. No actual payment or booking workflow.

## 90-day pilot
Days 1–30: establish GA4/Search Console baseline and validate demand; prepare ESP32 syllabus, free tutorial and sample exercise. Aim for 10 genuine expressions of interest, not guaranteed.
Days 31–60: after permission and demand, agree final fee, date, refund terms, instructor and venue; run one pilot class and evaluate outcomes, costs, feedback.
Days 61–90: decide whether to expand based on actual participation, cost, conversion and time. Maintain V3.4 resources and publish at a sustainable cadence (start with one substantive tutorial per week).
Metrics: organic clicks, engaged sessions, academy CTA clicks (consent-gated), actual unique interest requests via private aggregate, confirmed paid participants and net contribution after costs. No personal data in analytics; click is not a lead or sale. Baseline remains unverified; do not report invented metrics.

## Internal contact and email alerts

For a fresh dedicated D1 database apply database/academy-interest.sql. For an existing Academy database inspect PRAGMA table_info(academy_interest) first. Only add missing columns once, using the corresponding statements below. Never apply these changes to the IoT database.

```sql
ALTER TABLE academy_interest ADD COLUMN message TEXT NOT NULL DEFAULT '' CHECK(length(message)<=1000);
ALTER TABLE academy_interest ADD COLUMN notification_status TEXT NOT NULL DEFAULT 'pending' CHECK(notification_status IN ('pending','queued','delivered','failed'));
```

Bind ACADEMY_INTEREST_DB to the Pages project. Configure server-only ACADEMY_CF_ACCOUNT_ID and ACADEMY_EMAIL_FROM (authorized sender), encrypted ACADEMY_EMAIL_TOKEN (Cloudflare Email Sending, send permission only) and encrypted ACADEMY_EMAIL_TO (one approved recipient, verified when required by the plan). Never use NEXT_PUBLIC_ or commit addresses or tokens. See https://developers.cloudflare.com/email-service/api/send-emails/rest-api/. Enable ACADEMY_INTEREST_ENABLED=true and redeploy after testing in preview with separate bindings. Disable the flag and redeploy to suspend intake.

GET availability checks configuration and schema only. Confirm email delivery with a synthetic submission and check the inbox. The notification contains the record ID and programme only. Review pending or failed rows privately in D1 daily. Queued means accepted for delivery, not proof of receipt. No automatic retries. To respond, retrieve the record by ID in the authenticated console. A second submission with the same email and programme is blocked while that record exists. Remove the synthetic row after verification. No public read endpoint.
