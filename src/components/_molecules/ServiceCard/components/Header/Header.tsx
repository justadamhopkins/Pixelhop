import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { serviceCardVariants } from '../../ServiceCard.variants';

export type TServiceCardHeaderProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Header = ({ children, ...rest }: TServiceCardHeaderProps) => {
  const classNames = serviceCardVariants();

  return (
    <div
      {...rest}
      className={classNames.header}
    >
      {children}
    </div>
  );
};
