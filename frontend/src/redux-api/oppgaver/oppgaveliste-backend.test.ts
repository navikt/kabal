import { afterEach, describe, expect, it, mock } from 'bun:test';
import { getOppgavelisteBackend, OppgavelisteBackend } from '@/redux-api/oppgaver/oppgaveliste-backend';

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

const mockFetch = (responses: (() => Promise<Response>)[]) => {
  const fn = mock(() => {
    const next = responses.shift();

    if (next === undefined) {
      throw new Error('Unexpected fetch');
    }

    return next();
  });

  globalThis.fetch = Object.assign(fn, { preconnect: originalFetch.preconnect });

  return fn;
};

describe('getOppgavelisteBackend', () => {
  it('falls back to kabal-search on failure without caching it, then caches the toggle value', async () => {
    const fetchMock = mockFetch([
      () => Promise.reject(new TypeError('Failed to fetch')),
      () => Promise.resolve(new Response('error', { status: 502 })),
      () => Promise.resolve(Response.json({ enabled: true })),
    ]);

    expect(await getOppgavelisteBackend()).toBe(OppgavelisteBackend.KABAL_SEARCH);
    expect(await getOppgavelisteBackend()).toBe(OppgavelisteBackend.KABAL_SEARCH);
    expect(await getOppgavelisteBackend()).toBe(OppgavelisteBackend.KABAL_API);
    expect(await getOppgavelisteBackend()).toBe(OppgavelisteBackend.KABAL_API);
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });
});
