import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef, type ReactNode } from 'react';

import {
  type TActionRowVariants,
  actionRowVariants,
} from './ActionRow.variants';

export interface IActionRowProps
  extends
    TActionRowVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'div'>> {
  actions: ReactNode;
}

export const ActionRow = ({
  actions,
  variant,
  children,
  ...rest
}: IActionRowProps) => {
  const classNames = actionRowVariants({ variant });

  return (
    <div
      {...rest}
      className={classNames.root}
    >
      <div className={classNames.content}>{children}</div>
      <div className={classNames.actions}>{actions}</div>
    </div>
  );
};
