'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { serviceCardVariants } from '../../ServiceCard.variants';
import { useServiceCardContext } from '../../ServiceCardProvider';

export type TServiceCardNumberProps = TWithoutClassName<
  ComponentPropsWithoutRef<'span'>
>;

export const Number = ({ children, ...rest }: TServiceCardNumberProps) => {
  const { variants } = useServiceCardContext('ServiceCard.Number');
  const classNames = serviceCardVariants(variants);

  return (
    <span
      {...rest}
      className={classNames.number}
    >
      {children}
    </span>
  );
};
