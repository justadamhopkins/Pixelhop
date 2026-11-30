import { ServiceCard, type TServiceCardVariants } from '@molecules/ServiceCard';
import Link from 'next/link';
import { useId } from 'react';

export interface IServiceItem extends TServiceCardVariants {
  title: string;
  text: string;
  href: string;
}

// The whole card is the link. Name it by the title and describe it by the
// text, so screen readers announce "Website design" rather than the full card.
export const ServiceItem = ({ title, text, href, variant }: IServiceItem) => {
  const titleId = useId();
  const textId = useId();

  return (
    <ServiceCard
      as={Link}
      href={href}
      variant={variant}
      aria-labelledby={titleId}
      aria-describedby={textId}
    >
      <ServiceCard.Title id={titleId}>{title}</ServiceCard.Title>
      <ServiceCard.Text id={textId}>{text}</ServiceCard.Text>
    </ServiceCard>
  );
};
