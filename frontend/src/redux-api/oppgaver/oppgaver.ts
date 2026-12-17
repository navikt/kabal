import type { BaseQueryFn, FetchArgs, FetchBaseQueryError, FetchBaseQueryMeta } from '@reduxjs/toolkit/query';
import { createApi } from '@reduxjs/toolkit/query/react';
import { API_BASE_QUERY } from '@/redux-api/common';
import {
  getOppgavelisteBackend,
  OPPGAVELISTE_BACKEND_PREFIX,
  type OppgavelisteBackendPrefixes,
} from '@/redux-api/oppgaver/oppgaveliste-backend';
import { ListTagTypes } from '@/redux-api/tag-types';

type OppgaverExtraOptions = Parameters<typeof API_BASE_QUERY>[2] & {
  /**
   * Prefix the URL with the backend selected by the feature toggle, kabal-search or kabal-api.
   * `true` uses the default prefixes. Pass custom prefixes for endpoints where the paths differ between the backends.
   */
  oppgavelisteBackend?: boolean | OppgavelisteBackendPrefixes;
};

const OPPGAVER_BASE_QUERY: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError,
  OppgaverExtraOptions,
  FetchBaseQueryMeta
> = async (args, api, extraOptions) => {
  const prefixes = getPrefixes(extraOptions?.oppgavelisteBackend);

  if (prefixes === null) {
    return API_BASE_QUERY(args, api, extraOptions);
  }

  const backend = await getOppgavelisteBackend();

  return API_BASE_QUERY(withPrefix(args, prefixes[backend]), api, extraOptions);
};

const getPrefixes = (option: OppgaverExtraOptions['oppgavelisteBackend']): OppgavelisteBackendPrefixes | null => {
  if (option === undefined || option === false) {
    return null;
  }

  return option === true ? OPPGAVELISTE_BACKEND_PREFIX : option;
};

const withPrefix = (args: string | FetchArgs, prefix: string): string | FetchArgs =>
  typeof args === 'string' ? `${prefix}${args}` : { ...args, url: `${prefix}${args.url}` };

export enum OppgaveListTagTypes {
  MINE_UFERDIGE = 'mine-uferdige',
  MINE_FERDIGE = 'mine-ferdige',
  MINE_VENTENDE = 'mine-ventende',
  LEDIGE = 'ledige',
  ENHETENS_UFERDIGE = 'enhetens-uferdige',
  ENHETENS_VENTENDE = 'enhetens-ventende',
  PERSON_AND_OPPGAVER = 'person-and-oppgaver',
  ROL_LEDIGE = 'rol-ledige',
  ROL_UFERDIGE = 'rol-uferdige',
  ROL_FERDIGE = 'rol-ferdige',
  KROLS_UFERDIGE = 'krols-uferdige',
  KROLS_FERDIGE = 'krols-ferdige',
  KROLS_VENTENDE = 'krols-ventende',
  TR_TILDELTE = 'tr-tildelte',
  TR_LEDIGE = 'tr-ledige',
  TR_VENTENDE = 'tr-ventende',
  LEDIGE_ANKER_AFTER_2027 = 'ledige-anker-after-2027',
  ANKETEAM_LEDIGE = 'anketeam-ledige',
  ANKETEAM_TILDELTE = 'anketeam-tildelte',
  ANKETEAM_VENTENDE = 'anketeam-paa-vent',
}

export const OPPGAVELIST_TAG_TYPES = Object.values(OppgaveListTagTypes);

export enum OppgaveData {
  OPPGAVE_DATA = 'oppgave-data',
}

export enum DokumenterListTagTypes {
  DOKUMENTER = 'dokumenter',
  TILKNYTTEDEDOKUMENTER = 'tilknyttedeDokumenter',
}

export enum OppgaveTagTypes {
  OPPGAVEBEHANDLING = 'oppgavebehandling',
}

export enum BehandlingsdialogTagTypes {
  POTENTIAL_MU = 'potential-mu',
  POTENTIAL_ROL = 'potential-rol',
}

export const BEHANDLINGSDIALOG_TAG_TYPES = Object.values(BehandlingsdialogTagTypes);
export const OPPGAVE_LIST_TAG_TYPES = Object.values(OppgaveListTagTypes);

export const oppgaverApi = createApi({
  reducerPath: 'oppgaverApi',
  baseQuery: OPPGAVER_BASE_QUERY,
  tagTypes: [
    ...Object.values(ListTagTypes),
    ...Object.values(OppgaveTagTypes),
    ...Object.values(DokumenterListTagTypes),
    ...OPPGAVE_LIST_TAG_TYPES,
    ...Object.values(OppgaveData),
    ...BEHANDLINGSDIALOG_TAG_TYPES,
  ],
  endpoints: () => ({}),
});
