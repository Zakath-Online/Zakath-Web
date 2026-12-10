import type { WaitlistEntry } from './waitlist';

// Writes one waitlist entry through Firestore's REST API. The request carries only the public
// web API key, so the security rules in Zakath-Firebase decide whether it is accepted.

export type FirestoreTarget = { projectId: string; apiKey?: string; emulatorHost?: string };
export type SubmitOutcome = 'joined' | 'already-joined' | 'failed';

export function buildCommitRequest(target: FirestoreTarget, id: string, entry: WaitlistEntry) {
  const database = `projects/${target.projectId}/databases/(default)`;
  const base = target.emulatorHost
    ? `http://${target.emulatorHost}/v1`
    : 'https://firestore.googleapis.com/v1';
  const url = new URL(`${base}/${database}/documents:commit`);
  if (target.apiKey) url.searchParams.set('key', target.apiKey);

  const fields: Record<string, unknown> = {
    name: { stringValue: entry.name },
    email: { stringValue: entry.email },
    consent: { booleanValue: true },
    source: { stringValue: 'website' },
  };
  if (entry.phone) fields.phone = { stringValue: entry.phone };

  const body = {
    writes: [
      {
        update: { name: `${database}/documents/waitlist/${id}`, fields },
        currentDocument: { exists: false },
        updateTransforms: [{ fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' }],
      },
    ],
  };
  return { url: url.toString(), body };
}

/**
 * Maps Firestore's answer to what the form shows. A repeat sign-up is refused by the rules
 * (the entry cannot be overwritten); it is reported as success so the form never reveals
 * whether an email is already on the list.
 */
export function interpretResponse(status: number, errorStatus?: string): SubmitOutcome {
  if (status >= 200 && status < 300) return 'joined';
  if (
    errorStatus === 'PERMISSION_DENIED' ||
    errorStatus === 'ALREADY_EXISTS' ||
    errorStatus === 'FAILED_PRECONDITION'
  )
    return 'already-joined';
  return 'failed';
}

export async function submitToFirestore(
  target: FirestoreTarget,
  id: string,
  entry: WaitlistEntry,
  fetchImpl: typeof fetch = fetch,
): Promise<SubmitOutcome> {
  const { url, body } = buildCommitRequest(target, id, entry);
  try {
    const res = await fetchImpl(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (res.ok) return 'joined';
    const detail = (await res.json().catch(() => null)) as { error?: { status?: string } } | null;
    return interpretResponse(res.status, detail?.error?.status);
  } catch {
    return 'failed';
  }
}
