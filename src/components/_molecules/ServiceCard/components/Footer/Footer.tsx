import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { serviceCardVariants } from '../../ServiceCard.variants';

export type TServiceCardFooterProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Footer = ({ children, ...rest }: TServiceCardFooterProps) => {
  const classNames = serviceCardVariants();

  return (
    <div
      {...rest}
      className={classNames.footer}
    >
      {children}
    </div>
  );
};
