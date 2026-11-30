import { ChevronDownIcon, ChevronUpIcon } from '@navikt/aksel-icons';
import { Box, Button, HStack, InlineMessage } from '@navikt/ds-react';
import { useCallback, useContext, useEffect, useState } from 'react';
import { ValidationErrorContext } from '@/components/kvalitetsvurdering/validation-error-context';
import { ValidationSummary } from '@/components/oppgavebehandling-footer/validation-summary';
import { ValidationType } from '@/types/oppgavebehandling/params';

export const ValidationSummaryPopup = () => {
  const { validationSectionErrors, validationType } = useContext(ValidationErrorContext);
  const [open, setOpen] = useState(true);
  const toggleOpen = useCallback(() => setOpen((o) => !o), []);

  useEffect(() => {
    if (validationSectionErrors.length > 0) {
      setOpen(true);
    }
  }, [validationSectionErrors]);

  if (validationSectionErrors.length === 0 || validationType === null) {
    return null;
  }

  const Icon = open ? ChevronDownIcon : ChevronUpIcon;

  const hasErrors = validationSectionErrors.length > 0;

  const statusText = hasErrors ? getTexts(validationType).status : 'Under utfylling';
  const statusType = hasErrors ? 'warning' : 'info';

  return (
    <>
      <Button data-color="neutral" variant="tertiary" size="small" icon={<Icon />} onClick={toggleOpen}>
        <InlineMessage status={statusType} size="small">
          <HStack align="center" gap="space-8">
            <span>{statusText}</span>
          </HStack>
        </InlineMessage>
      </Button>
      <Popup hasErrors={hasErrors} setOpen={setOpen} open={open} />
    </>
  );
};

interface PopupProps {
  setOpen: (open: boolean) => void;
  open: boolean;
  hasErrors: boolean;
}

const Popup = ({ open, setOpen, hasErrors }: PopupProps) => {
  const { validationSectionErrors, validationType } = useContext(ValidationErrorContext);

  if (!(open && hasErrors) || validationType === null) {
    return null;
  }

  return (
    <Box
      position="absolute"
      right="space-0"
      marginBlock="space-0 space-4"
      marginInline="space-0 space-4"
      maxWidth="500px"
      className="bottom-full"
    >
      <Button
        data-color="neutral"
        variant="tertiary"
        size="small"
        type="button"
        onClick={() => setOpen(false)}
        className="absolute top-3 right-3 cursor-pointer"
        icon={<ChevronDownIcon />}
      />
      <ValidationSummary sections={validationSectionErrors} heading={getTexts(validationType).heading} />
    </Box>
  );
};

const getTexts = (type: ValidationType): { status: string; heading: string } => {
  switch (type) {
    case ValidationType.FEILREGISTRERING:
      return { status: 'Kan ikke feilregistrere', heading: 'Kan ikke feilregistrere behandlingen' };
    case ValidationType.FINISH:
    case ValidationType.NEW_ANKEBEHANDLING:
    case ValidationType.NEW_BEHANDLING_FROM_TR_BEHANDLING:
      return { status: 'Feil i utfyllingen', heading: 'Kan ikke fullføre behandlingen' };
  }
};
