import { DistribusjonsType } from '#shared/documents';
import { ArchiveButtons } from '@/components/documents/new-documents/modal/finish-document/archive-buttons';
import { SendButtons } from '@/components/documents/new-documents/modal/finish-document/send-buttons';
import type { ValidationError } from '@/components/documents/new-documents/modal/finish-document/types';
import { InfoBox } from '@/components/info-box/info-box';
import { useStopDocumentsToDpoFeatureToggle } from '@/simple-api-state/feature-toggles';
import type { IDocument } from '@/types/documents/documents';

interface CommonProps extends React.RefAttributes<HTMLDivElement> {
  document: IDocument;
}

interface Props extends CommonProps {
  innsendingshjemlerConfirmed: boolean;
  finishAccessError: string | null;
  validationErrors: ValidationError['errors'];
  isArchiveOnly: boolean;
}

export const FinishButton = ({
  document,
  innsendingshjemlerConfirmed,
  finishAccessError,
  validationErrors,
  isArchiveOnly,
  ...rest
}: Props) => {
  const stopDocumentsToDpo = useStopDocumentsToDpo(document);

  if (stopDocumentsToDpo) {
    return (
      <InfoBox variant="warning">
        Team klage har midlertidig skrudd av muligheten for å sende ekspedisjonsbrev til Trygderetten. Sjekk Teams for
        mer informasjon, eller ta kontakt der.
      </InfoBox>
    );
  }

  return isArchiveOnly ? (
    <ArchiveButtons document={document} accessError={finishAccessError} validationErrors={validationErrors} {...rest} />
  ) : (
    <SendButtons document={document} accessError={finishAccessError} validationErrors={validationErrors} {...rest} />
  );
};

const useStopDocumentsToDpo = (document: IDocument) => {
  const { data } = useStopDocumentsToDpoFeatureToggle();

  const stop = data?.enabled === true;

  return stop && document.dokumentTypeId === DistribusjonsType.EKSPEDISJONSBREV_TIL_TRYGDERETTEN;
};
