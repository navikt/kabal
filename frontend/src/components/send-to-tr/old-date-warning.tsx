import { isValid, min, parse } from 'date-fns';
import { FORMAT, THREE_YEARS_AGO, TWO_YEARS_AGO } from '@/components/date-picker/constants';
import { Warning } from '@/components/date-picker/warning';

interface Props {
  dates: (string | null)[];
}

export const OldDateWarning = ({ dates }: Props) => {
  const now = new Date();

  const parsed = dates.flatMap((value) => {
    if (value === null) {
      return [];
    }

    const date = parse(value, FORMAT, now);

    // An unparsable date is not an old date - the field shows its own error.
    return isValid(date) ? [date] : [];
  });

  // https://nav-it.slack.com/archives/G01CTUC8LSU/p1797588996378709?thread_ts=1797509956.405699&cid=G01CTUC8LSU
  return (
    <Warning
      date={parsed.length === 0 ? undefined : min(parsed)}
      warningThreshold={TWO_YEARS_AGO}
      dangerThreshold={THREE_YEARS_AGO}
    />
  );
};
