'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { projectCardVariants } from '../../ProjectCard.variants';
import { useProjectCardContext } from '../../ProjectCardProvider';

export type TProjectCardContentProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Content = ({ children, ...rest }: TProjectCardContentProps) => {
  const { variants } = useProjectCardContext('ProjectCard.Content');
  const classNames = projectCardVariants(variants);

  return (
    <div
      {...rest}
      className={classNames.content}
    >
      {children}
    </div>
  );
};
