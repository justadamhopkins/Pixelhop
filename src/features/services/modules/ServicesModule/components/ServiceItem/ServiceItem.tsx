import { ServiceCard } from '@molecules/ServiceCard';
import Link from 'next/link';

export interface IServiceItemProps {
  number: string;
  tag: string;
  title: string;
  text: string;
  href: string;
  ctaLabel: string;
}

export const ServiceItem = ({
  number,
  tag,
  title,
  text,
  href,
  ctaLabel,
}: IServiceItemProps) => (
  <ServiceCard
    as={Link}
    href={href}
  >
    <ServiceCard.Header>
      <ServiceCard.Tag
        variant="accentGreen"
        case="sentence"
      >
        {tag}
      </ServiceCard.Tag>
      <ServiceCard.Number>{number}</ServiceCard.Number>
    </ServiceCard.Header>
    <ServiceCard.Title>{title}</ServiceCard.Title>
    <ServiceCard.Text>{text}</ServiceCard.Text>
    <ServiceCard.Cta>{ctaLabel}</ServiceCard.Cta>
  </ServiceCard>
);
