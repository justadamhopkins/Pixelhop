'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { useProjectCardContext } from '../../ProjectCard';
import { projectCardVariants } from '../../ProjectCard.variants';

export type TProjectCardDescriptionProps = TWithoutClassName<
  ComponentPropsWithoutRef<'p'>
>;

export const Description = ({
  children,
  ...rest
}: TProjectCardDescriptionProps) => {
  const { variant, layout } = useProjectCardContext('ProjectCard.Description');
  const classNames = projectCardVariants({ variant, layout });

  return (
    <p
      {...rest}
      className={classNames.description}
    >
      {children}
    </p>
  );
};
