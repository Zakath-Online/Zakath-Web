'use server';

import { siteConfig } from '@/config/site';
import { submitToFirestore } from './firestore';
import { parseWaitlist, waitlistId, type WaitlistField } from './waitlist';

export type WaitlistState =
  | { status: 'idle' }
  | { status: 'invalid'; errors: Partial<Record<WaitlistField, string>> }
  | { status: 'joined' }
  | { status: 'failed' };

export async function joinWaitlist(_prev: WaitlistState, form: FormData): Promise<WaitlistState> {
  const { projectId, apiKey } = siteConfig.waitlist;
  if (!projectId) return { status: 'failed' };

  const parsed = parseWaitlist(form);
  if (!parsed.ok) return { status: 'invalid', errors: parsed.errors };

  const outcome = await submitToFirestore(
    { projectId, apiKey, emulatorHost: process.env.FIRESTORE_EMULATOR_HOST || undefined },
    await waitlistId(parsed.entry.email),
    parsed.entry,
  );
  if (outcome === 'failed') {
    // Never log the entry itself.
    console.error('waitlist: Firestore write failed');
    return { status: 'failed' };
  }
  return { status: 'joined' };
}
