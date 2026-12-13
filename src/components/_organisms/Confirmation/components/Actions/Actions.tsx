import { ActionGroup } from '@atoms/ActionGroup';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export type TConfirmationActionsProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Actions = ({ children }: TConfirmationActionsProps) => (
  <ActionGroup>{children}</ActionGroup>
);
