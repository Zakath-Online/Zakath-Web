# Accessibility

Zakath-Web aims to meet **WCAG 2.2 level AA**. Zakat is for everyone, so the calculator must work with a keyboard, a screen reader, zoom and reduced motion.

## What is in place

| Area          | Approach                                                                                                                                       |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Structure     | Semantic landmarks, one `h1` per page, ordered headings and a skip link to the main content                                                    |
| Forms         | A visible or screen-reader label for every control, descriptions linked with `aria-describedby`, and `aria-invalid` on fields with errors      |
| Errors        | An error summary that receives focus and links to each field with a problem                                                                    |
| Results       | The result panel receives focus when it appears, and its totals use captioned tables                                                           |
| Dynamic lists | Adding an entry focuses the new row; removing one returns focus to that list's **Add** button; both are announced through a polite live region |
| Focus         | A 3 px gold `:focus-visible` outline with an offset on every interactive element                                                               |
| Targets       | Interactive controls are at least 44 px tall, or 36 px for compact secondary buttons with spacing                                              |
| Colour        | Text colour pairs documented in `src/styles/globals.css` meet at least 4.5:1 contrast                                                          |
| Motion        | Smooth scrolling is turned off when the user prefers reduced motion                                                                            |
| Language      | `lang` is set on the document                                                                                                                  |

## Testing

- Component tests in `tests/` query by role and accessible name, and assert focus behaviour.
- Before each release, check manually with a keyboard only, NVDA or VoiceOver, 200% zoom, and Windows high-contrast mode.

## Known gaps

- No automated axe checks run in CI yet.
- Right-to-left layouts are not supported yet (see the localisation issue).

## Reporting a problem

Open an issue with the `accessibility` label in [Zakath-Web](https://github.com/Zakath-Online/Zakath-Web/issues). Please describe the assistive technology and browser you used.
