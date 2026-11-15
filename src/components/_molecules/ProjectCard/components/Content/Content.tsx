'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { useProjectCardClassNames } from '../../ProjectCard';

export type TProjectCardContentProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Content = ({ children, ...rest }: TProjectCardContentProps) => {
  const { classNames } = useProjectCardClassNames('ProjectCard.Content');

  return (
    <div
      {...rest}
      className={classNames.content}
    >
      {children}
    </div>
  );
};
