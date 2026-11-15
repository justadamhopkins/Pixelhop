'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { useProjectCardClassNames } from '../../ProjectCard';

export type TProjectCardDescriptionProps = TWithoutClassName<
  ComponentPropsWithoutRef<'p'>
>;

export const Description = ({
  children,
  ...rest
}: TProjectCardDescriptionProps) => {
  const { classNames } = useProjectCardClassNames('ProjectCard.Description');

  return (
    <p
      {...rest}
      className={classNames.description}
    >
      {children}
    </p>
  );
};
