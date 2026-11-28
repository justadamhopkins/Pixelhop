'use client';

import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { type PropsWithChildren } from 'react';

import { Close } from './components/Close';
import { Popup } from './components/Popup';
import { Title } from './components/Title';
import { Trigger } from './components/Trigger';

export interface IDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const Dialog = ({
  open,
  onOpenChange,
  children,
}: PropsWithChildren<IDialogProps>) => (
  <BaseDialog.Root
    open={open}
    onOpenChange={nextOpen => onOpenChange(nextOpen)}
  >
    {children}
  </BaseDialog.Root>
);

Dialog.Trigger = Trigger;
Dialog.Popup = Popup;
Dialog.Title = Title;
Dialog.Close = Close;
