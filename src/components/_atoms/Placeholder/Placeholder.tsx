import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import {
  type TPlaceholderVariants,
  placeholderVariants,
} from './Placeholder.variants';

export interface IPlaceholderProps
  extends
    TPlaceholderVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'div'>> {}

/** Dashed means missing. `children` names what goes here, e.g. "[Studio photo]". */
export const Placeholder = ({
  children,
  variant,
  layout,
  ...rest
}: IPlaceholderProps) => {
  const classNames = placeholderVariants({ variant, layout });

  return (
    <div
      {...rest}
      className={classNames.root}
    >
      <span className={classNames.label}>{children}</span>
    </div>
  );
};
