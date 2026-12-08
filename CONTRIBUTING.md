# Contributing to Zakath-Web

Thank you for helping. This guide covers the web app. Organisation-wide guidance lives in the [Zakath Online contributing guide](https://github.com/Zakath-Online/.github/blob/main/CONTRIBUTING.md).

## Ground rules

- **No calculation logic in the frontend.** Every figure comes from [Zakath-Engine](https://github.com/Zakath-Online/Zakath-Engine) through `CalculationService`.
- **No religious rulings in code or copy.** Methodology parameters and wording about rulings belong in [Zakath-Methodologies](https://github.com/Zakath-Online/Zakath-Methodologies), where they are reviewed.
- **No invented endorsements or references.** Cite only sources you can link to, and never imply scholarly approval that does not exist.
- **Privacy first.** Do not add analytics, trackers or third-party scripts, and do not send user inputs anywhere.
- **No secrets.** Never commit `.env` files, keys or tokens.

## Development workflow

1. Fork the repository and create a branch, for example `feat/learn-page-search`.
2. Install dependencies with `pnpm install` (Node.js 26, pnpm 12).
3. Make your change with tests.
4. Run `pnpm check`. It must pass.
5. Commit using [Conventional Commits](https://www.conventionalcommits.org/), for example `feat(calculator): add livestock category`.
6. Open a pull request against `main` and fill in the template.

## Code style

- TypeScript strict mode. Avoid `any` and non-null assertions.
- Server Components by default. Add `'use client'` only where interactivity requires it.
- Use Tailwind theme tokens (`emerald-*`, `gold-*`, `ivory`, `ink`) rather than raw colours.
- Write accessible markup: use real buttons and links, give every control a label, and keep visible focus states.
- Keep components small and single-purpose. Put feature logic in `src/features/`.

## Tests

- Unit tests for parsing, mapping and formatting live in `tests/*.test.ts`.
- Component tests use Testing Library (`tests/*.test.tsx`). Query by role and accessible name.

## Reporting issues

Use the issue forms. For security problems, follow [SECURITY.md](SECURITY.md) instead.
