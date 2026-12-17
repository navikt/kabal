import { getHeaders } from '@/headers';

export enum OppgavelisteBackend {
  KABAL_SEARCH = 'kabal-search',
  KABAL_API = 'kabal-api',
}

export type OppgavelisteBackendPrefixes = Record<OppgavelisteBackend, string>;

export const OPPGAVELISTE_BACKEND_PREFIX: OppgavelisteBackendPrefixes = {
  [OppgavelisteBackend.KABAL_SEARCH]: '/kabal-search',
  [OppgavelisteBackend.KABAL_API]: '/kabal-api/search',
};

// Fnr search is /kabal-search/search/oppgaver and /kabal-api/search/oppgaver.
export const SEARCH_OPPGAVER_BACKEND_PREFIX: OppgavelisteBackendPrefixes = {
  [OppgavelisteBackend.KABAL_SEARCH]: '/kabal-search/search',
  [OppgavelisteBackend.KABAL_API]: '/kabal-api/search',
};

const TOGGLE_URL = '/feature-toggle/use-search-from-kabal-api';

let backendPromise: Promise<OppgavelisteBackend> | null = null;

export const getOppgavelisteBackend = (): Promise<OppgavelisteBackend> => {
  backendPromise ??= fetchOppgavelisteBackend();

  return backendPromise;
};

const fetchOppgavelisteBackend = async (): Promise<OppgavelisteBackend> => {
  try {
    const response = await fetch(TOGGLE_URL, { method: 'GET', headers: getHeaders() });

    if (!response.ok) {
      return fallback();
    }

    const toggle: unknown = await response.json();

    return isEnabled(toggle) ? OppgavelisteBackend.KABAL_API : OppgavelisteBackend.KABAL_SEARCH;
  } catch {
    return fallback();
  }
};

// Do not cache failures, so the next request retries the toggle lookup.
const fallback = (): OppgavelisteBackend => {
  backendPromise = null;

  return OppgavelisteBackend.KABAL_SEARCH;
};

const isEnabled = (toggle: unknown): boolean =>
  typeof toggle === 'object' && toggle !== null && 'enabled' in toggle && toggle.enabled === true;
