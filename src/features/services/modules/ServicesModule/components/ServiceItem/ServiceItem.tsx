import { Illustration, type TIllustrationName } from '@atoms/Illustration';
import { ServiceCard, type TServiceCardVariants } from '@molecules/ServiceCard';

export interface IServiceItem extends TServiceCardVariants {
  title: string;
  text: string;
  href: string;
  art?: TIllustrationName;
}

export const ServiceItem = ({
  title,
  text,
  href,
  variant,
  art,
}: IServiceItem) => (
  <ServiceCard variant={variant}>
    <ServiceCard.Title
      href={href}
      size={art ? 'titleL' : 'titleS'}
    >
      {title}
    </ServiceCard.Title>
    {art && (
      <ServiceCard.Art>
        <Illustration name={art} />
      </ServiceCard.Art>
    )}
    <ServiceCard.Footer>
      <ServiceCard.Text>{text}</ServiceCard.Text>
      <ServiceCard.Cta label={title} />
    </ServiceCard.Footer>
  </ServiceCard>
);
