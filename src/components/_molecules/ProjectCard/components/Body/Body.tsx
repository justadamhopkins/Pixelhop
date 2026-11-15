'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { useProjectCardClassNames } from '../../ProjectCard';

export type TProjectCardBodyProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Body = ({ children, ...rest }: TProjectCardBodyProps) => {
  const { classNames } = useProjectCardClassNames('ProjectCard.Body');

  return (
    <div
      {...rest}
      className={classNames.body}
    >
      {children}
    </div>
  );
};
