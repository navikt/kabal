import { isBefore } from 'date-fns';
import { InfoBox } from '@/components/info-box/info-box';

interface Props {
  date: Date | undefined;
  warningThreshold?: Date;
  dangerThreshold?: Date;
  className?: string;
}

export const Warning = ({ date, warningThreshold, dangerThreshold, className }: Props) => {
  if (date === undefined) {
    return null;
  }

  if (dangerThreshold !== undefined && isBefore(date, dangerThreshold)) {
    return (
      <InfoBox variant="danger" className={className}>
        Du har satt en dato som ligger veldig langt tilbake i tid. Er du sikker på at du har fylt ut riktig dato?
      </InfoBox>
    );
  }

  if (warningThreshold !== undefined && isBefore(date, warningThreshold)) {
    return (
      <InfoBox variant="warning" className={className}>
        Du har satt en dato som ligger langt tilbake i tid. Er du sikker på at du har fylt ut riktig dato?
      </InfoBox>
    );
  }

  return null;
};
