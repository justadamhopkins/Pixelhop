'use client';

import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { serviceDetailVariants } from '../../ServiceDetail.variants';
import { useServiceDetailContext } from '../../ServiceDetailProvider';

export type TServiceDetailContentProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Content = ({ children, ...rest }: TServiceDetailContentProps) => {
  const { variants } = useServiceDetailContext('ServiceDetail.Content');
  const classNames = serviceDetailVariants(variants);

  return (
    <div
      {...rest}
      className={classNames.content}
    >
      {children}
    </div>
  );
};
