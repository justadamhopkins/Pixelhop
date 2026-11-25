'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { projectCardVariants } from '../../ProjectCard.variants';
import { useProjectCardContext } from '../../ProjectCardProvider';

export type TProjectCardDescriptionProps = TWithoutClassName<
  ComponentPropsWithoutRef<'p'>
>;

export const Description = ({
  children,
  ...rest
}: TProjectCardDescriptionProps) => {
  const { variants } = useProjectCardContext('ProjectCard.Description');
  const classNames = projectCardVariants(variants);

  return (
    <p
      {...rest}
      className={classNames.description}
    >
      {children}
    </p>
  );
};
