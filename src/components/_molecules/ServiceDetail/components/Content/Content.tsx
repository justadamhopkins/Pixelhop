import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { serviceDetailVariants } from '../../ServiceDetail.variants';

export type TServiceDetailContentProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Content = ({ children, ...rest }: TServiceDetailContentProps) => {
  const classNames = serviceDetailVariants();

  return (
    <div
      {...rest}
      className={classNames.content}
    >
      {children}
    </div>
  );
};
