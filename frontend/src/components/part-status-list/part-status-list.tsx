import { FlowerPetalFallingIcon } from '@navikt/aksel-icons';
import { HStack, Tag, type TagProps } from '@navikt/ds-react';
import { PART_STATUS_COLORS, PART_STATUS_NAMES } from '@/components/part-status-list/part-status';
import { isoDateToPretty } from '@/domain/date';
import { type IOrganizationStatus, type IPart, type IPersonStatus, PartStatusEnum } from '@/types/oppgave-common';

interface Props extends Pick<IPart, 'statusList'> {
  size?: TagProps['size'];
}

export const PartStatusList = ({ statusList, size }: Props) => {
  if (statusList === null || statusList.length === 0) {
    return null;
  }

  return (
    <HStack gap="space-4" wrap>
      {statusList.map((status) => (
        <PartStatus status={status} size={size} key={status.status} />
      ))}
    </HStack>
  );
};

interface IStatusProps {
  status: IPersonStatus | IOrganizationStatus;
  size?: TagProps['size'];
}

const PartStatus = ({ status, size }: IStatusProps) => (
  <Tag
    data-color={PART_STATUS_COLORS[status.status]}
    size={size}
    icon={status.status === PartStatusEnum.DEAD ? <FlowerPetalFallingIcon aria-hidden /> : undefined}
  >
    {PART_STATUS_NAMES[status.status]}
    {status.date === null ? null : ` (${isoDateToPretty(status.date)})`}
  </Tag>
);
