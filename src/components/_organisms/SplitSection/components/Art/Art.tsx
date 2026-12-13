import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export type TSplitSectionArtProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Art = ({ children }: TSplitSectionArtProps) => (
  <div className="relative">{children}</div>
);
