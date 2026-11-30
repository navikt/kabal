import { Heading, VStack } from '@navikt/ds-react';
import { InfoBox } from '@/components/info-box/info-box';
import { type IValidationError, type IValidationSection, SECTION_TITLES } from '@/functions/error-type-guard';
import { useFieldName } from '@/hooks/use-field-name';

interface Props {
  sections: IValidationSection[];
  heading?: string;
}

export const ValidationSummary = ({ sections, heading = 'Kan ikke fullføre behandlingen' }: Props) => {
  if (sections.length === 0) {
    return null;
  }

  const errorMessages = sections.map(({ section, properties }) => (
    <Section section={section} properties={properties} key={section} />
  ));

  return (
    <InfoBox variant="warning">
      <Heading level="1" size="xsmall" spacing className="pr-8">
        {heading}
      </Heading>

      <VStack as="article" gap="space-16">
        {errorMessages}
      </VStack>
    </InfoBox>
  );
};

const Section = ({ section, properties }: IValidationSection) => (
  <section>
    <Heading level="2" size="xsmall">
      {SECTION_TITLES[section]}
    </Heading>

    <ul className="pl-4">
      {properties.map((p) => (
        <Field key={`${p.field}-${p.reason}`} {...p} />
      ))}
    </ul>
  </section>
);

const Field = ({ field, reason }: IValidationError) => (
  <li>
    <strong>{`${useFieldName(field)}: `}</strong>
    <span>{reason}</span>
  </li>
);
