import {
  KVALITETSVURDERING_ANKE_AFTER_2027_CHECKBOX_GROUP_NAMES,
  KVALITETSVURDERING_ANKE_AFTER_2027_FIELD_NAMES,
} from '@/components/kvalitetsvurdering/anke-after-2027/data';
import {
  KVALITETSVURDERING_ANKE_I_TR_AFTER_2027_CHECKBOX_GROUP_NAMES,
  KVALITETSVURDERING_ANKE_I_TR_AFTER_2027_FIELD_NAMES,
} from '@/components/kvalitetsvurdering/anke-i-tr-after-2027/data';
import { KVALITETSVURDERING_V1_FIELD_NAMES } from '@/components/kvalitetsvurdering/v1/use-field-name';
import {
  KVALITETSVURDERING_V2_CHECKBOX_GROUP_NAMES,
  KVALITETSVURDERING_V2_FIELD_NAMES,
} from '@/components/kvalitetsvurdering/v2/common/use-field-name';
import {
  KVALITETSVURDERING_V3_CHECKBOX_GROUP_NAMES,
  KVALITETSVURDERING_V3_FIELD_NAMES,
} from '@/components/kvalitetsvurdering/v3/common/use-field-name';
import { SaksTypeEnum } from '@/types/kodeverk';

export enum UtvidetBehandlingstidFieldName {
  Behandling = 'behandling',
  ForlengetBehandlingstidDraft = 'forlengetBehandlingstidDraft',
  Behandlingstid = 'behandlingstid',
  DoNotSendLetter = 'doNotSendLetter',
  ReasonNoLetter = 'reasonNoLetter',
  Mottakere = 'mottakere',
  Title = 'title',
  VarselTypeIsOriginal = 'varselTypeIsOriginal',
}
export const UTVIDET_BEHANDLINGSTID_FIELD_NAMES: Record<UtvidetBehandlingstidFieldName, string> = {
  [UtvidetBehandlingstidFieldName.Behandling]: 'Behandling',
  [UtvidetBehandlingstidFieldName.ForlengetBehandlingstidDraft]: 'Forlenget behandlingstid',
  [UtvidetBehandlingstidFieldName.Behandlingstid]: 'Ny/opprinnelig behandlingstid',
  [UtvidetBehandlingstidFieldName.DoNotSendLetter]: 'Endre varslet frist uten å sende brev',
  [UtvidetBehandlingstidFieldName.ReasonNoLetter]: 'Hvordan du har varslet på annen måte',
  [UtvidetBehandlingstidFieldName.Mottakere]: 'Mottakere',
  [UtvidetBehandlingstidFieldName.Title]: 'Tittel',
  [UtvidetBehandlingstidFieldName.VarselTypeIsOriginal]: 'Dette er den opprinnelige varslede fristen',
};

export const DEFAULT_FIELD_NAMES = {
  ...KVALITETSVURDERING_V1_FIELD_NAMES,
  ...KVALITETSVURDERING_V2_FIELD_NAMES,
  ...KVALITETSVURDERING_V3_FIELD_NAMES,
  ...KVALITETSVURDERING_V2_CHECKBOX_GROUP_NAMES,
  ...KVALITETSVURDERING_V3_CHECKBOX_GROUP_NAMES,
  ...KVALITETSVURDERING_ANKE_AFTER_2027_FIELD_NAMES,
  ...KVALITETSVURDERING_ANKE_AFTER_2027_CHECKBOX_GROUP_NAMES,
  ...KVALITETSVURDERING_ANKE_I_TR_AFTER_2027_FIELD_NAMES,
  ...KVALITETSVURDERING_ANKE_I_TR_AFTER_2027_CHECKBOX_GROUP_NAMES,
  ...UTVIDET_BEHANDLINGSTID_FIELD_NAMES,
  vedtaksdokument: 'Vedtaksdokument',
  utfall: 'Utfall/resultat',
  hjemmel: 'Lovhjemmel',
  dokument: 'Dokumenter',
  underArbeid: 'Under arbeid',
  mottattKlageinstans: 'Mottatt klageinstans',
  mottattVedtaksinstans: 'Mottatt vedtaksinstans',
  kjennelseMottatt: 'Kjennelse mottatt',
  sendtTilTrygderetten: 'Sendt til Trygderetten',
  trygderettenSaksnummer: 'Saksnummer hos Trygderetten',
  paaanketVedtaksdato: 'Dato for klagevedtaket som er påanket',
  forsterketRett: 'Forsterket rett',
  inngaaendeKanal: 'Inngående kanal',
  avsender: 'Avsender',
  gosysOppgaveInput: 'Oppgaven fra Gosys er ferdigstilt',
  gosysOppgave: 'Oppgave fra Gosys',
  gosysOppgaveUpdate: 'Oppdatering av oppgave fra Gosys',
  rol: 'Rådgivende overlege',
  medunderskriver: 'Medunderskriver',
  notifications: 'Varsler',
};

const ANKE_I_TRYGDERETTEN_FIELD_NAMES = {
  utfall: 'Utfall/resultat fra Trygderetten',
};

const ANKE_FIELD_NAMES = {
  mottattKlageinstans: 'Anke mottatt dato',
};

const OMGJØRINGSKRAV_FIELD_NAMES = {
  mottattKlageinstans: 'Omgjøringskrav mottatt dato',
};

const ANKE_AFTER_2027_FIELD_NAMES = {
  saksnummerHosTrygderetten: 'Saksnummer hos Trygderetten',
};

const BEGJÆRING_OM_GJENOPPTAK_FIELD_NAMES = ANKE_FIELD_NAMES;
const BEGJÆRING_OM_GJENOPPTAK_I_TR_FIELD_NAMES = ANKE_I_TRYGDERETTEN_FIELD_NAMES;

export const FIELD_NAMES = {
  [SaksTypeEnum.KLAGE]: DEFAULT_FIELD_NAMES,
  [SaksTypeEnum.ANKE]: { ...DEFAULT_FIELD_NAMES, ...ANKE_FIELD_NAMES },
  [SaksTypeEnum.ANKE_I_TRYGDERETTEN]: { ...DEFAULT_FIELD_NAMES, ...ANKE_I_TRYGDERETTEN_FIELD_NAMES },
  [SaksTypeEnum.BEHANDLING_ETTER_TR_OPPHEVET]: DEFAULT_FIELD_NAMES,
  [SaksTypeEnum.OMGJØRINGSKRAV]: { ...DEFAULT_FIELD_NAMES, ...OMGJØRINGSKRAV_FIELD_NAMES },
  [SaksTypeEnum.BEGJÆRING_OM_GJENOPPTAK]: { ...DEFAULT_FIELD_NAMES, ...BEGJÆRING_OM_GJENOPPTAK_FIELD_NAMES },
  [SaksTypeEnum.BEGJÆRING_OM_GJENOPPTAK_AFTER_2027]: { ...DEFAULT_FIELD_NAMES, ...BEGJÆRING_OM_GJENOPPTAK_FIELD_NAMES },
  [SaksTypeEnum.BEGJÆRING_OM_GJENOPPTAK_I_TR]: { ...DEFAULT_FIELD_NAMES, ...BEGJÆRING_OM_GJENOPPTAK_I_TR_FIELD_NAMES },
  [SaksTypeEnum.BEGJÆRING_OM_GJENOPPTAK_I_TR_AFTER_2027]: {
    ...DEFAULT_FIELD_NAMES,
    ...BEGJÆRING_OM_GJENOPPTAK_I_TR_FIELD_NAMES,
  },
  [SaksTypeEnum.ANKE_AFTER_2027]: { ...DEFAULT_FIELD_NAMES, ...ANKE_AFTER_2027_FIELD_NAMES },
  [SaksTypeEnum.ANKE_I_TRYGDERETTEN_AFTER_2027]: {
    ...DEFAULT_FIELD_NAMES,
    ...ANKE_I_TRYGDERETTEN_FIELD_NAMES,
    ...ANKE_AFTER_2027_FIELD_NAMES,
  },
};

export type Field = keyof typeof DEFAULT_FIELD_NAMES;
