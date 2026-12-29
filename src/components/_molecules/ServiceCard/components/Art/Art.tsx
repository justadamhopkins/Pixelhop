import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { serviceCardVariants } from '../../ServiceCard.variants';

export type TServiceCardArtProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Art = ({ children, ...rest }: TServiceCardArtProps) => {
  const classNames = serviceCardVariants();

  return (
    <div
      {...rest}
      className={classNames.art}
    >
      {children}
    </div>
  );
};
