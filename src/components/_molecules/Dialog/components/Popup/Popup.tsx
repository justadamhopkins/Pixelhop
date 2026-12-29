'use client';

import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { dialogVariants, type TDialogVariants } from '../../Dialog.variants';

export interface IDialogPopupProps
  extends
    TDialogVariants,
    TWithoutClassName<Pick<ComponentPropsWithoutRef<'div'>, 'children'>> {}

export const Popup = ({ variant, children }: IDialogPopupProps) => {
  const classNames = dialogVariants({ variant });

  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className={classNames.backdrop} />
      <BaseDialog.Viewport className={classNames.viewport}>
        <BaseDialog.Popup className={classNames.popup}>
          {children}
        </BaseDialog.Popup>
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  );
};
