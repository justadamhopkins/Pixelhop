'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { serviceCardVariants } from '../../ServiceCard.variants';
import { useServiceCardContext } from '../../ServiceCardProvider';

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
