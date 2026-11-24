import type { INavEmployee } from '@/types/bruker';
import type { SaksTypeEnum, UtfallEnum } from '@/types/kodeverk';
import type {
  IFullmektig,
  IMedunderskriver,
  IPart,
  IRol,
  ISakenGjelder,
  ISattPåVent,
  IVedlegg,
} from '@/types/oppgave-common';

type UUID = string;

export enum KvalitetsvurderingVersion {
  V1 = 1,
  V2 = 2,
  V3 = 3,
}

export enum GosysStatus {
  AAPNET = 'AAPNET',
  OPPRETTET = 'OPPRETTET',
  UNDER_BEHANDLING = 'UNDER_BEHANDLING',
  FERDIGSTILT = 'FERDIGSTILT',
  FEILREGISTRERT = 'FEILREGISTRERT',
}

interface BaseGosysOppgave {
  id: number;
  tildeltEnhetsnr: string;
  endretAvEnhetsnr: string | null;
  endretAv: INavEmployee | null;
  endretTidspunkt: string | null; // LocalDateTime
  opprettetAv: INavEmployee | null;
  opprettetTidspunkt: string | null; // LocalDateTime
  beskrivelse: string | null;
  temaId: string;
  gjelder: string | null;
  oppgavetype: string | null;
  fristFerdigstillelse: string | null; // LocalDate
  ferdigstiltTidspunkt: string | null; // LocalDateTime
  status: GosysStatus;
  editable: boolean;
  opprettetAvEnhet: Enhet | null;
  mappe: {
    id: number;
    navn: string;
  };
}

export interface BehandlingGosysOppgave extends BaseGosysOppgave {
  alreadyUsedBy: string;
}

export interface ListGosysOppgave extends BaseGosysOppgave {
  alreadyUsedBy: string | null;
}

export interface Enhet {
  enhetsnr: string;
  navn: string;
}

enum Tiltakstype {
  FYUS = 'FYUS',
  TFUS = 'TFUS',
  FTUS = 'FTUS',
  DIUS = 'DIUS',
  TOAN = 'TOAN',
}

export interface ISikkerhetstiltak {
  beskrivelse: string;
  /** Date */
  gyldigFraOgMed: string;
  /** Date */
  gyldigTilOgMed: string;
  tiltakstype: Tiltakstype;
}

export interface IOppgavebehandlingBase {
  /** DateTime */
  avsluttetAvSaksbehandlerDate: string | null;
  /** DateTime */
  created: string;
  /** DateTime */
  datoSendtMedunderskriver: string | null;
  eoes: string | null;
  fraNAVEnhet: string | null;
  fraNAVEnhetNavn: string | null;
  fraSaksbehandlerident: string | null;
  /** Date */
  frist: string | null;
  /** Date */
  varsletFrist: string | null;
  hjemmelIdList: string[];
  id: string;
  internVurdering: string;
  isAvsluttetAvSaksbehandler: boolean;
  klager: IPart;
  kommentarFraVedtaksinstans: string | null;
  gosysOppgaveId: number | null;
  medunderskriver: IMedunderskriver;
  /** DateTime */
  modified: string;
  /** Date */
  mottattVedtaksinstans: string | null;
  /** Date */
  mottattKlageinstans: string | null;
  /** Date */
  paaanketVedtaksdato: string | null;
  forsterketRett: boolean | null;
  previousSaksbehandler: INavEmployee | null;
  prosessfullmektig: IFullmektig | null;
  raadfoertMedLege: string | null;
  resultat: Resultat;
  rol: IRol;
  sakenGjelder: ISakenGjelder;
  sattPaaVent: ISattPåVent | null;
  sendTilbakemelding: boolean | null;
  fullmakt: boolean;
  temaId: string;
  tilbakemelding: string | null;
  /** Date */
  tildelt: string | null;
  saksbehandler: INavEmployee | null;
  ytelseId: string;
  feilregistrering: IFeilregistrering | null;
  fagsystemId: string;
  saksnummer: string;
  /** Saksnummer from Arena. */
  arenaSaksnummer: string | null;
  tilbakekreving: boolean;
  timesPreviouslyExtended: number;
  sikkerhetstiltak: ISikkerhetstiltak | null;
  readonly tilknyttedeDokumenter: TilknyttetDokument[];
  requiresGosysOppgave: boolean;
}

export interface KvalitetsvurderingReference {
  id: UUID;
  version: KvalitetsvurderingVersion;
}

export interface TilknyttetDokument {
  readonly journalpostId: string;
  readonly dokumentInfoId: string;
}

export interface WithKakaKvalitetsvurdering {
  kvalitetsvurderingReference: KvalitetsvurderingReference;
}

export interface WithKantKvalitetsvurdering {
  kantReference: UUID | null;
}

export interface IKlagebehandling extends IOppgavebehandlingBase, WithKakaKvalitetsvurdering {
  typeId: SaksTypeEnum.KLAGE;
}

interface IKakaAnkebehandling extends IOppgavebehandlingBase, WithKakaKvalitetsvurdering {
  typeId: SaksTypeEnum.ANKE;
}

interface IKantAnkebehandling extends IOppgavebehandlingBase, WithKantKvalitetsvurdering {
  typeId: SaksTypeEnum.ANKE;
}

export interface IAnkeAfter2027Behandling extends IOppgavebehandlingBase, WithKantKvalitetsvurdering {
  typeId: SaksTypeEnum.ANKE_AFTER_2027;
  trygderettenSaksnummer: string | null;
}

export interface ITrygderettsankebehandling extends IOppgavebehandlingBase, WithKantKvalitetsvurdering {
  typeId: SaksTypeEnum.ANKE_I_TRYGDERETTEN;
  kjennelseMottatt: string | null; // LocalDate
  sendtTilTrygderetten: string | null; // LocalDate
  trygderettenSaksnummer: string | null;
}

export interface IAnkeITRAfter2027Behandling
  extends Omit<ITrygderettsankebehandling, 'typeId'>,
    WithKantKvalitetsvurdering {
  typeId: SaksTypeEnum.ANKE_I_TRYGDERETTEN_AFTER_2027;
  trygderettenSaksnummer: string | null;
}

export interface IBehandlingEtterTryderettenOpphevet extends IOppgavebehandlingBase {
  typeId: SaksTypeEnum.BEHANDLING_ETTER_TR_OPPHEVET;
  kjennelseMottatt: string | null;
}

export interface IOmgjøringskravbehandling extends IOppgavebehandlingBase {
  typeId: SaksTypeEnum.OMGJØRINGSKRAV;
}

export interface IBegjæringOmGjenopptakBehandling extends IOppgavebehandlingBase {
  typeId: SaksTypeEnum.BEGJÆRING_OM_GJENOPPTAK;
}

export interface IBegjæringOmGjenopptakITRBehandling extends IOppgavebehandlingBase {
  kjennelseMottatt: string | null; // LocalDate
  sendtTilTrygderetten: string | null; // LocalDate
  typeId: SaksTypeEnum.BEGJÆRING_OM_GJENOPPTAK_I_TR;
  trygderettenSaksnummer: string | null;
}

export interface IBegjæringOmGjenopptakITRAfter2027Behandling extends IOppgavebehandlingBase {
  typeId: SaksTypeEnum.BEGJÆRING_OM_GJENOPPTAK_I_TR_AFTER_2027;
  kjennelseMottatt: string | null; // LocalDate
  sendtTilTrygderetten: string | null; // LocalDate
  trygderettenSaksnummer: string | null;
}

export interface IBegjæringOmGjenopptakAfter2027Behandling extends IOppgavebehandlingBase {
  typeId: SaksTypeEnum.BEGJÆRING_OM_GJENOPPTAK_AFTER_2027;
  trygderettenSaksnummer: string | null;
}

export type KantBehandling =
  | IAnkeAfter2027Behandling
  | IAnkeITRAfter2027Behandling
  | ITrygderettsankebehandling
  | IKantAnkebehandling;

export type KakaBehandling = IKlagebehandling | IKakaAnkebehandling;

export type IOppgavebehandling =
  | IKlagebehandling
  | IKakaAnkebehandling
  | IKantAnkebehandling
  | ITrygderettsankebehandling
  | IBehandlingEtterTryderettenOpphevet
  | IOmgjøringskravbehandling
  | IBegjæringOmGjenopptakBehandling
  | IBegjæringOmGjenopptakITRBehandling
  | IAnkeAfter2027Behandling
  | IAnkeITRAfter2027Behandling
  | IBegjæringOmGjenopptakAfter2027Behandling
  | IBegjæringOmGjenopptakITRAfter2027Behandling;

interface Resultat {
  file: IVedlegg | null;
  hjemmelIdSet: string[];
  id: string;
  utfallId: UtfallEnum | null;
  extraUtfallIdSet: UtfallEnum[];
}

export interface IFeilregistrering {
  registered: string;
  reason: string;
  fagsystemId: string;
  feilregistrertAv: INavEmployee;
}
