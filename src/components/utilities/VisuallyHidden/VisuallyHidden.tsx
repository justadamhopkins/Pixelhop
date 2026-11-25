import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export type TVisuallyHiddenProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'span'>, 'children'>
>;

export const VisuallyHidden = ({ children }: TVisuallyHiddenProps) => (
  <span className="sr-only">{children}</span>
);
