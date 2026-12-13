'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { serviceCardVariants } from '../../ServiceCard.variants';
import { useServiceCardContext } from '../../ServiceCardProvider';

export type TServiceCardFooterProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Footer = ({ children, ...rest }: TServiceCardFooterProps) => {
  const { variants } = useServiceCardContext('ServiceCard.Footer');
  const classNames = serviceCardVariants(variants);

  return (
    <div
      {...rest}
      className={classNames.footer}
    >
      {children}
    </div>
  );
};
