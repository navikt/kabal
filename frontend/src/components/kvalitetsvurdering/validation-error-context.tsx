import { createContext, useState } from 'react';
import type { IValidationSection } from '@/functions/error-type-guard';
import { ValidationType } from '@/types/oppgavebehandling/params';

interface IValidationErrorContext {
  validationSectionErrors: IValidationSection[];
  validationType: ValidationType | null;
  setValidationSectionErrors: (errors: IValidationSection[], type?: ValidationType) => void;
}

export const ValidationErrorContext = createContext<IValidationErrorContext>({
  validationSectionErrors: [],
  validationType: null,
  setValidationSectionErrors: () => undefined,
});

interface Props {
  children: React.ReactNode;
}

export const ValidationErrorProvider = ({ children }: Props) => {
  const [validationErrors, setValidationErrors] = useState<IValidationSection[]>([]);
  const [validationType, setValidationType] = useState<ValidationType | null>(null);

  const setValidationSectionErrors = (errors: IValidationSection[], type = ValidationType.FINISH) => {
    setValidationErrors(errors);
    setValidationType(type);
  };

  return (
    <ValidationErrorContext.Provider
      value={{ validationSectionErrors: validationErrors, validationType, setValidationSectionErrors }}
    >
      {children}
    </ValidationErrorContext.Provider>
  );
};
