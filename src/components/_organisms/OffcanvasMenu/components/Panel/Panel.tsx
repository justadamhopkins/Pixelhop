'use client';

import { Dialog } from '@molecules/Dialog';
import { type TWithoutClassName } from '@typings/utils';
import { VisuallyHidden } from '@utilities/VisuallyHidden';
import { type ComponentPropsWithoutRef } from 'react';

export interface IOffcanvasMenuPanelProps extends TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
> {
  title: string;
}

export const Panel = ({ title, children }: IOffcanvasMenuPanelProps) => (
  <Dialog.Popup>
    <Dialog.Title>
      <VisuallyHidden>{title}</VisuallyHidden>
    </Dialog.Title>
    {children}
  </Dialog.Popup>
);
