import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

export type TSplitSectionArtProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Art = ({ children }: TSplitSectionArtProps) => (
  <div className="relative">{children}</div>
);
