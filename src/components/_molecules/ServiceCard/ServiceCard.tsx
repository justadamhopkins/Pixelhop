import { Card } from '@atoms/Card';
import { Tag } from '@atoms/Tag';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import { Cta } from './components/Cta';
import { Header } from './components/Header';
import { Number } from './components/Number';
import { Text } from './components/Text';
import { Title } from './components/Title';
import {
  type TServiceCardVariants,
  serviceCardVariants,
} from './ServiceCard.variants';
import { ServiceCardProvider } from './ServiceCardProvider';

export type TServiceCardProps<C extends ElementType = 'article'> =
  TPolymorphicProps<C, TServiceCardVariants>;

export const ServiceCard = <C extends ElementType = 'article'>({
  as,
  variant = 'primary',
  children,
  ...rest
}: TServiceCardProps<C>) => {
  const Component: ElementType = as ?? 'article';
  const variants = { variant };
  const classNames = serviceCardVariants(variants);

  return (
    <ServiceCardProvider variants={variants}>
      <Card
        {...rest}
        as={Component}
        size="md"
        isInteractive={true}
      >
        <div className={classNames.body}>{children}</div>
      </Card>
    </ServiceCardProvider>
  );
};

ServiceCard.Header = Header;
ServiceCard.Tag = Tag;
ServiceCard.Number = Number;
ServiceCard.Title = Title;
ServiceCard.Text = Text;
ServiceCard.Cta = Cta;
