'use client';

import { Icon } from '@atoms/Icon';
import { Tile } from '@atoms/Tile';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import { projectCardVariants } from '../../ProjectCard.variants';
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
  const classNames = projectCardVariants(variants);
  const size = variants.layout === 'compact' ? 'md' : 'lg';

  return (
    <Component
      {...rest}
      className={classNames.cta}
    >
      <span className={classNames.label}>{children}</span>
      <Tile
        size={size}
        hasShadow={true}
      >
        <Icon
          name="arrow-up-right"
          size={size}
        />
      </Tile>
    </Component>
  );
};
