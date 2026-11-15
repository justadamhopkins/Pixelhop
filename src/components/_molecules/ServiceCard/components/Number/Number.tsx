'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { useServiceCardContext } from '../../ServiceCard';
import { serviceCardVariants } from '../../ServiceCard.variants';

export type TServiceCardNumberProps = TWithoutClassName<
  ComponentPropsWithoutRef<'span'>
>;

export const Number = ({ children, ...rest }: TServiceCardNumberProps) => {
  const { variant } = useServiceCardContext('ServiceCard.Number');
  const classNames = serviceCardVariants({ variant });

  return (
    <span
      {...rest}
      className={classNames.number}
    >
      {children}
    </span>
  );
};
