import type { TagProps } from '@navikt/ds-react';
import { PartStatusEnum } from '@/types/oppgave-common';

export const PART_STATUS_NAMES: Record<PartStatusEnum, string> = {
  [PartStatusEnum.DEAD]: 'Død',
  [PartStatusEnum.DELETED]: 'Avviklet',
  [PartStatusEnum.EGEN_ANSATT]: 'Egen ansatt',
  [PartStatusEnum.VERGEMAAL]: 'Vergemål',
  [PartStatusEnum.FULLMAKT]: 'Fullmakt',
  [PartStatusEnum.FORTROLIG]: 'Fortrolig',
  [PartStatusEnum.STRENGT_FORTROLIG]: 'Strengt fortrolig',
  [PartStatusEnum.RESERVERT_I_KRR]: 'Reservert i KRR',
  [PartStatusEnum.DELT_ANSVAR]: 'Delt ansvar',
  [PartStatusEnum.FALSK_ID]: 'Falsk identitet',
};

export const PART_STATUS_COLORS: Record<PartStatusEnum, TagProps['data-color']> = {
  [PartStatusEnum.DEAD]: 'danger',
  [PartStatusEnum.DELETED]: 'danger',
  [PartStatusEnum.EGEN_ANSATT]: 'warning',
  [PartStatusEnum.VERGEMAAL]: 'success',
  [PartStatusEnum.FULLMAKT]: 'success',
  [PartStatusEnum.FORTROLIG]: 'info',
  [PartStatusEnum.STRENGT_FORTROLIG]: 'meta-purple',
  [PartStatusEnum.RESERVERT_I_KRR]: 'warning',
  [PartStatusEnum.DELT_ANSVAR]: 'info',
  [PartStatusEnum.FALSK_ID]: 'danger',
};
