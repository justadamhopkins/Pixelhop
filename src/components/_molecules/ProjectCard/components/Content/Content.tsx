'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { useProjectCardContext } from '../../ProjectCard';
import { projectCardVariants } from '../../ProjectCard.variants';

export type TProjectCardContentProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Content = ({ children, ...rest }: TProjectCardContentProps) => {
  const { variant, layout } = useProjectCardContext('ProjectCard.Content');
  const classNames = projectCardVariants({ variant, layout });

  return (
    <div
      {...rest}
      className={classNames.content}
    >
      {children}
    </div>
  );
};
