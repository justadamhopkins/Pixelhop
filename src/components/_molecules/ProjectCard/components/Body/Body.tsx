'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { useProjectCardContext } from '../../ProjectCard';
import { projectCardVariants } from '../../ProjectCard.variants';

export type TProjectCardBodyProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Body = ({ children, ...rest }: TProjectCardBodyProps) => {
  const { variant, layout } = useProjectCardContext('ProjectCard.Body');
  const classNames = projectCardVariants({ variant, layout });

  return (
    <div
      {...rest}
      className={classNames.body}
    >
      {children}
    </div>
  );
};
