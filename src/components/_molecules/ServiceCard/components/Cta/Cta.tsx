import { IconButton } from '@molecules/IconButton';

export interface IServiceCardCtaProps {
  label: string;
}

export const Cta = ({ label }: IServiceCardCtaProps) => (
  <IconButton
    as="span"
    aria-hidden={true}
    icon="arrow-right"
    label={label}
    variant="secondary"
    size="lg"
  />
);
