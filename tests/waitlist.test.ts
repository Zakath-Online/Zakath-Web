import { describe, expect, it, vi } from 'vitest';
import {
  buildCommitRequest,
  interpretResponse,
  submitToFirestore,
} from '@/features/waitlist/firestore';
import { parseWaitlist, waitlistId } from '@/features/waitlist/waitlist';

const form = (fields: Record<string, string>) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(fields)) f.set(k, v);
  return f;
};

describe('parseWaitlist', () => {
  it('normalises a valid entry', () => {
    expect(
      parseWaitlist(
        form({ name: '  Aisha   Rahman ', email: ' Aisha@Example.com ', consent: 'on' }),
      ),
    ).toEqual({ ok: true, entry: { name: 'Aisha Rahman', email: 'aisha@example.com' } });
  });

  it('keeps an optional phone number', () => {
    const r = parseWaitlist(
      form({ name: 'Omar', email: 'omar@example.com', phone: '+60 12-345 6789', consent: 'on' }),
    );
    expect(r.ok && r.entry.phone).toBe('+60 12-345 6789');
  });

  it('reports every problem at once', () => {
    const r = parseWaitlist(form({ name: '', email: 'nope', phone: 'call me' }));
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(['consent', 'email', 'name', 'phone']);
  });

  it('rejects an over-long name', () => {
    const r = parseWaitlist(form({ name: 'x'.repeat(101), email: 'a@b.co', consent: 'on' }));
    expect(r.ok).toBe(false);
  });
});

describe('waitlistId', () => {
  it('is the hex SHA-256 of the email', async () => {
    expect(await waitlistId('aisha@example.com')).toMatch(/^[0-9a-f]{64}$/);
    expect(await waitlistId('a')).toBe(
      'ca978112ca1bbdcafac231b39a23dc4da786eff8147c4e72b9807785afee48bb',
    );
  });
});

describe('buildCommitRequest', () => {
  it('creates the document only if absent, with a server timestamp', () => {
    const { url, body } = buildCommitRequest({ projectId: 'p1', apiKey: 'k' }, 'abc', {
      name: 'Aisha',
      email: 'aisha@example.com',
    });
    expect(url).toBe(
      'https://firestore.googleapis.com/v1/projects/p1/databases/(default)/documents:commit?key=k',
    );
    const write = body.writes[0]!;
    expect(write.update.name).toBe('projects/p1/databases/(default)/documents/waitlist/abc');
    expect(write.update.fields).not.toHaveProperty('phone');
    expect(write.currentDocument).toEqual({ exists: false });
    expect(write.updateTransforms).toEqual([
      { fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' },
    ]);
  });

  it('targets the emulator when asked', () => {
    const { url } = buildCommitRequest({ projectId: 'p1', emulatorHost: '127.0.0.1:8080' }, 'abc', {
      name: 'A',
      email: 'a@b.co',
    });
    expect(url).toBe('http://127.0.0.1:8080/v1/projects/p1/databases/(default)/documents:commit');
  });
});

describe('interpretResponse', () => {
  it.each([
    [200, undefined, 'joined'],
    [403, 'PERMISSION_DENIED', 'already-joined'],
    [409, 'ALREADY_EXISTS', 'already-joined'],
    [500, 'INTERNAL', 'failed'],
    [429, 'RESOURCE_EXHAUSTED', 'failed'],
  ] as const)('%i %s -> %s', (status, code, expected) => {
    expect(interpretResponse(status, code)).toBe(expected);
  });
});

describe('submitToFirestore', () => {
  const target = { projectId: 'p1' };
  const entry = { name: 'A', email: 'a@b.co' };

  it('reports failure when the network fails', async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new Error('offline'));
    expect(await submitToFirestore(target, 'id', entry, fetchImpl)).toBe('failed');
  });

  it('treats a refused duplicate as joined', async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValue(
        new Response(JSON.stringify({ error: { status: 'PERMISSION_DENIED' } }), { status: 403 }),
      );
    expect(await submitToFirestore(target, 'id', entry, fetchImpl)).toBe('already-joined');
  });
});
