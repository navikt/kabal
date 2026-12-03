import { TextField } from '@navikt/ds-react';
import { useState } from 'react';
import { BehandlingSection } from '@/components/behandling/behandlingsdetaljer/behandling-section';
import { CopySaksnummerButton } from '@/components/copy-button/copy-saksnummer-button';
import { useOppgave } from '@/hooks/oppgavebehandling/use-oppgave';
import { useCanEditBehandling } from '@/hooks/use-can-edit';
import { useFieldName } from '@/hooks/use-field-name';
import { useValidationError } from '@/hooks/use-validation-error';
import { useSetSaksnummerHosTrygderettenMutation } from '@/redux-api/oppgaver/mutations/set-saksnr-hos-tr';
import type { IOppgavebehandling } from '@/types/oppgavebehandling/oppgavebehandling';

export const SaksnummerHosTrygderettenInput = () => {
  const { data: behandling, isSuccess } = useOppgave();

  if (!isSuccess || !('trygderettenSaksnummer' in behandling)) {
    return null;
  }

  return <Loaded behandling={behandling} />;
};

const Loaded = ({ behandling }: { behandling: IOppgavebehandling & { trygderettenSaksnummer: string | null } }) => {
  const [editSaksnummer] = useSetSaksnummerHosTrygderettenMutation();
  const validationError = useValidationError('trygderettenSaksnummer');
  const canEdit = useCanEditBehandling();
  const [saksnummer, setSaksnummer] = useState(behandling.trygderettenSaksnummer ?? '');
  const fieldName = useFieldName('trygderettenSaksnummer');

  if (!canEdit) {
    return (
      <BehandlingSection label={fieldName}>
        {behandling.trygderettenSaksnummer === null ? (
          'Ikke satt'
        ) : (
          <CopySaksnummerButton saksnummer={behandling.trygderettenSaksnummer} />
        )}
      </BehandlingSection>
    );
  }

  return (
    <TextField
      label={fieldName}
      size="small"
      onBlur={({ target }) => {
        const cleaned = target.value.replace(/\D/g, '');
        setSaksnummer(cleaned);
        editSaksnummer({ oppgaveId: behandling.id, trygderettenSaksnummer: cleaned });
      }}
      error={validationError}
      value={saksnummer}
      onChange={({ target }) => setSaksnummer(target.value)}
      placeholder="Årstall etterfulgt av et løpenummer, for eksempel 2027123"
    />
  );
};
