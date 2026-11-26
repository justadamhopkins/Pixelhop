'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { projectCardVariants } from '../../ProjectCard.variants';
import { useProjectCardContext } from '../../ProjectCardProvider';

export type TProjectCardBodyProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Body = ({ children, ...rest }: TProjectCardBodyProps) => {
  const { variants } = useProjectCardContext('ProjectCard.Body');
  const classNames = projectCardVariants(variants);

  return (
    <div
      {...rest}
      className={classNames.body}
    >
      {children}
    </div>
  );
};
