import { IS_2027_OR_LATER } from '@/components/date-picker/constants';
import { ENVIRONMENT } from '@/environment';
import { SEARCH_OPPGAVER_BACKEND_PREFIX } from '@/redux-api/oppgaver/oppgaveliste-backend';
import { OppgaveListTagTypes, oppgaverApi } from '@/redux-api/oppgaver/oppgaver';
import { SaksTypeEnum } from '@/types/kodeverk';
import type { SearchPersonResponse } from '@/types/oppgave-common';
import type {
  ApiResponse,
  CommonOppgaverParams,
  EnhetensOppgaverParams,
  IMedunderskrivere,
  IOppgaverResponse,
  IRolList,
  ISaksbehandlere,
  RelevantOppgaverResponse,
  UtgaatteApiResponse,
} from '@/types/oppgaver';

const DEFAULT_LEDIGE_ANKER_TYPER: SaksTypeEnum[] = [
  SaksTypeEnum.ANKE,
  SaksTypeEnum.ANKE_AFTER_2027,
  SaksTypeEnum.BEGJÆRING_OM_GJENOPPTAK,
  SaksTypeEnum.BEGJÆRING_OM_GJENOPPTAK_AFTER_2027,
];

const DEFAULT_LEDIGE_OPPGAVER_TYPER: SaksTypeEnum[] = IS_2027_OR_LATER
  ? [SaksTypeEnum.KLAGE, SaksTypeEnum.OMGJØRINGSKRAV]
  : [SaksTypeEnum.KLAGE, SaksTypeEnum.OMGJØRINGSKRAV, SaksTypeEnum.ANKE, SaksTypeEnum.BEGJÆRING_OM_GJENOPPTAK];

const oppgaverQuerySlice = oppgaverApi.injectEndpoints({
  overrideExisting: ENVIRONMENT.isLocal,
  endpoints: (builder) => ({
    getMineFerdigstilteOppgaver: builder.query<ApiResponse, CommonOppgaverParams>({
      query: (params) => ({ url: '/kabal-api/oppgaver/ferdigstilte', params }),
      providesTags: [OppgaveListTagTypes.MINE_FERDIGE],
    }),
    getMineUferdigeOppgaver: builder.query<ApiResponse, CommonOppgaverParams>({
      query: (params) => ({ url: '/oppgaver/uferdige', params }),
      providesTags: [OppgaveListTagTypes.MINE_UFERDIGE],
      extraOptions: { oppgavelisteBackend: true },
    }),
    getMineVentendeOppgaver: builder.query<ApiResponse, CommonOppgaverParams>({
      query: (params) => ({ url: '/oppgaver/paavent', params }),
      providesTags: [OppgaveListTagTypes.MINE_VENTENDE],
      extraOptions: { oppgavelisteBackend: true },
    }),
    getLedigeOppgaver: builder.query<ApiResponse, CommonOppgaverParams>({
      query: ({ typer = [], ...params }) => ({
        url: '/oppgaver/ledige',
        params: { ...params, typer: typer.length === 0 ? DEFAULT_LEDIGE_OPPGAVER_TYPER : typer },
      }),
      providesTags: [OppgaveListTagTypes.LEDIGE],
      extraOptions: { oppgavelisteBackend: true },
    }),
    getEnhetensUferdigeOppgaver: builder.query<ApiResponse, EnhetensOppgaverParams>({
      query: ({ enhetId, ...params }) => ({ url: `/enhet/${enhetId}/oppgaver/tildelte/uferdige`, params }),
      providesTags: [OppgaveListTagTypes.ENHETENS_UFERDIGE],
      extraOptions: { oppgavelisteBackend: true },
    }),
    getEnhetensVentendeOppgaver: builder.query<ApiResponse, EnhetensOppgaverParams>({
      query: ({ enhetId, ...params }) => ({ url: `/enhet/${enhetId}/oppgaver/tildelte/paavent`, params }),
      providesTags: [OppgaveListTagTypes.ENHETENS_VENTENDE],
      extraOptions: { oppgavelisteBackend: true },
    }),
    getLedigeAnkerAfter2027: builder.query<ApiResponse, CommonOppgaverParams>({
      query: ({ typer = [], ...params }) => ({
        url: '/oppgaver/ledige',
        params: { ...params, typer: typer.length === 0 ? DEFAULT_LEDIGE_ANKER_TYPER : typer },
      }),
      providesTags: [OppgaveListTagTypes.LEDIGE_ANKER_AFTER_2027],
      extraOptions: { oppgavelisteBackend: true },
    }),
    getAntallLedigeAnkerAfter2027MedUtgaatteFrister: builder.query<UtgaatteApiResponse, CommonOppgaverParams>({
      query: ({ typer = [], ...params }) => ({
        url: '/antalloppgavermedutgaattefrister',
        params: { ...params, typer: typer.length === 0 ? DEFAULT_LEDIGE_ANKER_TYPER : typer },
      }),
      extraOptions: { oppgavelisteBackend: true },
    }),
    getAntallLedigeOppgaverMedUtgaatteFrister: builder.query<UtgaatteApiResponse, CommonOppgaverParams>({
      query: ({ typer = [], ...params }) => ({
        url: '/antalloppgavermedutgaattefrister',
        params: { ...params, typer: typer.length === 0 ? DEFAULT_LEDIGE_OPPGAVER_TYPER : typer },
      }),
      extraOptions: { oppgavelisteBackend: true },
    }),
    searchOppgaverByFnr: builder.query<IOppgaverResponse, string>({
      query: (query) => ({
        url: '/oppgaver',
        method: 'POST', // Søk POST for å ikke sende fnr inn i URLen, som blir logget.
        body: { query },
      }),
      extraOptions: { oppgavelisteBackend: SEARCH_OPPGAVER_BACKEND_PREFIX },
    }),
    searchPersonByFnr: builder.query<SearchPersonResponse, string>({
      query: (identifikator) => ({
        url: '/kabal-api/searchperson',
        method: 'POST', // Søk POST for å ikke sende fnr inn i URLen, som blir logget.
        body: { identifikator },
      }),
    }),
    searchOppgaverBySaksnummer: builder.query<IOppgaverResponse, string>({
      query: (saksnummer) => ({ url: '/kabal-api/search/saksnummer', params: { saksnummer } }),
    }),
    getSaksbehandlereInEnhet: builder.query<ISaksbehandlere, string>({
      query: (enhet) => `/enheter/${enhet}/saksbehandlere`,
      extraOptions: { oppgavelisteBackend: true },
    }),
    getMedunderskrivereForEnhet: builder.query<IMedunderskrivere, string>({
      query: (enhet) => `/enheter/${enhet}/medunderskrivere`,
      extraOptions: { oppgavelisteBackend: true },
    }),
    getRolsInEnhet: builder.query<IRolList, void>({
      query: () => '/rol-list',
      extraOptions: { oppgavelisteBackend: true },
    }),
    getLedigeRolOppgaver: builder.query<ApiResponse, CommonOppgaverParams>({
      query: (params) => ({ url: '/roloppgaver/ledige', params }),
      providesTags: [OppgaveListTagTypes.ROL_LEDIGE],
      extraOptions: { oppgavelisteBackend: true },
    }),
    getUferdigeRolOppgaver: builder.query<ApiResponse, CommonOppgaverParams>({
      query: (params) => ({ url: '/roloppgaver/uferdige', params }),
      providesTags: [OppgaveListTagTypes.ROL_UFERDIGE],
      extraOptions: { oppgavelisteBackend: true },
    }),
    getReturnerteRolOppgaver: builder.query<ApiResponse, CommonOppgaverParams>({
      query: (params) => ({ url: '/roloppgaver/returnerte', params }),
      providesTags: [OppgaveListTagTypes.ROL_FERDIGE],
      extraOptions: { oppgavelisteBackend: true },
    }),
    getRolReturnerteOppgaver: builder.query<ApiResponse, CommonOppgaverParams>({
      query: (params) => ({ url: '/kroloppgaver/tildelte/returnerte', params }),
      providesTags: [OppgaveListTagTypes.KROLS_FERDIGE],
      extraOptions: { oppgavelisteBackend: true },
    }),
    getRolUferdigeOppgaver: builder.query<ApiResponse, CommonOppgaverParams>({
      query: (params) => ({ url: '/kroloppgaver/tildelte/uferdige', params }),
      providesTags: [OppgaveListTagTypes.KROLS_UFERDIGE],
      extraOptions: { oppgavelisteBackend: true },
    }),
    getRelevantOppgaver: builder.query<RelevantOppgaverResponse, string>({
      query: (oppgaveId) => `/kabal-api/behandlinger/${oppgaveId}/relevant`,
    }),
    getTildelteOppgaverITR: builder.query<ApiResponse, CommonOppgaverParams>({
      query: (params) => ({ url: '/oppgaver-i-tr/tildelte', params }),
      providesTags: [OppgaveListTagTypes.TR_TILDELTE],
      extraOptions: { oppgavelisteBackend: true },
    }),
    getLedigeOppgaverITR: builder.query<ApiResponse, CommonOppgaverParams>({
      query: (params) => ({ url: '/oppgaver-i-tr/ledige', params }),
      providesTags: [OppgaveListTagTypes.TR_LEDIGE],
      extraOptions: { oppgavelisteBackend: true },
    }),
    getVentendeOppgaverITR: builder.query<ApiResponse, CommonOppgaverParams>({
      query: (params) => ({ url: '/oppgaver-i-tr/paa-vent', params }),
      providesTags: [OppgaveListTagTypes.TR_VENTENDE],
      extraOptions: { oppgavelisteBackend: true },
    }),
    getAnketeamLedigeOppgaver: builder.query<ApiResponse, CommonOppgaverParams>({
      query: (params) => ({
        url: '/anketeam/oppgaver/ledige',
        params: { ...params },
      }),
      providesTags: [OppgaveListTagTypes.ANKETEAM_LEDIGE],
      extraOptions: { oppgavelisteBackend: true },
    }),
    getAnketeamTildelteOppgaver: builder.query<ApiResponse, CommonOppgaverParams>({
      query: (params) => ({ url: '/anketeam/oppgaver/tildelte/uferdige', params }),
      providesTags: [OppgaveListTagTypes.ANKETEAM_TILDELTE],
      extraOptions: { oppgavelisteBackend: true },
    }),
    getAnketeamVentendeOppgaver: builder.query<ApiResponse, CommonOppgaverParams>({
      query: (params) => ({ url: '/anketeam/oppgaver/tildelte/paavent', params }),
      providesTags: [OppgaveListTagTypes.ANKETEAM_VENTENDE],
      extraOptions: { oppgavelisteBackend: true },
    }),
  }),
});

export const {
  useGetEnhetensUferdigeOppgaverQuery,
  useGetEnhetensVentendeOppgaverQuery,
  useGetMineFerdigstilteOppgaverQuery,
  useGetMineUferdigeOppgaverQuery,
  useGetMineVentendeOppgaverQuery,
  useGetLedigeOppgaverQuery,
  useGetAntallLedigeOppgaverMedUtgaatteFristerQuery,
  useSearchOppgaverByFnrQuery,
  useLazySearchOppgaverBySaksnummerQuery,
  useGetSaksbehandlereInEnhetQuery,
  useSearchPersonByFnrQuery,
  useLazySearchPersonByFnrQuery,
  useLazySearchOppgaverByFnrQuery,
  useGetReturnerteRolOppgaverQuery,
  useGetLedigeRolOppgaverQuery,
  useGetUferdigeRolOppgaverQuery,
  useGetMedunderskrivereForEnhetQuery,
  useGetRolReturnerteOppgaverQuery,
  useGetRolUferdigeOppgaverQuery,
  useGetRolsInEnhetQuery,
  useGetRelevantOppgaverQuery,
  useGetTildelteOppgaverITRQuery,
  useGetLedigeOppgaverITRQuery,
  useGetVentendeOppgaverITRQuery,
  useGetLedigeAnkerAfter2027Query,
  useGetAntallLedigeAnkerAfter2027MedUtgaatteFristerQuery,
  useGetAnketeamLedigeOppgaverQuery,
  useGetAnketeamTildelteOppgaverQuery,
  useGetAnketeamVentendeOppgaverQuery,
} = oppgaverQuerySlice;
