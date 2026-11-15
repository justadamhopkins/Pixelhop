'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { useServiceCardContext } from '../../ServiceCard';
import { serviceCardVariants } from '../../ServiceCard.variants';

export type TServiceCardTextProps = TWithoutClassName<
  ComponentPropsWithoutRef<'p'>
>;

export const Text = ({ children, ...rest }: TServiceCardTextProps) => {
  const { variants } = useServiceCardContext('ServiceCard.Text');
  const classNames = serviceCardVariants(variants);

  return (
    <p
      {...rest}
      className={classNames.text}
    >
      {children}
    </p>
  );
};
