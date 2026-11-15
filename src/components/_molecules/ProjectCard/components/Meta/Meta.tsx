'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { useProjectCardContext } from '../../ProjectCard';
import { projectCardVariants } from '../../ProjectCard.variants';

export type TProjectCardMetaProps = TWithoutClassName<
  ComponentPropsWithoutRef<'p'>
>;

export const Meta = ({ children, ...rest }: TProjectCardMetaProps) => {
  const { variants } = useProjectCardContext('ProjectCard.Meta');
  const classNames = projectCardVariants(variants);

  return (
    <p
      {...rest}
      className={classNames.meta}
    >
      {children}
    </p>
  );
};
