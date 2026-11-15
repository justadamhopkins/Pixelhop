import { Card } from '@atoms/Card';
import { Heading } from '@atoms/Heading';
import { Icon } from '@atoms/Icon';
import { Tag } from '@atoms/Tag';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef, type ElementType } from 'react';

import {
  type TServiceCardVariants,
  serviceCardVariants,
} from './ServiceCard.variants';

export type TServiceCardProps<C extends ElementType = 'article'> =
  TPolymorphicProps<C, TServiceCardVariants>;

const ServiceCardRoot = <C extends ElementType = 'article'>({
  as,
  variant,
  children,
  ...rest
}: TServiceCardProps<C>) => {
  const Component: ElementType = as ?? 'article';
  const classNames = serviceCardVariants({ variant });

  return (
    <Card
      {...rest}
      as={Component}
      size="md"
      isInteractive={true}
    >
      <div className={classNames.body}>{children}</div>
    </Card>
  );
};

export interface IServiceCardHeaderProps
  extends
    TServiceCardVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'div'>> {}

const ServiceCardHeader = ({
  variant,
  children,
  ...rest
}: IServiceCardHeaderProps) => (
  <div
    {...rest}
    className={serviceCardVariants({ variant }).header}
  >
    {children}
  </div>
);

export interface IServiceCardNumberProps
  extends
    TServiceCardVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'span'>> {}

const ServiceCardNumber = ({
  variant,
  children,
  ...rest
}: IServiceCardNumberProps) => (
  <span
    {...rest}
    className={serviceCardVariants({ variant }).number}
  >
    {children}
  </span>
);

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

export interface IServiceCardTextProps
  extends
    TServiceCardVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'p'>> {}

const ServiceCardText = ({
  variant,
  children,
  ...rest
}: IServiceCardTextProps) => (
  <p
    {...rest}
    className={serviceCardVariants({ variant }).text}
  >
    {children}
  </p>
);

export type TServiceCardCtaProps<C extends ElementType = 'span'> =
  TPolymorphicProps<C, TServiceCardVariants>;

const ServiceCardCta = <C extends ElementType = 'span'>({
  as,
  variant,
  children,
  ...rest
}: TServiceCardCtaProps<C>) => {
  const Component: ElementType = as ?? 'span';

  return (
    <Component
      {...rest}
      className={serviceCardVariants({ variant }).cta}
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
