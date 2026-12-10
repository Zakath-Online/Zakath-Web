import { describe, expect, it, vi } from 'vitest';
import { parseContact } from '@/features/contact/contact';
import { buildTicketCommit, submitTicket } from '@/features/contact/firestore';

const form = (values: Record<string, string>) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(values)) f.set(k, v);
  return f;
};
const valid = {
  name: '  Amina   Rahman ',
  email: ' Amina@Example.COM ',
  category: 'complaint',
  subject: 'Gold  price',
  body: 'The price looked wrong.',
};

describe('parseContact', () => {
  it('normalises a valid request', () => {
    const result = parseContact(form(valid));
    expect(result).toEqual({
      ok: true,
      request: {
        name: 'Amina Rahman',
        email: 'amina@example.com',
        category: 'complaint',
        subject: 'Gold price',
        body: 'The price looked wrong.',
      },
    });
  });

  it('reports every missing or invalid field', () => {
    const result = parseContact(form({ email: 'nope', category: 'spam' }));
    expect(result.ok).toBe(false);
    if (!result.ok)
      expect(Object.keys(result.errors).sort()).toEqual([
        'body',
        'category',
        'email',
        'name',
        'subject',
      ]);
  });

  it('enforces the length limits', () => {
    const result = parseContact(
      form({ ...valid, subject: 'x'.repeat(121), body: 'y'.repeat(5001) }),
    );
    expect(result.ok).toBe(false);
    if (!result.ok) expect(Object.keys(result.errors).sort()).toEqual(['body', 'subject']);
  });
});

describe('buildTicketCommit', () => {
  const request = { name: 'A', email: 'a@b.co', category: 'bug' as const, subject: 'S', body: 'B' };

  it('writes the ticket and its first message with the same id', () => {
    const { url, body } = buildTicketCommit({ projectId: 'p', apiKey: 'k' }, 'id-1', request);
    expect(url).toBe(
      'https://firestore.googleapis.com/v1/projects/p/databases/(default)/documents:commit?key=k',
    );
    const [ticket, message] = body.writes;
    expect(ticket.update.name).toBe('projects/p/databases/(default)/documents/tickets/id-1');
    expect(message.update.name).toBe(`${ticket.update.name}/messages/id-1`);
    expect(ticket.update.fields).toMatchObject({
      uid: { nullValue: null },
      status: { stringValue: 'new' },
      source: { stringValue: 'website' },
    });
    expect(message.update.fields).toMatchObject({
      author: { stringValue: 'user' },
      authorName: { stringValue: 'A' },
      internal: { booleanValue: false },
    });
    expect(body.writes.every((w) => w.currentDocument.exists === false)).toBe(true);
  });

  it('targets the emulator when given a host', () => {
    const { url } = buildTicketCommit(
      { projectId: 'p', emulatorHost: '127.0.0.1:8080' },
      'i',
      request,
    );
    expect(url.startsWith('http://127.0.0.1:8080/v1/projects/p/')).toBe(true);
  });

  it('reports failure on an error status or a network error', async () => {
    const ok = vi.fn().mockResolvedValue(new Response('{}', { status: 200 }));
    const denied = vi.fn().mockResolvedValue(new Response('{}', { status: 403 }));
    const broken = vi.fn().mockRejectedValue(new Error('offline'));
    const target = { projectId: 'p' };
    expect(await submitTicket(target, request, ok)).toBe(true);
    expect(await submitTicket(target, request, denied)).toBe(false);
    expect(await submitTicket(target, request, broken)).toBe(false);
  });
});
