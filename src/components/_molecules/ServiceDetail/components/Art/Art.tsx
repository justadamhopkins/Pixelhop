import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { serviceDetailVariants } from '../../ServiceDetail.variants';

export type TServiceDetailArtProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Art = ({ children, ...rest }: TServiceDetailArtProps) => {
  const classNames = serviceDetailVariants();

  return (
    <div
      {...rest}
      className={classNames.art}
    >
      {children}
    </div>
  );
};
