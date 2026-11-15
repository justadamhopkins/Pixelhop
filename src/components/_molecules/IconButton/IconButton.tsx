import { Icon, type TIconName } from '@atoms/Icon';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import {
  type TIconButtonVariants,
  iconButtonVariants,
} from './IconButton.variants';

export interface IIconButtonProps
  extends
    TIconButtonVariants,
    TWithoutClassName<Omit<ComponentPropsWithoutRef<'button'>, 'children'>> {
  icon: TIconName;
  /** Accessible name, rendered as `aria-label`. */
  label: string;
}

export const IconButton = ({
  icon,
  label,
  variant,
  type = 'button',
  ...rest
}: IIconButtonProps) => (
  <button
    {...rest}
    type={type}
    aria-label={label}
    className={iconButtonVariants({ variant })}
  >
    <Icon name={icon} />
  </button>
);
