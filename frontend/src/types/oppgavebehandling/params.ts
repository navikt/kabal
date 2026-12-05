import type { TrygderettenSakType } from '@/functions/is-trygderetten-sak';
import type { INavEmployee } from '@/types/bruker';
import type { SaksTypeEnum, UtfallEnum } from '@/types/kodeverk';
import type {
  BaseSattPåVent,
  FlowState,
  IFullmektig,
  IJournalfoertDokumentId,
  IPart,
  MuFlowState,
} from '@/types/oppgave-common';

export interface IOppgavebehandlingBaseParams {
  oppgaveId: string;
}

export interface IFristParams extends IOppgavebehandlingBaseParams {
  date: string; // LocalDate
}

export interface IMottattKlageinstansParams extends IOppgavebehandlingBaseParams {
  mottattKlageinstans: string; // LocalDate
}

export interface IMottattVedtaksinstansParams extends IOppgavebehandlingBaseParams {
  mottattVedtaksinstans: string; // LocalDate
  typeId: SaksTypeEnum.KLAGE;
}

export interface IOppgavebehandlingUtfallUpdateParams extends IOppgavebehandlingBaseParams {
  utfallId: UtfallEnum | null;
}

export interface IOppgavebehandlingUtfallSetUpdateParams extends IOppgavebehandlingBaseParams {
  extraUtfallIdSet: UtfallEnum[];
}

export interface IOppgavebehandlingRegistreringshjemlerUpdateParams extends IOppgavebehandlingBaseParams {
  hjemmelIdSet: string[];
}

export interface IKjennelseMottattParams extends IOppgavebehandlingBaseParams {
  kjennelseMottatt: string | null; // LocalDate
  typeId: TrygderettenSakType;
}

export interface ISendtTilTrygderettenParams extends IOppgavebehandlingBaseParams {
  sendtTilTrygderetten: string; // LocalDate
  typeId: TrygderettenSakType;
}

export interface IPaaanketVedtaksdatoParams extends IOppgavebehandlingBaseParams {
  paaanketVedtaksdato: string; // LocalDate
}

export interface IForsterketRettParams extends IOppgavebehandlingBaseParams {
  forsterketRett: boolean;
}

export type ICheckDocumentParams = IJournalfoertDokumentId & IOppgavebehandlingBaseParams;

export interface IBatchDocumentParams extends IOppgavebehandlingBaseParams {
  documentIdList: IJournalfoertDokumentId[];
}

export interface ISetMedunderskriverParams extends IOppgavebehandlingBaseParams {
  employee: INavEmployee | null;
}

export interface ISetMuFlowStateParams extends IOppgavebehandlingBaseParams {
  flowState: MuFlowState;
}

export interface ISetRolFlowStateParams extends IOppgavebehandlingBaseParams {
  flowState: FlowState;
}

export interface ISetFullmektigParams extends IOppgavebehandlingBaseParams {
  fullmektig: IFullmektig | null;
}

export interface ISetKlagerParams extends IOppgavebehandlingBaseParams {
  klager: IPart;
}

export interface SetTilbakekrevingParams extends IOppgavebehandlingBaseParams {
  tilbakekreving: boolean;
}

export type IFinishOppgavebehandlingParams =
  | IDefaultFinishOppgavebehandlingParams
  | IFinishOppgavebehandlingOpphevetTRParams
  | IFinishOppgavebehandlingBegjæringOmGjenopptakITRParams;

interface FinishWithUpdateInGosysBase extends Omit<IDefaultFinishOppgavebehandlingParams, 'nyBehandling'> {}
export interface FinishWithUpdateInGosysIgnore extends FinishWithUpdateInGosysBase {
  ignoreGosysOppgave: true;
  gosysOppgaveUpdate: null;
  avsluttGosysOppgave: null;
}

export interface FinishWithUpdateInGosysUpdate extends FinishWithUpdateInGosysBase {
  ignoreGosysOppgave: false;
  gosysOppgaveUpdate: {
    tildeltEnhet: string;
    mappeId: number | null;
    kommentar: string;
  };
  avsluttGosysOppgave: null;
}

export interface FinishWithUpdateInGosysAvslutt extends FinishWithUpdateInGosysBase {
  ignoreGosysOppgave: false;
  gosysOppgaveUpdate: null;
  avsluttGosysOppgave: {
    kommentar: string;
  };
}

export type IFinishWithUpdateInGosys =
  | FinishWithUpdateInGosysIgnore
  | FinishWithUpdateInGosysUpdate
  | FinishWithUpdateInGosysAvslutt;

interface IDefaultFinishOppgavebehandlingParams {
  oppgaveId: string;
  kvalitetsvurderingId: string | null;
  nyBehandling: false;
}

interface IFinishOppgavebehandlingOpphevetTRParams extends Omit<IDefaultFinishOppgavebehandlingParams, 'nyBehandling'> {
  typeId: SaksTypeEnum.ANKE_I_TRYGDERETTEN | SaksTypeEnum.ANKE_I_TRYGDERETTEN_AFTER_2027;
  nyBehandling: boolean;
}

interface IFinishOppgavebehandlingBegjæringOmGjenopptakITRParams
  extends Omit<IDefaultFinishOppgavebehandlingParams, 'nyBehandling'> {
  typeId: SaksTypeEnum.BEGJÆRING_OM_GJENOPPTAK_I_TR | SaksTypeEnum.BEGJÆRING_OM_GJENOPPTAK_I_TR_AFTER_2027;
  nyBehandling: boolean;
}

export interface ISetFeilregistrertParams extends IOppgavebehandlingBaseParams {
  reason: string;
}

export interface ISettPaaVentParams extends IOppgavebehandlingBaseParams {
  sattPaaVent: BaseSattPåVent;
}

export enum ValidationType {
  FINISH = 'fullfoer',
  FEILREGISTRERING = 'feilregistrer',
  NEW_ANKEBEHANDLING = 'nyankebehandling',
  NEW_BEHANDLING_FROM_TR_BEHANDLING = 'nybehandlingfratrygderettbehandling',
}

export interface IValidationParams extends IOppgavebehandlingBaseParams {
  type: ValidationType;
}

export interface ISetRolParams extends IOppgavebehandlingBaseParams {
  employee: INavEmployee | null;
}

export interface ISetInnsendingshjemlerParams extends IOppgavebehandlingBaseParams {
  hjemmelIdList: string[];
}

export interface ISaksnummerHosTrygderettenParams extends IOppgavebehandlingBaseParams {
  trygderettenSaksnummer: string | null;
}
