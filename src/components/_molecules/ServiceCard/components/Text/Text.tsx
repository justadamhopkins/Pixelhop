'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { useServiceCardClassNames } from '../../ServiceCard';

export type TServiceCardTextProps = TWithoutClassName<
  ComponentPropsWithoutRef<'p'>
>;

export const Text = ({ children, ...rest }: TServiceCardTextProps) => {
  const classNames = useServiceCardClassNames('ServiceCard.Text');

  return (
    <p
      {...rest}
      className={classNames.text}
    >
      {children}
    </p>
  );
};
