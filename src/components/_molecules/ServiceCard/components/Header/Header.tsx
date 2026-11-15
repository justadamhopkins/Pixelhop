'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { useServiceCardContext } from '../../ServiceCard';
import { serviceCardVariants } from '../../ServiceCard.variants';

export type TServiceCardHeaderProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Header = ({ children, ...rest }: TServiceCardHeaderProps) => {
  const { variant } = useServiceCardContext('ServiceCard.Header');
  const classNames = serviceCardVariants({ variant });

  return (
    <div
      {...rest}
      className={classNames.header}
    >
      {children}
    </div>
  );
};
