'use client';

import { Drawer as BaseDrawer } from '@base-ui/react/drawer';
import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { drawerVariants, type TDrawerVariants } from '../../Drawer.variants';

export interface IDrawerPopupProps
  extends
    TDrawerVariants,
    TWithoutClassName<Pick<ComponentPropsWithoutRef<'div'>, 'children'>> {}

export const Popup = ({ side, variant, children }: IDrawerPopupProps) => {
  const classNames = drawerVariants({ side, variant });

  return (
    <BaseDrawer.Portal>
      <BaseDrawer.Backdrop className={classNames.backdrop} />
      <BaseDrawer.Viewport className={classNames.viewport}>
        <BaseDrawer.Popup className={classNames.popup}>
          {children}
        </BaseDrawer.Popup>
      </BaseDrawer.Viewport>
    </BaseDrawer.Portal>
  );
};
