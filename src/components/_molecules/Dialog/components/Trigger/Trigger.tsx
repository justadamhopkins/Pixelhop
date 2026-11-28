'use client';

import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { type ReactElement } from 'react';

export interface IDialogTriggerProps {
  render: ReactElement;
}

export const Trigger = ({ render }: IDialogTriggerProps) => (
  <BaseDialog.Trigger render={render} />
);
