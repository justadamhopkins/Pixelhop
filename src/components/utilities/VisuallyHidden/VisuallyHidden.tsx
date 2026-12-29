import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

export type TVisuallyHiddenProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'span'>, 'children'>
>;

export const VisuallyHidden = ({ children }: TVisuallyHiddenProps) => (
  <span className="sr-only">{children}</span>
);
