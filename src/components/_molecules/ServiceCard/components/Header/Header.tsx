'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { serviceCardVariants } from '../../ServiceCard.variants';
import { useServiceCardContext } from '../../ServiceCardProvider';

export type TServiceCardHeaderProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Header = ({ children, ...rest }: TServiceCardHeaderProps) => {
  const { variants } = useServiceCardContext('ServiceCard.Header');
  const classNames = serviceCardVariants(variants);

  return (
    <div
      {...rest}
      className={classNames.header}
    >
      {children}
    </div>
  );
};
