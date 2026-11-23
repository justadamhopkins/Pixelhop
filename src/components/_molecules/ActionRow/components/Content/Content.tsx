import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import {
  type TActionRowVariants,
  actionRowVariants,
} from '../../ActionRow.variants';

export type TActionRowContentProps = Pick<TActionRowVariants, 'variant'> &
  TWithoutClassName<Pick<ComponentPropsWithoutRef<'div'>, 'children'>>;

export const Content = ({ variant, children }: TActionRowContentProps) => {
  const classNames = actionRowVariants({ variant });

  return <div className={classNames.content}>{children}</div>;
};
