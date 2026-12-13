import { Card } from '@atoms/Card';
import { Tag } from '@atoms/Tag';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import { Art } from './components/Art';
import { Cta } from './components/Cta';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Number } from './components/Number';
import { Text } from './components/Text';
import { Title } from './components/Title';
import {
  type TServiceCardVariants,
  serviceCardVariants,
} from './ServiceCard.variants';
import { ServiceCardProvider } from './ServiceCardProvider';

export type TServiceCardProps<C extends ElementType = 'div'> =
  TPolymorphicProps<C, TServiceCardVariants>;

export const ServiceCard = <C extends ElementType = 'div'>({
  as,
  variant = 'primary',
  children,
  ...rest
}: TServiceCardProps<C>) => {
  const Component: ElementType = as ?? 'div';
  const variants = { variant };
  const classNames = serviceCardVariants(variants);

  return (
    <ServiceCardProvider variants={variants}>
      <Card
        {...rest}
        as={Component}
        variant={variant}
        size="md"
        isInteractive={true}
      >
        <article className={classNames.body}>{children}</article>
      </Card>
    </ServiceCardProvider>
  );
};

ServiceCard.Header = Header;
ServiceCard.Tag = Tag;
ServiceCard.Number = Number;
ServiceCard.Title = Title;
ServiceCard.Art = Art;
ServiceCard.Text = Text;
ServiceCard.Footer = Footer;
ServiceCard.Cta = Cta;
