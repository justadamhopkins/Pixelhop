'use client';

import { Dialog } from '@molecules/Dialog';
import { IconButton } from '@molecules/IconButton';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { offcanvasMenuHeaderVariants } from '../../OffcanvasMenu.variants';

export interface IOffcanvasMenuHeaderProps extends TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
> {
  closeLabel: string;
}

export const Header = ({ closeLabel, children }: IOffcanvasMenuHeaderProps) => (
  <div className={offcanvasMenuHeaderVariants()}>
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
