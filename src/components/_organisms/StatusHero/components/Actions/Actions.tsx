import { type ComponentPropsWithoutRef } from 'react';

import { ActionGroup } from '@atoms/ActionGroup';
import { type TWithoutClassName } from '@typings/utils';

export type TStatusHeroActionsProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Actions = ({ children }: TStatusHeroActionsProps) => (
  <div className="sm:col-start-2 sm:row-start-1">
    <ActionGroup>{children}</ActionGroup>
  </div>
);
