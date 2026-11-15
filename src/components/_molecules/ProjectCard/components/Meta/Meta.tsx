'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { useProjectCardClassNames } from '../../ProjectCard';

export type TProjectCardMetaProps = TWithoutClassName<
  ComponentPropsWithoutRef<'p'>
>;

export const Meta = ({ children, ...rest }: TProjectCardMetaProps) => {
  const { classNames } = useProjectCardClassNames('ProjectCard.Meta');

  return (
    <p
      {...rest}
      className={classNames.meta}
    >
      {children}
    </p>
  );
};
