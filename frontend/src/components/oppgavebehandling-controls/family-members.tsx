import { HStack, Tag, type TagProps } from '@navikt/ds-react';
import { PART_STATUS_COLORS, PART_STATUS_NAMES } from '@/components/part-status-list/part-status';
import type { BeskyttetStatus, IFamilyMemberStatus, ISakenGjelder } from '@/types/oppgave-common';

interface Props extends Pick<ISakenGjelder, 'protectedFamilyMembers'>, Pick<TagProps, 'size'> {}

export const ProtectedFamilyMemberStatuses = ({ protectedFamilyMembers, size }: Props) => {
  const statuses = getUniqueStatuses(protectedFamilyMembers.flatMap((member) => member.statusList));

  if (statuses.length === 0) {
    return null;
  }

  return (
    <HStack gap="space-4" wrap>
      {statuses.map((status) => (
        <Tag key={status} data-color={PART_STATUS_COLORS[status]} size={size}>
          {PART_STATUS_NAMES[status]} (familieforhold)
        </Tag>
      ))}
    </HStack>
  );
};

const getUniqueStatuses = (statuses: IFamilyMemberStatus[]): BeskyttetStatus[] => {
  const unique = new Set<BeskyttetStatus>();

  for (const { status } of statuses) {
    unique.add(status);
  }

  return unique.values().toArray();
};
