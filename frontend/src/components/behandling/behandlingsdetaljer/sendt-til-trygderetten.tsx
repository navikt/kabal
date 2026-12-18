import { useState } from 'react';
import { ReadOnlyDate } from '@/components/behandling/behandlingsdetaljer/read-only-date';
import { DateContainer } from '@/components/behandling/styled-components';
import { ALMOST_ONE_YEAR_AGO, FIVE_YEARS_AGO, TWO_YEARS_AGO } from '@/components/date-picker/constants';
import { DatePicker } from '@/components/date-picker/date-picker';
import { isTrygderettenBehandling } from '@/functions/is-trygderetten-sak';
import { useOppgave } from '@/hooks/oppgavebehandling/use-oppgave';
import { useCanEditBehandling } from '@/hooks/use-can-edit';
import { useFieldName } from '@/hooks/use-field-name';
import { useValidationError } from '@/hooks/use-validation-error';
import { useSetSendtTilTrygderettenMutation } from '@/redux-api/oppgaver/mutations/behandling-dates';

const ID = 'sendt-til-trygderetten';

export const SendtTilTrygderetten = () => {
  const canEdit = useCanEditBehandling();
  const { data } = useOppgave();
  const error = useValidationError('sendtTilTrygderetten');
  const [localError, setLocalError] = useState<string | null>(null);
  const label = useFieldName('sendtTilTrygderetten');
  const [setSendtTilTrygderetten] = useSetSendtTilTrygderettenMutation();

  if (data === undefined || !isTrygderettenBehandling(data)) {
    return null;
  }

  const value = data.sendtTilTrygderetten?.split('T')[0] ?? null;

  if (!canEdit) {
    return <ReadOnlyDate date={value} id={ID} label={label} />;
  }

  return (
    <DateContainer>
      <DatePicker
        label={label}
        disabled={!canEdit}
        onChange={(sendtTilTrygderetten) => {
          setLocalError(null);

          if (sendtTilTrygderetten === null || sendtTilTrygderetten === value) {
            return;
          }

          const kjennelseMottatt = data.kjennelseMottatt?.split('T')[0] ?? null;

          if (kjennelseMottatt !== null && sendtTilTrygderetten >= kjennelseMottatt) {
            setLocalError('Sendt til Trygderetten må være før Kjennelse mottatt.');
          }

          setSendtTilTrygderetten({ oppgaveId: data.id, sendtTilTrygderetten, typeId: data.typeId });
        }}
        value={value}
        error={localError || error}
        id={ID}
        size="small"
        warningThreshold={ALMOST_ONE_YEAR_AGO}
        dangerThreshold={TWO_YEARS_AGO}
        fromDate={FIVE_YEARS_AGO}
      />
    </DateContainer>
  );
};
