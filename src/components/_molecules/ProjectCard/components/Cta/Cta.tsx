'use client';

import { Button } from '@atoms/Button';
import { Icon } from '@atoms/Icon';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import { useProjectCardContext } from '../../ProjectCardProvider';

export type TProjectCardCtaProps<C extends ElementType = 'span'> =
  TPolymorphicProps<C, object>;

export const Cta = <C extends ElementType = 'span'>({
  as,
  children,
  ...rest
}: TProjectCardCtaProps<C>) => {
  const Component: ElementType = as ?? 'span';
  const { variants } = useProjectCardContext('ProjectCard.Cta');

  return (
    <Button
      {...rest}
      as={Component}
      variant="accentInk"
      size={variants.layout === 'compact' ? 'sm' : 'md'}
    >
      {children}
      <Icon
        name="arrow-up-right"
        size="inherit"
      />
    </Button>
  );
};
