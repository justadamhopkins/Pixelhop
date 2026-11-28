'use client';

import { Dialog } from '@molecules/Dialog';
import { type ReactElement } from 'react';

export interface IOffcanvasMenuTriggerProps {
  render: ReactElement;
}

export const Trigger = ({ render }: IOffcanvasMenuTriggerProps) => (
  <Dialog.Trigger render={render} />
);
