'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { useServiceCardClassNames } from '../../ServiceCard';

export type TServiceCardHeaderProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Header = ({ children, ...rest }: TServiceCardHeaderProps) => {
  const classNames = useServiceCardClassNames('ServiceCard.Header');

  return (
    <div
      {...rest}
      className={classNames.header}
    >
      {children}
    </div>
  );
};
