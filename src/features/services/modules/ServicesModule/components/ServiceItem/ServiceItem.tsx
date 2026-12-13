import { ServiceCard, type TServiceCardVariants } from '@molecules/ServiceCard';

export interface IServiceItem extends TServiceCardVariants {
  title: string;
  text: string;
  href: string;
}

export const ServiceItem = ({ title, text, href, variant }: IServiceItem) => (
  <ServiceCard variant={variant}>
    <ServiceCard.Title href={href}>{title}</ServiceCard.Title>
    <ServiceCard.Text>{text}</ServiceCard.Text>
  </ServiceCard>
);
