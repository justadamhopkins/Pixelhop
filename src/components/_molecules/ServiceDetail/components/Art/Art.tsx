'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { serviceDetailVariants } from '../../ServiceDetail.variants';
import { useServiceDetailContext } from '../../ServiceDetailProvider';

export type TServiceDetailArtProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Art = ({ children, ...rest }: TServiceDetailArtProps) => {
  const { variants } = useServiceDetailContext('ServiceDetail.Art');
  const classNames = serviceDetailVariants(variants);

  return (
    <div
      {...rest}
      className={classNames.art}
    >
      {children}
    </div>
  );
};
