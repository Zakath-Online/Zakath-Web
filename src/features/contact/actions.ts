'use server';

import { siteConfig } from '@/config/site';
import { parseContact, type ContactField } from './contact';
import { submitTicket } from './firestore';

export type ContactState =
  | { status: 'idle' }
  | { status: 'invalid'; errors: Partial<Record<ContactField, string>> }
  | { status: 'sent' }
  | { status: 'failed' };

export async function sendContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  const { projectId, apiKey } = siteConfig.waitlist;
  if (!projectId) return { status: 'failed' };
  const parsed = parseContact(form);
  if (!parsed.ok) return { status: 'invalid', errors: parsed.errors };
  const sent = await submitTicket(
    { projectId, apiKey, emulatorHost: process.env.FIRESTORE_EMULATOR_HOST || undefined },
    parsed.request,
  );
  if (!sent) {
    console.error('contact: Firestore write failed');
    return { status: 'failed' };
  }
  return { status: 'sent' };
}
