import { Icon, type TIconName } from '@atoms/Icon';
import { ServiceCard, type TServiceCardVariants } from '@molecules/ServiceCard';

export interface IServiceItem extends TServiceCardVariants {
  title: string;
  text: string;
  href: string;
  art?: TIconName;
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
        <Icon
          name={art}
          size="fill"
        />
      </ServiceCard.Art>
    )}
    <ServiceCard.Footer>
      <ServiceCard.Text>{text}</ServiceCard.Text>
      <ServiceCard.Cta label={title} />
    </ServiceCard.Footer>
  </ServiceCard>
);
