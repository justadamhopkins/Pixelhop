'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { useServiceCardClassNames } from '../../ServiceCard';

export type TServiceCardNumberProps = TWithoutClassName<
  ComponentPropsWithoutRef<'span'>
>;

export const Number = ({ children, ...rest }: TServiceCardNumberProps) => {
  const classNames = useServiceCardClassNames('ServiceCard.Number');

  return (
    <span
      {...rest}
      className={classNames.number}
    >
      {children}
    </span>
  );
};
