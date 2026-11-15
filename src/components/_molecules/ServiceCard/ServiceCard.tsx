'use client';

import { Card } from '@atoms/Card';
import { Tag } from '@atoms/Tag';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { createContext } from '@utilities/createContext';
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

type TServiceCardContext = Required<TServiceCardVariants>;

const [ServiceCardProvider, useServiceCardContext] =
  createContext<TServiceCardContext>('ServiceCard');

export const useServiceCardClassNames = (consumerName: string) => {
  const { variant } = useServiceCardContext(consumerName);

  return serviceCardVariants({ variant });
};

export type TServiceCardProps<C extends ElementType = 'article'> =
  TPolymorphicProps<C, TServiceCardVariants>;

export const ServiceCard = <C extends ElementType = 'article'>({
  as,
  variant = 'primary',
  children,
  ...rest
}: TServiceCardProps<C>) => {
  const Component: ElementType = as ?? 'article';
  const classNames = serviceCardVariants({ variant });

  return (
    <ServiceCardProvider variant={variant}>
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
