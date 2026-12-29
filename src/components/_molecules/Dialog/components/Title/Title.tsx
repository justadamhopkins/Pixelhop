'use client';

import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

export type TDialogTitleProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'h2'>, 'children'>
>;

export const Title = ({ children }: TDialogTitleProps) => (
  <BaseDialog.Title>{children}</BaseDialog.Title>
);
