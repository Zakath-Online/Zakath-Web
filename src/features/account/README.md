# Account

Accounts live in a separate app, [Zakath-App](https://github.com/Zakath-Online/Zakath-App), at `app.zakath.online` ([ADR 0006](https://github.com/Zakath-Online/Zakath-Docs/blob/main/decisions/0006-accounts-and-server-side-storage.md)). This website stays account-free.

This folder holds only the hand-off: `handoff.ts` builds a link to the app's `/import` page with the calculator entries in the URL fragment, and `SaveToAccount` shows it after a calculation. Both appear only when `NEXT_PUBLIC_APP_URL` is set.
