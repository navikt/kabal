import { FileXMarkIcon } from '@navikt/aksel-icons';
import { Box, Button, VStack } from '@navikt/ds-react';
import { useContext, useRef, useState } from 'react';
import { Confirm } from '@/components/feilregistrering/confirm';
import { Context } from '@/components/feilregistrering/context';
import { Feilregistrert } from '@/components/feilregistrering/feilregistrert';
import { Register } from '@/components/feilregistrering/register';
import type { Children, OppgaveId, Position, Variant } from '@/components/feilregistrering/types';
import { useCanFeilregistrere } from '@/components/feilregistrering/use-can-feilregistrere';
import { ValidationErrorContext } from '@/components/kvalitetsvurdering/validation-error-context';
import { useOnClickOutside } from '@/hooks/use-on-click-outside';
import { useSetFeilregistrertMutation } from '@/redux-api/oppgaver/mutations/behandling';
import { useLazyValidateQuery } from '@/redux-api/oppgaver/queries/behandling/behandling';
import { ValidationType } from '@/types/oppgavebehandling/params';

interface Props extends OppgaveId, Variant, Position {
  feilregistrert: string | null;
  tildeltSaksbehandlerident: string | null;
}

export const Feilregistrering = ({
  oppgaveId,
  variant,
  feilregistrert,
  tildeltSaksbehandlerident,
  ...props
}: Props) => {
  const canFeilregistrere = useCanFeilregistrere(tildeltSaksbehandlerident);

  if (feilregistrert !== null) {
    return <Feilregistrert feilregistrert={feilregistrert} />;
  }

  if (!canFeilregistrere) {
    return null;
  }

  return (
    <FeilregistrerButton variant={variant} oppgaveId={oppgaveId} isFeilregistrert={false}>
      <FeilregistrerPanel oppgaveId={oppgaveId} {...props} />
    </FeilregistrerButton>
  );
};

interface State {
  isFeilregistrert: boolean;
}

const FeilregistrerButton = ({
  oppgaveId,
  children,
  variant,
  isFeilregistrert,
}: OppgaveId & Children & Variant & State) => {
  const [isOpen, setIsOpen] = useState(isFeilregistrert);
  const [, { isLoading }] = useSetFeilregistrertMutation({ fixedCacheKey: oppgaveId });
  const [validate, { isFetching: isValidating }] = useLazyValidateQuery();
  const { setValidationSectionErrors } = useContext(ValidationErrorContext);
  const ref = useRef<HTMLDivElement>(null);
  useOnClickOutside(ref, () => setIsOpen(false));

  const onClick = async () => {
    if (isOpen) {
      setIsOpen(false);
      return;
    }

    const validation = await validate({ oppgaveId, type: ValidationType.FEILREGISTRERING }).unwrap();
    setValidationSectionErrors(validation.sections, ValidationType.FEILREGISTRERING);
    setIsOpen(validation.sections.length === 0);
  };

  return (
    <div className="relative" ref={ref}>
      <Button
        className="flex"
        variant={variant}
        size="small"
        onClick={onClick}
        loading={isLoading || isValidating}
        icon={<FileXMarkIcon aria-hidden />}
      >
        Feilregistrer
      </Button>
      <Context.Provider value={{ isOpen, close: () => setIsOpen(false) }}>{isOpen ? children : null}</Context.Provider>
    </div>
  );
};

const FeilregistrerPanel = ({ oppgaveId, position, align }: OppgaveId & Position) => {
  const [isConfirmed, setIsConfirmed] = useState(false);

  const isOver = position === 'over';
  const isLeft = align === 'left';

  return (
    <VStack
      asChild
      className={`z-1 ${isOver ? 'bottom-full' : 'top-full'} ${isLeft ? 'left-0' : 'right-0'}`}
      gap="space-16 space-0"
      minWidth="400px"
      position="absolute"
    >
      <Box background="default" padding="space-16" shadow="dialog" borderRadius="4">
        {isConfirmed ? <Register oppgaveId={oppgaveId} /> : <Confirm setIsConfirmed={() => setIsConfirmed(true)} />}
      </Box>
    </VStack>
  );
};
