import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import {
  type TPlaceholderVariants,
  placeholderVariants,
} from './Placeholder.variants';

export interface IPlaceholderProps
  extends
    TPlaceholderVariants,
    TWithoutClassName<Omit<ComponentPropsWithoutRef<'div'>, 'children'>> {
  label: string;
}

/** Dashed means missing. `label` names what goes here, e.g. "[Studio photo]". */
export const Placeholder = ({
  label,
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
      <span className={classNames.label}>{label}</span>
    </div>
  );
};
