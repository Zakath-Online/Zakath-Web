// Validation mirrors the website-ticket rules in Zakath-Firebase (ADR 0011); keep them in step.

export const CONTACT_TOPICS = [
  { id: 'calculation', label: 'A question about a calculation' },
  { id: 'bug', label: 'Something is not working' },
  { id: 'account', label: 'My account or sign-in' },
  { id: 'data', label: 'My data: export, correction or deletion' },
  { id: 'complaint', label: 'A complaint' },
  { id: 'other', label: 'Something else' },
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number]['id'];
export type ContactField = 'name' | 'email' | 'category' | 'subject' | 'body';
export interface ContactRequest {
  name: string;
  email: string;
  category: ContactTopic;
  subject: string;
  body: string;
}

const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const text = (form: FormData, key: string) => {
  const value = form.get(key);
  return typeof value === 'string' ? value.trim() : '';
};

export function parseContact(
  form: FormData,
):
  | { ok: true; request: ContactRequest }
  | { ok: false; errors: Partial<Record<ContactField, string>> } {
  const name = text(form, 'name').replace(/\s+/g, ' ');
  const email = text(form, 'email').toLowerCase();
  const category = text(form, 'category');
  const subject = text(form, 'subject').replace(/\s+/g, ' ');
  const body = text(form, 'body');
  const errors: Partial<Record<ContactField, string>> = {};

  if (!name) errors.name = 'Enter your name.';
  else if (name.length > 100) errors.name = 'Use 100 characters or fewer.';
  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email))
    errors.email = 'Enter a valid email address, so we can reply.';
  if (!CONTACT_TOPICS.some((t) => t.id === category)) errors.category = 'Choose a topic.';
  if (!subject) errors.subject = 'Add a short summary.';
  else if (subject.length > 120) errors.subject = 'Use 120 characters or fewer.';
  if (!body) errors.body = 'Write your message.';
  else if (body.length > 5000) errors.body = 'Use 5,000 characters or fewer.';

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, request: { name, email, category: category as ContactTopic, subject, body } };
}
