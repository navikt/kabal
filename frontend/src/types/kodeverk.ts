export enum SexEnum {
  MALE = 'MANN',
  FEMALE = 'KVINNE',
  UNKNOWN = 'UKJENT',
}

export enum SaksTypeEnum {
  KLAGE = '1',
  ANKE = '2',
  ANKE_I_TRYGDERETTEN = '3',
  BEHANDLING_ETTER_TR_OPPHEVET = '4',
  OMGJØRINGSKRAV = '5',
  BEGJÆRING_OM_GJENOPPTAK = '6',
  BEGJÆRING_OM_GJENOPPTAK_I_TR = '7',
  ANKE_AFTER_2027 = '8',
  ANKE_I_TRYGDERETTEN_AFTER_2027 = '9',
  BEGJÆRING_OM_GJENOPPTAK_AFTER_2027 = '10',
  BEGJÆRING_OM_GJENOPPTAK_I_TR_AFTER_2027 = '11',
}

export const SAKS_TYPE_ENUM_VALUES = Object.values(SaksTypeEnum);

export const isSaksTypeEnum = (value: string): value is SaksTypeEnum =>
  SAKS_TYPE_ENUM_VALUES.includes(value as SaksTypeEnum);

export enum UtfallEnum {
  TRUKKET = '1',
  RETUR = '2',
  OPPHEVET = '3',
  MEDHOLD = '4',
  DELVIS_MEDHOLD = '5',
  STADFESTELSE = '6',
  UGUNST = '7',
  AVVIST = '8',
  INNSTILLING_STADFESTELSE = '9',
  INNSTILLING_AVVIST = '10',
  HEVET = '11',
  HENVIST = '12',
  MEDHOLD_ETTER_FORVALTNINGSLOVEN_35 = '13',
  BESLUTNING_OM_IKKE_Å_OMGJØRE = '14',
  STADFESTET_MED_EN_ANNEN_BEGRUNNELSE = '15',
  HENLAGT = '16',
  INNSTILLING_GJENOPPTAS = '17',
  INNSTILLING_IKKE_GJENOPPTAS = '18',
  GJENOPPTATT_DELVIS_ELLER_FULLT_MEDHOLD = '19',
  GJENOPPTATT_OPPHEVET = '20',
  GJENOPPTATT_STADFESTET = '21',
  IKKE_GJENOPPTATT = '22',
}

export enum Brevmottakertype {
  KLAGER = '1',
  SAKEN_GJELDER = '2',
  PROSESSFULLMEKTIG = '3',
}

export interface IKodeverkSimpleValue<T extends string = string> {
  id: T;
  navn: string;
}

export interface IKodeverkValue<T extends string = string> extends IKodeverkSimpleValue<T> {
  beskrivelse: string;
}

export interface ILovKildeToRegistreringshjemler {
  lovkilde: IKodeverkValue;
  registreringshjemler: IKodeverkSimpleValue[];
}

export interface IYtelseInnsendingshjemmel extends IKodeverkValue {
  utfases: boolean;
}

export interface IYtelse extends IKodeverkSimpleValue {
  lovKildeToRegistreringshjemler: ILovKildeToRegistreringshjemler[];
  innsendingshjemler: IYtelseInnsendingshjemmel[];
}

interface IKabalLovKildeToRegistreringshjemler extends IKodeverkValue {
  registreringshjemler: IKodeverkSimpleValue[];
}

export interface IKabalYtelse extends IKodeverkSimpleValue {
  lovKildeToRegistreringshjemler: IKabalLovKildeToRegistreringshjemler[];
}

export interface IInnsendingshjemmel extends IKodeverkValue {
  deprecated: boolean;
}

export interface IKlageenhet extends IKodeverkSimpleValue {
  ytelser: IKodeverkSimpleValue[];
}

export interface ISakstyperToUtfall extends IKodeverkSimpleValue<SaksTypeEnum> {
  utfall: IKodeverkSimpleValue<UtfallEnum>[];
}

export enum PaaVentReasonEnum {
  VENTER_PAA_TILSVAR = '1',
  VENTER_PAA_DOKUMENTASJON = '2',
  VENTER_PAA_AVKLARING_OM_DOEDSBO = '3',
  SATT_I_BERO = '4',
  ANNET_TIL_FORELEGGELSE = '6',
  VENTER_PAA_UTFYLLENDE_KLAGE = '7',
  VENTER_PAA_UTFYLLENDE_ANKE = '8',
  VENTER_PAA_AVGJOERELSE_OM_SOEKSMAAL_GJENOPPTAKSBEGJAERING = '9',
  BEDT_TRYGDERETTEN_OM_UTSATT_FRIST = '10',

  ANNET = '5',
}

export interface SakstypeToPåVentReason extends IKodeverkSimpleValue<SaksTypeEnum> {
  sattPaaVentReasons: IKodeverkValue<PaaVentReasonEnum>[];
}

export const isAnkeTypeAfter2027 = (typeId: SaksTypeEnum): boolean =>
  typeId === SaksTypeEnum.ANKE_AFTER_2027 || typeId === SaksTypeEnum.ANKE_I_TRYGDERETTEN_AFTER_2027;

export const ANKETEAM_SAKSTYPER = [
  SaksTypeEnum.ANKE_AFTER_2027,
  SaksTypeEnum.ANKE,
  SaksTypeEnum.BEGJÆRING_OM_GJENOPPTAK_AFTER_2027,
  SaksTypeEnum.BEGJÆRING_OM_GJENOPPTAK,
  SaksTypeEnum.BEHANDLING_ETTER_TR_OPPHEVET,
  SaksTypeEnum.ANKE_I_TRYGDERETTEN_AFTER_2027,
  SaksTypeEnum.ANKE_I_TRYGDERETTEN,
  SaksTypeEnum.BEGJÆRING_OM_GJENOPPTAK_I_TR_AFTER_2027,
  SaksTypeEnum.BEGJÆRING_OM_GJENOPPTAK_I_TR,
];

export const isAnketeamSakstype = (typeId: SaksTypeEnum): boolean => ANKETEAM_SAKSTYPER.includes(typeId);
