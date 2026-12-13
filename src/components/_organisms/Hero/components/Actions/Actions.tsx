import { ActionGroup } from '@atoms/ActionGroup';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export type THeroActionsProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Actions = ({ children }: THeroActionsProps) => (
  <div className="lg:col-start-1">
    <ActionGroup>{children}</ActionGroup>
  </div>
);
