import { SaksTypeEnum } from '@/types/kodeverk';

const ORDER: SaksTypeEnum[] = [
  SaksTypeEnum.KLAGE,
  SaksTypeEnum.OMGJØRINGSKRAV,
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

export const sortSakstype = (a: SaksTypeEnum, b: SaksTypeEnum): number => getSakstypeOrder(a) - getSakstypeOrder(b);

const getSakstypeOrder = (sakstype: SaksTypeEnum): number => {
  const index = ORDER.indexOf(sakstype);

  return index === -1 ? ORDER.length : index;
};
