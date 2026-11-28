'use client';

import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { dialogVariants, type TDialogVariants } from '../../Dialog.variants';

export interface IDialogPopupProps
  extends
    TDialogVariants,
    TWithoutClassName<Pick<ComponentPropsWithoutRef<'div'>, 'children'>> {}

export const Popup = ({ side, variant, children }: IDialogPopupProps) => {
  const classNames = dialogVariants({ side, variant });

  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className={classNames.backdrop} />
      <BaseDialog.Popup className={classNames.popup}>
        {children}
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  );
};
