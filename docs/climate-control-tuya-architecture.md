# TobaFarm Climate Control — Technical Design

## Scope

This change establishes the user-facing foundation for integrating an existing Ecowitt GW1100 climate feed with a Tuya Wi-Fi RF 433 MHz controller. It does not transmit RF commands or claim that the AC is online. The exact Tuya model, cloud project, device ID, data-point schema, RF code-learning result, and AC response are not yet verified.

## Current hosting constraints

- The public portal is a Next.js App Router static export (output: export) deployed on Cloudflare Pages.
- Pages Functions under the root functions/ directory can provide server-side API routes.
- Tuya credentials must be Cloudflare secrets, never browser variables or committed files.
- The static UI must remain useful when the API is not configured or unavailable.

## Target topology

```text
Ecowitt sensors -> GW1100 -> existing TobaFarm ingestion/database
                                  |
                                  v
                         Climate API / Rules
                                  |
                 Cloudflare Pages Function (server-side)
                                  |
                    Tuya Cloud API (HTTPS + signed request)
                                  |
                  Tuya Wi-Fi RF 433 MHz controller
                                  |
                         RF remote command
                                  |
                                 AC
```

The Ecowitt data path is retained. Tuya is the command transport; TobaFarm owns the control policy, audit trail, and UI. Do not assume a generic Tuya Wi-Fi gateway supports RF: the actual device must be a Wi-Fi RF controller with the correct frequency/modulation and compatible fixed-code learning.

## Integration phases

### Phase 0 — Identify and bench-test hardware (required)

Collect the exact Tuya product/model and firmware; Tuya Developer Platform project region/data center and API authorization; device ID and online status; device functions/specifications (DP codes and value types); RF frequency, modulation, and fixed/rolling-code behavior; successful learning/replay of the AC remote; and whether ON/OFF are discrete commands or a toggle.

Do not enable automatic operation until discrete, repeatable ON/OFF commands are verified. A generic RF controller's command-accepted response is not proof the AC changed state.

### Phase 1 — Server-side Tuya adapter

Implement Cloudflare Pages Functions:
- GET /api/climate-control/status: return configuration state, device online state, and last verified observation.
- POST /api/climate-control/command: accept only allow-listed actions (initially on and off), authenticate the user, rate-limit, validate origin/CSRF, write an audit record, and send a Tuya command.
- Use Tuya's official device-control API after obtaining the device's actual specification/functions. Do not hard-code guessed DP codes.
- Keep TUYA_ACCESS_ID, TUYA_ACCESS_SECRET, TUYA_DEVICE_ID, and API region/base URL in encrypted Cloudflare secrets/variables. Never expose them to the client.
- Verify Tuya's signing/token flow against the current official API docs and use a maintained, reviewed implementation. Do not log secrets or signed headers.

### Phase 2 — State and telemetry

Persist separate values: desired_state; command_status (queued/sent/accepted/failed); observed_state (actual state only when confirmed by independent telemetry); observed_at; source (manual/automatic); temperature; humidity; and device_id.

If the RF receiver cannot report AC state, label state as command sent / unverified. Add a plug power meter or independent current sensor if actual operation verification is required.

### Phase 3 — Automatic control

Start in manual-only mode. After bench testing, enable a configurable hysteresis controller with configurable upper/lower temperature thresholds; minimum compressor-off time and minimum on-time; stale-sensor and offline-device interlocks; command cooldown and deduplication; manual override and emergency disable; audit logs and alerting.

Never use a toggle command in unattended automation. Require discrete ON/OFF commands or another reliable idempotent method. Do not infer successful execution from an HTTP 200 response alone.

## Acceptance criteria before enabling hardware control

1. Tuya device identity and API region verified.
2. Device functions/specifications retrieved; exact command DP mapped.
3. RF learning/replay succeeds repeatedly for discrete ON and OFF.
4. AC operation independently verified (power/current sensor or other reliable feedback).
5. API authentication, authorization, origin protection, rate limiting, and audit logging tested.
6. Sensor freshness, device-offline behavior, compressor protection, and manual override tested.
7. Automatic mode remains disabled by default and can be disabled remotely.

## Official references

- Tuya Device Control: https://developer.tuya.com/en/docs/cloud/device-control?id=K95zu01ksols7
- Tuya Cloud Device Control API: https://developer.tuya.com/en/docs/cloud/device-control?id=Kcp2kw3cukaiz
- Cloudflare Pages Function bindings and secrets: https://developers.cloudflare.com/pages/functions/bindings/