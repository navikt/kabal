import { HStack, Tag } from '@navikt/ds-react';
import { PART_STATUS_COLORS, PART_STATUS_NAMES } from '@/components/part-status-list/part-status';
import type { BeskyttetStatus } from '@/types/oppgave-common';

interface Props {
  statusList: BeskyttetStatus[];
}

export const SakenGjelderBeskyttetStatusTags = ({ statusList }: Props) => {
  if (statusList.length === 0) {
    return null;
  }

  return (
    <HStack wrap gap="space-8">
      {statusList.map((status) => (
        <Tag key={status} data-color={PART_STATUS_COLORS[status]} className="whitespace-nowrap" variant="strong">
          {PART_STATUS_NAMES[status]}
        </Tag>
      ))}
    </HStack>
  );
};
