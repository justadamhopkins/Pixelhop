'use client';

import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { type ReactElement } from 'react';

export interface IDialogCloseProps {
  render: ReactElement;
}

export const Close = ({ render }: IDialogCloseProps) => (
  <BaseDialog.Close render={render} />
);
