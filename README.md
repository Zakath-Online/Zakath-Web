<div align="center">

<a href="https://zakath.online"><img src=".github/assets/banner.png" alt="Zakath Online, the web app" width="100%"></a>

<h1>Zakath-Web</h1>

<p><strong>The Zakath Online website and Zakat calculator: private by design, transparent by default.</strong></p>

<p>
  <a href="https://github.com/Zakath-Online/Zakath-Web/actions/workflows/ci.yml"><img src="https://github.com/Zakath-Online/Zakath-Web/actions/workflows/ci.yml/badge.svg" alt="CI status"></a>
  <a href="https://github.com/Zakath-Online/Zakath-Web/actions/workflows/codeql.yml"><img src="https://github.com/Zakath-Online/Zakath-Web/actions/workflows/codeql.yml/badge.svg" alt="CodeQL"></a>
  <a href="https://scorecard.dev/viewer/?uri=github.com/Zakath-Online/Zakath-Web"><img src="https://api.scorecard.dev/projects/github.com/Zakath-Online/Zakath-Web/badge" alt="OpenSSF Scorecard"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-Apache--2.0-0f5132" alt="Licence: Apache-2.0"></a>
  <img src="https://img.shields.io/badge/Next.js-16-0b3d2e?logo=nextdotjs&logoColor=white" alt="Next.js 16">
  <img src="https://img.shields.io/badge/TypeScript-strict-0b3d2e?logo=typescript&logoColor=white" alt="TypeScript strict">
  <img src="https://img.shields.io/badge/status-pre--release-c9a227" alt="Status: pre-release">
</p>

<p>
  <a href="https://zakath.online"><strong>zakath.online</strong></a> ·
  <a href="https://docs.zakath.online">Documentation</a> ·
  <a href="CONTRIBUTING.md">Contributing</a> ·
  <a href="https://github.com/Zakath-Online/Zakath-Web/issues">Issues</a> ·
  <a href="https://github.com/Zakath-Online/.github/discussions">Discussions</a> ·
  <a href="SECURITY.md">Security</a>
</p>

</div>

---

> [!IMPORTANT]
> **Preview software.** No calculation methodology has completed scholarly review yet. Results are marked as _not authoritative_ until one does. Zakath Online does not issue religious rulings, and the site does not claim any scholar's endorsement.

## Overview

Zakath-Web is the public face of [Zakath Online](https://github.com/Zakath-Online). It is a fast, accessible Next.js site that helps people **calculate and understand Zakat**, and it explains how each figure was reached.

All arithmetic is delegated to [Zakath-Engine](https://github.com/Zakath-Online/Zakath-Engine), a deterministic, methodology-driven library. The frontend never duplicates calculation logic, and **your financial inputs never leave your device**.

## Highlights

|                            |                                                                                                                                                                                      |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 🔒 **Private by design**   | Calculations run in the browser. There are no accounts, no analytics and no server-side storage of inputs.                                                                           |
| 🧾 **Explainable results** | Every result comes with a line-by-line breakdown: assets, liabilities, nisab and hawl status, and the methodology used.                                                              |
| 📚 **Methodology first**   | Ruling parameters come from versioned, documented methodologies in [Zakath-Methodologies](https://github.com/Zakath-Online/Zakath-Methodologies), never from hard-coded assumptions. |
| ♿ **Accessible**          | Semantic HTML, keyboard-first navigation, explicit labels and WCAG-minded colour contrast.                                                                                           |
| 🛡️ **Hardened**            | Strict security headers, no `X-Powered-By`, a pinned dependency graph and SHA-pinned CI actions.                                                                                     |
| ⚡ **Modern stack**        | Next.js 16 App Router with Cache Components, React 19, Tailwind CSS 4 and strict TypeScript.                                                                                         |

## Quick start

**Prerequisites:** Node.js 26 (see [`.nvmrc`](.nvmrc)) and pnpm 12.

```bash
git clone https://github.com/Zakath-Online/Zakath-Web.git
cd Zakath-Web
pnpm install
cp .env.example .env.local   # optional; no secrets are required
pnpm dev
```

Open <http://localhost:3000>.

## Scripts

| Command                        | What it does                                        |
| ------------------------------ | --------------------------------------------------- |
| `pnpm dev`                     | Start the development server                        |
| `pnpm build`                   | Create a production build                           |
| `pnpm start`                   | Serve the production build                          |
| `pnpm typecheck`               | Generate route types and run `tsc --noEmit`         |
| `pnpm lint`                    | Lint with ESLint (Next.js, TypeScript strict rules) |
| `pnpm format` / `format:check` | Format, or check formatting, with Prettier          |
| `pnpm test`                    | Run unit and component tests with Vitest            |
| `pnpm check`                   | Run everything above, as CI does                    |
| `pnpm cf:build`                | Build the Cloudflare Worker bundle (Linux or WSL)   |
| `pnpm preview`                 | Build and run the Worker locally with Wrangler      |

## Project structure

```text
src/
├── app/            # Routes: home, calculator, methodology, learn, faq, about, contact, legal
├── components/     # UI primitives, layout, navigation, forms and calculator components
├── config/         # Site metadata and navigation
├── features/       # Feature modules: calculator state, content, methodology status
├── hooks/          # React hooks (use-calculator)
├── lib/            # Small utilities (class names, formatting)
├── services/       # CalculationService: the only bridge to Zakath-Engine
├── styles/         # Tailwind theme tokens: ivory, emerald and gold
└── types/          # Shared types
tests/              # Vitest unit and component tests
docs/               # Architecture and design notes
```

## Architecture

```mermaid
flowchart LR
  U[User input] --> F[CalculatorForm]
  F --> S[form-state<br/>parse and validate]
  S --> M[to-engine-input]
  M --> C[CalculationService]
  C --> E[(Zakath-Engine)]
  E --> R[ResultPanel<br/>breakdown and status]
```

The `CalculationService` interface keeps the UI independent of where calculations run. Today it runs in the browser. A future hosted service at `api.zakath.online` could be swapped in without UI changes. Read more in [docs/architecture.md](docs/architecture.md) and the [accessibility statement](docs/accessibility.md).

## Configuration

| Variable                  | Default                 | Purpose                           |
| ------------------------- | ----------------------- | --------------------------------- |
| `NEXT_PUBLIC_SITE_URL`    | `https://zakath.online` | Canonical and Open Graph base URL |
| `NEXT_TELEMETRY_DISABLED` | `1`                     | Opt out of Next.js telemetry      |

No secrets are needed to run the site. Never put secrets in `NEXT_PUBLIC_*` variables.

## Deployment

The site runs on [Cloudflare Workers](https://developers.cloudflare.com/workers/) through the [OpenNext adapter](https://opennext.js.org/cloudflare). Cloudflare Workers Builds is connected to this repository:

- Every merge to `main` builds with `pnpm cf:build` and deploys with `npx opennextjs-cloudflare deploy`.
- Other branches get preview builds.
- [`wrangler.jsonc`](wrangler.jsonc) attaches `zakath.online` and `www.zakath.online` as custom domains.
- At the Cloudflare edge, HTTP redirects to HTTPS, and `www` redirects permanently (301) to the apex domain.

Every page is prerendered, so the Worker uses the read-only static-assets cache and needs no R2 or KV storage. The OpenNext build step does not run on Windows; use WSL or let Cloudflare build it.

## Domains

| Address                                                        | Purpose                                                |
| -------------------------------------------------------------- | ------------------------------------------------------ |
| [zakath.online](https://zakath.online)                         | This website and calculator                            |
| [docs.zakath.online](https://docs.zakath.online)               | Contributor and technical documentation (GitHub Pages) |
| [methodology.zakath.online](https://methodology.zakath.online) | Published methodologies and review records (planned)   |

Mail to `hello@`, `security@` and `conduct@zakath.online` is forwarded by Cloudflare Email Routing.

## The Zakath Online ecosystem

| Repository                                                                    | Role                                    |
| ----------------------------------------------------------------------------- | --------------------------------------- |
| [Zakath-Engine](https://github.com/Zakath-Online/Zakath-Engine)               | Deterministic calculation engine        |
| [Zakath-Methodologies](https://github.com/Zakath-Online/Zakath-Methodologies) | Documented, reviewable methodologies    |
| **Zakath-Web**                                                                | This website and calculator             |
| [Zakath-Integrations](https://github.com/Zakath-Online/Zakath-Integrations)   | Metal price and currency data providers |
| [Zakath-Docs](https://github.com/Zakath-Online/Zakath-Docs)                   | Contributor handbook and technical docs |

## Contributing

Contributions are welcome, whether code, design, accessibility, translation or review. Start with [CONTRIBUTING.md](CONTRIBUTING.md) and the organisation's [Code of Conduct](https://github.com/Zakath-Online/.github/blob/main/CODE_OF_CONDUCT.md).

Changes to _what_ is calculated belong in [Zakath-Methodologies](https://github.com/Zakath-Online/Zakath-Methodologies), not here.

## Security

Please report vulnerabilities privately as described in [SECURITY.md](SECURITY.md). Do not open public issues for them.

## Licence

Code is released under the [Apache License 2.0](LICENSE). See [NOTICE](NOTICE). Quoted religious texts and third-party material keep their own terms.

<div align="center"><sub>Built in the open by Zakath Online contributors.</sub></div>
