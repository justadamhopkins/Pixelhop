'use client';

import { Icon } from '@atoms/Icon';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import { serviceCardVariants } from '../../ServiceCard.variants';
import { useServiceCardContext } from '../../ServiceCardProvider';

export type TServiceCardCtaProps<C extends ElementType = 'span'> =
  TPolymorphicProps<C, object>;

export const Cta = <C extends ElementType = 'span'>({
  as,
  children,
  ...rest
}: TServiceCardCtaProps<C>) => {
  const Component: ElementType = as ?? 'span';
  const { variants } = useServiceCardContext('ServiceCard.Cta');
  const classNames = serviceCardVariants({
    ...variants,
    isDecorative: Component === 'span',
  });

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
