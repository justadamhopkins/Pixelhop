'use client';

import { Drawer as BaseDrawer } from '@base-ui/react/drawer';
import { type ReactElement } from 'react';

export interface IDrawerCloseProps {
  render: ReactElement;
}

export const Close = ({ render }: IDrawerCloseProps) => (
  <BaseDrawer.Close render={render} />
);
