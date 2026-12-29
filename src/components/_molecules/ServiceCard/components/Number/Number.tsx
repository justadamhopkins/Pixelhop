import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { serviceCardVariants } from '../../ServiceCard.variants';

export type TServiceCardNumberProps = TWithoutClassName<
  ComponentPropsWithoutRef<'span'>
>;

export const Number = ({ children, ...rest }: TServiceCardNumberProps) => {
  const classNames = serviceCardVariants();

  return (
    <span
      {...rest}
      className={classNames.number}
    >
      {children}
    </span>
  );
};
