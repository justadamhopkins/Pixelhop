import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import {
  type TActionGroupVariants,
  actionGroupVariants,
} from './ActionGroup.variants';

export type TActionGroupProps = TActionGroupVariants &
  TWithoutClassName<Pick<ComponentPropsWithoutRef<'div'>, 'children'>>;

export const ActionGroup = ({ layout, children }: TActionGroupProps) => (
  <div className={actionGroupVariants({ layout })}>{children}</div>
);
