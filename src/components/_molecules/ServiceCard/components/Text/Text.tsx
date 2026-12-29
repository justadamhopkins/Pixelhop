import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { serviceCardVariants } from '../../ServiceCard.variants';

export type TServiceCardTextProps = TWithoutClassName<
  ComponentPropsWithoutRef<'p'>
>;

export const Text = ({ children, ...rest }: TServiceCardTextProps) => {
  const classNames = serviceCardVariants();

  return (
    <p
      {...rest}
      className={classNames.text}
    >
      {children}
    </p>
  );
};
