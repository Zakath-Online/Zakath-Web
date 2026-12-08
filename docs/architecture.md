# Zakath-Web architecture

## Principles

1. **Single source of calculation truth.** The web app maps form input to an engine request and renders the engine's response. It performs no Zakat arithmetic.
2. **Private by design.** Inputs stay in the browser. There are no accounts, analytics or server persistence.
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

`next.config.ts` sets a strict set of response headers (content type options, frame denial, referrer policy and permissions policy) and disables `X-Powered-By`.

## Future: hosted API

A hosted implementation of `CalculationService` (planned at `api.zakath.online`) can replace the in-browser one without UI changes. It would need its own privacy review first.
