import type { INavEmployee } from '@/types/bruker';
import type { IAddress } from '@/types/documents/receivers';
import type { PaaVentReasonEnum, SexEnum } from '@/types/kodeverk';
import type { Language } from '@/types/texts/language';

export interface IJournalfoertDokumentId {
  readonly journalpostId: string;
  readonly dokumentInfoId: string;
}

export interface IVedlegg {
  name: string;
  size: number;
  opplastet: string | null; // LocalDateTime
}

export enum Utsendingskanal {
  SENTRAL_UTSKRIFT = 'SENTRAL_UTSKRIFT',
  SDP = 'SDP',
  NAV_NO = 'NAV_NO',
  LOKAL_UTSKRIFT = 'LOKAL_UTSKRIFT',
  INGEN_DISTRIBUSJON = 'INGEN_DISTRIBUSJON',
  TRYGDERETTEN = 'TRYGDERETTEN',
  DPVT = 'DPVT',
}

export const UTSENDINGSKANAL: Record<Utsendingskanal, string> = {
  [Utsendingskanal.SENTRAL_UTSKRIFT]: 'Sentral utskrift',
  [Utsendingskanal.SDP]: 'Digital Postkasse Innbygger',
  [Utsendingskanal.NAV_NO]: 'Nav.no',
  [Utsendingskanal.LOKAL_UTSKRIFT]: 'Lokal utskrift',
  [Utsendingskanal.INGEN_DISTRIBUSJON]: 'Ingen distribusjon',
  [Utsendingskanal.TRYGDERETTEN]: 'Trygderetten',
  [Utsendingskanal.DPVT]: 'Taushetsbelagt digital post til virksomhet',
};

export interface SearchPersonResponse {
  identifikator: string;
  name: string;
  type: IdType.FNR;
  available: boolean;
  language: Language;
  statusList: IPersonStatus[];
  sex: SexEnum;
  address: IAddress | null;
}

export interface IPartBase {
  id: string;
  name: string | null;
  address: IAddress | null;
}

export enum IdType {
  FNR = 'FNR',
  ORGNR = 'ORGNR',
}

export enum PartStatusEnum {
  DEAD = 'DEAD',
  DELETED = 'DELETED',
  EGEN_ANSATT = 'EGEN_ANSATT',
  VERGEMAAL = 'VERGEMAAL',
  FULLMAKT = 'FULLMAKT',
  FORTROLIG = 'FORTROLIG',
  STRENGT_FORTROLIG = 'STRENGT_FORTROLIG',
  RESERVERT_I_KRR = 'RESERVERT_I_KRR',
  DELT_ANSVAR = 'DELT_ANSVAR',
  FALSK_ID = 'FALSK_ID',
}

export type IPersonStatus =
  | {
      status: PartStatusEnum.DEAD;
      date: string;
    }
  | {
      status: PartStatusEnum.EGEN_ANSATT;
      date: null;
    }
  | {
      status: PartStatusEnum.VERGEMAAL;
      date: null;
    }
  | {
      status: PartStatusEnum.FULLMAKT;
      date: null;
    }
  | {
      status: PartStatusEnum.FORTROLIG;
      date: null;
    }
  | {
      status: PartStatusEnum.STRENGT_FORTROLIG;
      date: null;
    }
  | {
      status: PartStatusEnum.RESERVERT_I_KRR;
      date: null;
    }
  | {
      status: PartStatusEnum.FALSK_ID;
      date: null;
    };

export type IOrganizationStatus =
  | {
      status: PartStatusEnum.DELETED;
      date: string;
    }
  | {
      status: PartStatusEnum.DELT_ANSVAR;
      date: null;
    };

export interface IPersonPart extends IPartBase {
  identifikator: string;
  type: IdType.FNR;
  statusList: IPersonStatus[];
}

export interface IOrganizationPart extends IPartBase {
  identifikator: string;
  type: IdType.ORGNR;
  statusList: IOrganizationStatus[];
}

export interface IPersonFullmektig extends IPartBase {
  identifikator: string | null;
  type: IdType.FNR | null;
  statusList: IPersonStatus[] | null;
}

export interface IOrganizationFullmektig extends IPartBase {
  identifikator: string | null;
  type: IdType.ORGNR | null;
  statusList: IOrganizationStatus[] | null;
}

export type IdentifikatorPart = IPersonPart | IOrganizationPart;
export type IPart = IdentifikatorPart | IFullmektig;
export type IFullmektig = IPersonFullmektig | IOrganizationFullmektig;

export interface ISakenGjelder extends IPersonPart {
  sex: SexEnum;
  language: Language;
  protectedFamilyMembers: FamilyMember[];
}

export type BeskyttetStatus = PartStatusEnum.FORTROLIG | PartStatusEnum.STRENGT_FORTROLIG | PartStatusEnum.EGEN_ANSATT;

export type IFamilyMemberStatus = Extract<IPersonStatus, { status: BeskyttetStatus }>;

export interface FamilyMember {
  identifikator: string;
  name: string;
  sex: SexEnum;
  statusList: IFamilyMemberStatus[];
}

type Reason =
  | {
      reasonId: PaaVentReasonEnum.ANNET;
      reason: string;
    }
  | {
      reasonId: Exclude<PaaVentReasonEnum, PaaVentReasonEnum.ANNET>;
      reason: null;
    };

export type BaseSattPåVent = Reason & {
  to: string; // LocalDate
};

export type ISattPåVent = BaseSattPåVent & {
  from: string; // LocalDate;
};

export enum FlowState {
  NOT_SENT = 'NOT_SENT',
  SENT = 'SENT',
  RETURNED = 'RETURNED', // TODO: Remove when this is no longer used
}

export enum ReviewFlowState {
  APPROVED = 'RETURNED_APPROVED',
  REJECTED = 'RETURNED_NOT_APPROVED',
}

export type MuFlowState = FlowState | ReviewFlowState;

interface IReturnedRol {
  employee: INavEmployee;
  flowState: FlowState.RETURNED;
  returnertDate: string; // LocalDateTime
}

interface ISentRol {
  employee: INavEmployee;
  flowState: FlowState.SENT;
  returnertDate: null; // LocalDateTime
}

interface INotSentRol {
  employee: INavEmployee | null;
  flowState: FlowState.NOT_SENT;
  returnertDate: null;
}

interface IReturnedMu {
  employee: INavEmployee;
  flowState: FlowState.RETURNED | ReviewFlowState.REJECTED | ReviewFlowState.APPROVED;
  returnertDate: string; // LocalDateTime
}

interface ISentMu {
  employee: INavEmployee;
  flowState: FlowState.SENT;
  returnertDate: null; // LocalDateTime
}

interface INotSentMu {
  employee: INavEmployee | null;
  flowState: FlowState.NOT_SENT;
  returnertDate: null;
}

export type IRol = IReturnedRol | ISentRol | INotSentRol;
export type IMedunderskriver = IReturnedMu | ISentMu | INotSentMu;
