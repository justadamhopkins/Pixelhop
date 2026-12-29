import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { serviceDetailVariants } from '../../ServiceDetail.variants';

export type TServiceDetailTextProps = TWithoutClassName<
  ComponentPropsWithoutRef<'p'>
>;

export const Text = ({ children, ...rest }: TServiceDetailTextProps) => {
  const classNames = serviceDetailVariants();

  return (
    <p
      {...rest}
      className={classNames.text}
    >
      {children}
    </p>
  );
};
