// Validation mirrors firestore.rules in Zakath-Firebase (ADR 0012); keep the two in step.
export const NAME_MAX = 100;
export const EMAIL_MAX = 254;
const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const PHONE_PATTERN = /^\+?[0-9 ()-]{6,20}$/;

export type WaitlistEntry = { name: string; email: string; phone?: string };
export type WaitlistField = 'name' | 'email' | 'phone' | 'consent';
export type WaitlistParse =
  | { ok: true; entry: WaitlistEntry }
  | { ok: false; errors: Partial<Record<WaitlistField, string>> };

const text = (form: FormData, key: string) => {
  const value = form.get(key);
  return typeof value === 'string' ? value.trim() : '';
};

export function parseWaitlist(form: FormData): WaitlistParse {
  const name = text(form, 'name').replace(/\s+/g, ' ');
  const email = text(form, 'email').toLowerCase();
  const phone = text(form, 'phone');
  const errors: Partial<Record<WaitlistField, string>> = {};

  if (!name) errors.name = 'Enter your name.';
  else if (name.length > NAME_MAX) errors.name = `Use ${NAME_MAX} characters or fewer.`;

  if (!email) errors.email = 'Enter your email address.';
  else if (email.length > EMAIL_MAX || !EMAIL_PATTERN.test(email))
    errors.email = 'Enter a valid email address, like name@example.com.';

  if (phone && !PHONE_PATTERN.test(phone))
    errors.phone = 'Use digits only, with an optional + and country code.';

  if (form.get('consent') !== 'on')
    errors.consent = 'Tick the box so we can contact you when we launch.';

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, entry: phone ? { name, email, phone } : { name, email } };
}

/** Document id: the SHA-256 of the normalised email, so a person can join only once. */
export async function waitlistId(email: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(email));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}
