import { type ComponentPropsWithoutRef } from 'react';

import { Icon } from '@atoms/Icon';
import { type TWithoutClassName } from '@typings/utils';

import { type TLogoVariants, logoVariants } from './Logo.variants';

export interface ILogoProps
  extends TLogoVariants, TWithoutClassName<ComponentPropsWithoutRef<'span'>> {
  label?: string;
  isDecorative?: boolean;
}

export const Logo = ({
  label = 'Pixelhop',
  isDecorative,
  variant,
  layout = 'full',
  size,
  ...rest
}: ILogoProps) => {
  const classNames = logoVariants({ variant, layout, size });
  const ariaProps = isDecorative
    ? { 'aria-hidden': true }
    : { role: 'img', 'aria-label': label };

  return (
    <span
      {...ariaProps}
      {...rest}
      className={classNames.root}
    >
      {layout !== 'wordmark' && (
        <span className={classNames.mark}>
          <Icon
            name="bunny-teal"
            size="inherit"
          />
        </span>
      )}
      {layout !== 'mark' && (
        <span className={classNames.wordmark}>Pixelhop</span>
      )}
    </span>
  );
};
