import type { FirestoreTarget } from '@/features/waitlist/firestore';
import type { ContactRequest } from './contact';

// Writes a support ticket and its first message in one commit through Firestore's REST API,
// with only the public web API key: the rules in Zakath-Firebase decide.

export function buildTicketCommit(target: FirestoreTarget, ticketId: string, r: ContactRequest) {
  const database = `projects/${target.projectId}/databases/(default)`;
  const base = target.emulatorHost
    ? `http://${target.emulatorHost}/v1`
    : 'https://firestore.googleapis.com/v1';
  const url = new URL(`${base}/${database}/documents:commit`);
  if (target.apiKey) url.searchParams.set('key', target.apiKey);
  const ticketName = `${database}/documents/tickets/${ticketId}`;
  const str = (stringValue: string) => ({ stringValue });

  const body = {
    writes: [
      {
        update: {
          name: ticketName,
          fields: {
            uid: { nullValue: null },
            email: str(r.email),
            name: str(r.name),
            category: str(r.category),
            subject: str(r.subject),
            status: str('new'),
            source: str('website'),
          },
        },
        currentDocument: { exists: false },
        updateTransforms: [
          { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
          { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
        ],
      },
      {
        update: {
          name: `${ticketName}/messages/${ticketId}`,
          fields: {
            author: str('user'),
            authorName: str(r.name),
            body: str(r.body),
            internal: { booleanValue: false },
          },
        },
        currentDocument: { exists: false },
        updateTransforms: [{ fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' }],
      },
    ],
  };
  return { url: url.toString(), body };
}

export async function submitTicket(
  target: FirestoreTarget,
  request: ContactRequest,
  fetchImpl: typeof fetch = fetch,
): Promise<boolean> {
  const { url, body } = buildTicketCommit(target, crypto.randomUUID(), request);
  try {
    const res = await fetchImpl(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });
    return res.ok;
  } catch {
    return false;
  }
}
