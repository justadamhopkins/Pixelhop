'use client';

import { Drawer as BaseDrawer } from '@base-ui/react/drawer';
import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

export type TDrawerTitleProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'h2'>, 'children'>
>;

export const Title = ({ children }: TDrawerTitleProps) => (
  <BaseDrawer.Title>{children}</BaseDrawer.Title>
);
