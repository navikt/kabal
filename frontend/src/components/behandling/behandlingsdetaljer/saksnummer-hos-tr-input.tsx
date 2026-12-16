import { TextField, VStack } from '@navikt/ds-react';
import { useState } from 'react';
import { BehandlingSection } from '@/components/behandling/behandlingsdetaljer/behandling-section';
import { CopySaksnummerButton } from '@/components/copy-button/copy-saksnummer-button';
import { InfoBox } from '@/components/info-box/info-box';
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
  const [editSaksnummer, { data }] = useSetSaksnummerHosTrygderettenMutation();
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
    <VStack gap="space-8">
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
      {data?.trygderettenSaksnummerIsDuplicate === true ? (
        <InfoBox variant="warning" role="alert">
          Saksnummeret er allerede brukt i en annen behandling. Er du sikker på at du har riktig nummer?
        </InfoBox>
      ) : null}
    </VStack>
  );
};
