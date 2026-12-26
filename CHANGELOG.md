# Changelog

All notable changes to this project are documented in this file.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Search engines may list the home, about, FAQ, contact and legal pages, with canonical addresses, a sitemap and `robots.txt`. The calculator, methodology and learning pages stay out until scholarly review is complete.
- Opt-in Google Analytics: nothing loads until the visitor accepts, and the choice can be changed on the privacy page.
- With that consent, a sent contact or waitlist form is counted. Its contents are not.
- Accessibility statement in `docs/accessibility.md`.
- Brand favicon, SVG icon, Apple touch icon and web app manifest.
- Open Graph and Twitter card images from the brand kit.

### Security

- Content-Security-Policy, HSTS (production only) and Cross-Origin-Opener-Policy headers on every route.

### Fixed

- Every engine issue code now has a plain-language message, so developer-facing text (field paths, instrument identifiers) is never shown. New engine codes fail the type check until they have one.
- The document language is now `en-GB`, matching the British English content, and the manifest and Open Graph metadata declare it too.
- Removing a calculator entry no longer drops keyboard focus to the top of the page. Focus returns to the list's Add button, new rows receive focus, and both changes are announced to screen readers.

## [0.1.0] - 2026-12-09

### Added

- Next.js 16 App Router site with Cache Components, strict TypeScript, Tailwind CSS 4 and security headers.
- In-browser Zakat calculator backed by Zakath-Engine through the `CalculationService` boundary.
- Home, calculator, methodology, learn, FAQ, about, contact and draft legal pages.
- Vitest unit and component tests.
- CI, CodeQL, OpenSSF Scorecard, dependency review and Dependabot.

[Unreleased]: https://github.com/Zakath-Online/Zakath-Web/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/Zakath-Online/Zakath-Web/releases/tag/v0.1.0
