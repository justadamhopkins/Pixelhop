'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { serviceDetailVariants } from '../../ServiceDetail.variants';
import { useServiceDetailContext } from '../../ServiceDetailProvider';

export type TServiceDetailTextProps = TWithoutClassName<
  ComponentPropsWithoutRef<'p'>
>;

export const Text = ({ children, ...rest }: TServiceDetailTextProps) => {
  const { variants } = useServiceDetailContext('ServiceDetail.Text');
  const classNames = serviceDetailVariants(variants);

  return (
    <p
      {...rest}
      className={classNames.text}
    >
      {children}
    </p>
  );
};
