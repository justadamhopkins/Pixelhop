'use client';

import { Drawer as BaseDrawer } from '@base-ui/react/drawer';
import { type ReactElement } from 'react';

export interface IDrawerTriggerProps {
  render: ReactElement;
}

export const Trigger = ({ render }: IDrawerTriggerProps) => (
  <BaseDrawer.Trigger render={render} />
);
