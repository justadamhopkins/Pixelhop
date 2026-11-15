import { Icon, type TIconName } from '@atoms/Icon';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import {
  type TIconButtonVariants,
  iconButtonVariants,
} from './IconButton.variants';

export type TIconButtonProps<C extends ElementType = 'button'> =
  TPolymorphicProps<
    C,
    TIconButtonVariants & {
      icon: TIconName;
      label: string;
      children?: never;
    }
  >;

export const IconButton = <C extends ElementType = 'button'>({
  as,
  icon,
  label,
  variant,
  ...rest
}: TIconButtonProps<C>) => {
  const Component: ElementType = as ?? 'button';

  return (
    <Component
      {...(Component === 'button' && { type: 'button' })}
      {...rest}
      aria-label={label}
      className={iconButtonVariants({ variant })}
    >
      <Icon name={icon} />
    </Component>
  );
};
