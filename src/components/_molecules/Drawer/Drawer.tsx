'use client';

import { Drawer as BaseDrawer } from '@base-ui/react/drawer';
import { type PropsWithChildren } from 'react';

import { Close } from './components/Close';
import { Popup } from './components/Popup';
import { Title } from './components/Title';
import { Trigger } from './components/Trigger';

export interface IDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const Drawer = ({
  open,
  onOpenChange,
  children,
}: PropsWithChildren<IDrawerProps>) => (
  <BaseDrawer.Root
    open={open}
    swipeDirection="right"
    onOpenChange={nextOpen => onOpenChange(nextOpen)}
  >
    {children}
  </BaseDrawer.Root>
);

Drawer.Trigger = Trigger;
Drawer.Popup = Popup;
Drawer.Title = Title;
Drawer.Close = Close;
