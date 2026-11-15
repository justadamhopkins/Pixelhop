'use client';

import { Card } from '@atoms/Card';
import { Heading } from '@atoms/Heading';
import { Icon } from '@atoms/Icon';
import { Tag } from '@atoms/Tag';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { type TWithoutClassName } from '@typings/utils';
import { createContext } from '@utilities/createContext';
import { type ComponentPropsWithoutRef, type ElementType } from 'react';

import {
  type TServiceCardVariants,
  serviceCardVariants,
} from './ServiceCard.variants';

type TServiceCardContext = Required<TServiceCardVariants>;

const [ServiceCardProvider, useServiceCardContext] =
  createContext<TServiceCardContext>('ServiceCard');

const useServiceCardClassNames = (consumerName: string) => {
  const { variant } = useServiceCardContext(consumerName);

  return serviceCardVariants({ variant });
};

export type TServiceCardProps<C extends ElementType = 'article'> =
  TPolymorphicProps<C, TServiceCardVariants>;

const ServiceCardRoot = <C extends ElementType = 'article'>({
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

export type TServiceCardHeaderProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

const ServiceCardHeader = ({ children, ...rest }: TServiceCardHeaderProps) => {
  const classNames = useServiceCardClassNames('ServiceCard.Header');

  return (
    <div
      {...rest}
      className={classNames.header}
    >
      {children}
    </div>
  );
};

export type TServiceCardNumberProps = TWithoutClassName<
  ComponentPropsWithoutRef<'span'>
>;

const ServiceCardNumber = ({ children, ...rest }: TServiceCardNumberProps) => {
  const classNames = useServiceCardClassNames('ServiceCard.Number');

  return (
    <span
      {...rest}
      className={classNames.number}
    >
      {children}
    </span>
  );
};

export interface IServiceCardTitleProps extends TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'h3'>, 'color'>
> {
  headingAs?: 'h2' | 'h3';
}

const ServiceCardTitle = ({
  headingAs = 'h3',
  children,
  ...rest
}: IServiceCardTitleProps) => (
  <Heading
    {...rest}
    as={headingAs}
    size="h3"
  >
    {children}
  </Heading>
);

export type TServiceCardTextProps = TWithoutClassName<
  ComponentPropsWithoutRef<'p'>
>;

const ServiceCardText = ({ children, ...rest }: TServiceCardTextProps) => {
  const classNames = useServiceCardClassNames('ServiceCard.Text');

  return (
    <p
      {...rest}
      className={classNames.text}
    >
      {children}
    </p>
  );
};

export type TServiceCardCtaProps<C extends ElementType = 'span'> =
  TPolymorphicProps<C, object>;

const ServiceCardCta = <C extends ElementType = 'span'>({
  as,
  children,
  ...rest
}: TServiceCardCtaProps<C>) => {
  const Component: ElementType = as ?? 'span';
  const classNames = useServiceCardClassNames('ServiceCard.Cta');

  return (
    <Component
      {...rest}
      className={classNames.cta}
    >
      {children}
      <Icon
        name="arrow-right"
        size="sm"
      />
    </Component>
  );
};

export const ServiceCard = Object.assign(ServiceCardRoot, {
  Header: ServiceCardHeader,
  Tag,
  Number: ServiceCardNumber,
  Title: ServiceCardTitle,
  Text: ServiceCardText,
  Cta: ServiceCardCta,
});
