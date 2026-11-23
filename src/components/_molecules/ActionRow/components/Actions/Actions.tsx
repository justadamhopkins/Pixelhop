import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import {
  type TActionRowVariants,
  actionRowVariants,
} from '../../ActionRow.variants';

export type TActionRowActionsProps = Pick<TActionRowVariants, 'layout'> &
  TWithoutClassName<Pick<ComponentPropsWithoutRef<'div'>, 'children'>>;

export const Actions = ({ layout, children }: TActionRowActionsProps) => {
  const classNames = actionRowVariants({ layout });

  return <div className={classNames.actions}>{children}</div>;
};
