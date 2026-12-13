'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { serviceCardVariants } from '../../ServiceCard.variants';
import { useServiceCardContext } from '../../ServiceCardProvider';

export type TServiceCardArtProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Art = ({ children, ...rest }: TServiceCardArtProps) => {
  const { variants } = useServiceCardContext('ServiceCard.Art');
  const classNames = serviceCardVariants(variants);

  return (
    <div
      {...rest}
      className={classNames.art}
    >
      {children}
    </div>
  );
};
