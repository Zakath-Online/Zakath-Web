# Zakath-Web architecture

## Principles

1. **Single source of calculation truth.** The web app maps form input to an engine request and renders the engine's response. It performs no Zakat arithmetic.
2. **Private by design.** Inputs stay in the browser. There are no accounts or server persistence. Google Analytics (`src/lib/analytics.ts`) loads only after the visitor accepts it, counts pages only, and never receives inputs.
3. **Methodology-driven.** The active methodology and its review status come from the engine and methodology registry. The UI shows that status honestly.

## Layers

| Layer      | Location          | Responsibility                                                  |
| ---------- | ----------------- | --------------------------------------------------------------- |
| Routes     | `src/app/`        | Pages, metadata and layout (App Router)                         |
| Components | `src/components/` | Presentational UI, layout, navigation and forms                 |
| Features   | `src/features/`   | Calculator state, input mapping, content and methodology status |
| Services   | `src/services/`   | `CalculationService`, the boundary to Zakath-Engine             |
| Hooks      | `src/hooks/`      | `useCalculator` ties form state to the service                  |

## Calculation flow

1. `CalculatorForm` collects entries per asset and liability category.
2. `form-state` parses and validates raw strings. It parses input only and does no arithmetic.
3. `to-engine-input` builds a typed engine request with decimal strings.
4. `CalculationService.calculate` invokes the engine.
5. `ResultPanel` renders status (`computed`, `below_nisab`, `hawl_not_complete` or `blocked`), the breakdown and issue messages.

## Rendering and caching

The app uses Next.js 16 with `cacheComponents` and partial prefetching. Content pages are static. The calculator is a client island. Components avoid reading the current time during render, so output stays deterministic and cacheable.

## Security headers

`src/config/security-headers.ts` builds the response headers that `next.config.ts` applies to every route, and `X-Powered-By` is disabled.

- **Content-Security-Policy:** same-origin only. No third-party scripts, styles, fonts or connections. `object-src 'none'` and `frame-ancestors 'none'`. Inline scripts and styles are allowed because the framework emits them; `'unsafe-eval'` and WebSocket connections are added only in development for hot reload.
- **Strict-Transport-Security:** two years, including subdomains, production builds only.
- **Others:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Cross-Origin-Opener-Policy: same-origin`, and a `Permissions-Policy` that turns off camera, microphone, geolocation, interest-cohort and Topics API tracking.

Any feature that loads from another origin (for example, a live price provider called from the browser) must update the policy and its tests in the same change.

## Future: hosted API

A hosted implementation of `CalculationService` (planned at `api.zakath.online`) can replace the in-browser one without UI changes. It would need its own privacy review first.
