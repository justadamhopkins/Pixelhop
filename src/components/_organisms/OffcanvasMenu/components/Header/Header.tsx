'use client';

import { Dialog } from '@molecules/Dialog';
import { IconButton } from '@molecules/IconButton';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { offcanvasMenuVariants } from '../../OffcanvasMenu.variants';

export interface IOffcanvasMenuHeaderProps extends TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
> {
  closeLabel: string;
}

export const Header = ({ closeLabel, children }: IOffcanvasMenuHeaderProps) => {
  const classNames = offcanvasMenuVariants();

  return (
    <div className={classNames.header}>
      {children}
      <Dialog.Close
        render={
          <IconButton
            icon="close"
            variant="primary"
            label={closeLabel}
          />
        }
      />
    </div>
  );
};
