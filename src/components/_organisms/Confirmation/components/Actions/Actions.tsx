import { type ComponentPropsWithoutRef } from 'react';

import { ActionGroup } from '@atoms/ActionGroup';
import { type TWithoutClassName } from '@typings/utils';

export type TConfirmationActionsProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Actions = ({ children }: TConfirmationActionsProps) => (
  <ActionGroup>{children}</ActionGroup>
);
