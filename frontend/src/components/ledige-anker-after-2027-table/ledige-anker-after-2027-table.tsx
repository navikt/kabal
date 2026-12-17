import { BodyShort } from '@navikt/ds-react';
import { skipToken } from '@reduxjs/toolkit/query';
import { OppgaveTable } from '@/components/common-table-components/oppgave-table/oppgave-table';
import { useOppgaveTableState } from '@/components/common-table-components/oppgave-table/state/state';
import { OppgaveTableKey } from '@/components/common-table-components/oppgave-table/types';
import { ColumnKeyEnum } from '@/components/common-table-components/types';
import { IS_2027_OR_LATER } from '@/components/date-picker/constants';
import { SectionWithHeading } from '@/components/section-with-heading/section-with-heading';
import { OppgaveTableRowsPerPage } from '@/hooks/settings/use-setting';
import { useHasRole } from '@/hooks/use-has-role';
import { useTimingMeasurement } from '@/hooks/use-timing-measurement';
import { useGetSettingsQuery } from '@/redux-api/bruker';
import {
  useGetAntallLedigeAnkerAfter2027MedUtgaatteFristerQuery,
  useGetLedigeAnkerAfter2027Query,
} from '@/redux-api/oppgaver/queries/oppgaver';
import { Role } from '@/types/bruker';
import { type CommonOppgaverParams, SortFieldEnum, SortOrderEnum } from '@/types/oppgaver';

const COLUMNS: ColumnKeyEnum[] = [
  ColumnKeyEnum.TypeForLedigeAnketeamOppgaver,
  ColumnKeyEnum.UserYtelser,
  ColumnKeyEnum.UserInnsendingshjemler,
  ColumnKeyEnum.SakenGjelderBeskyttetStatusTags,
  ColumnKeyEnum.Age,
  ColumnKeyEnum.Deadline,
  ColumnKeyEnum.Open,
  ColumnKeyEnum.OppgavestyringNonFilterable,
  ColumnKeyEnum.FradelingReason,
];

export const LedigeAnkerAfter2027Table = () => {
  const hasAccess = useHasRole(Role.ANKETEAM);

  if (!hasAccess || !IS_2027_OR_LATER) {
    return null;
  }

  return <LedigeAnkerAfter2027TableInternal />;
};

const LedigeAnkerAfter2027TableInternal = (): React.JSX.Element => {
  const params = useOppgaveTableState(OppgaveTableKey.LEDIGE_ANKER_AFTER_2027, SortFieldEnum.FRIST, SortOrderEnum.ASC);

  const {
    data: settingsData,
    isLoading: isLoadingSettings,
    isError: isErrorSettings,
    isFetching: isFetchingSettings,
  } = useGetSettingsQuery();

  const queryParams: typeof skipToken | CommonOppgaverParams = settingsData === undefined ? skipToken : params;

  const { data, isFetching, isLoading, isError, refetch } = useGetLedigeAnkerAfter2027Query(queryParams, {
    refetchOnFocus: true,
    refetchOnMountOrArgChange: true,
  });

  const { data: utgaatte } = useGetAntallLedigeAnkerAfter2027MedUtgaatteFristerQuery(
    queryParams === skipToken ? skipToken : queryParams,
  );

  useTimingMeasurement('ledige_anker_after_2027_list_load_ms', !isLoading && !isLoadingSettings);

  return (
    <SectionWithHeading heading="Ledige anker og begjæringer om gjenopptak" size="small" level="1">
      <OppgaveTable
        zebraStripes
        columns={COLUMNS}
        behandlinger={data?.behandlinger}
        settingsKey={OppgaveTableRowsPerPage.LEDIGE_ANKER_AFTER_2027}
        isLoading={isLoading || isLoadingSettings}
        isFetching={isFetching || isFetchingSettings}
        isError={isError || isErrorSettings}
        refetch={refetch}
        tableKey={OppgaveTableKey.LEDIGE_ANKER_AFTER_2027}
        defaultRekkefoelge={SortOrderEnum.ASC}
        defaultSortering={SortFieldEnum.FRIST}
      />
      <BodyShort size="small" className="mt-4">
        Antall oppgaver med utgåtte frister: {utgaatte?.antall ?? 0}
      </BodyShort>
    </SectionWithHeading>
  );
};
