import { type ComponentPropsWithoutRef } from 'react';

import { Card } from '@atoms/Card';
import { Tag } from '@atoms/Tag';
import { type TWithoutClassName } from '@typings/utils';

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

export interface IServiceCardProps
  extends
    TServiceCardVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'article'>> {}

export const ServiceCard = ({
  variant = 'primary',
  children,
  ...rest
}: IServiceCardProps) => {
  const variants = { variant };
  const classNames = serviceCardVariants(variants);

  return (
    <Card
      {...rest}
      as="article"
      variant={variant}
      size="md"
      hover="tilt"
    >
      <div className={classNames.body}>{children}</div>
    </Card>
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
