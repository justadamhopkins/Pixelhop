import { Icon } from '@atoms/Icon';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { type TLogoVariants, logoVariants } from './Logo.variants';

export interface ILogoProps
  extends TLogoVariants, TWithoutClassName<ComponentPropsWithoutRef<'span'>> {
  /**
   * Accessible name. Defaults to "Pixelhop". Pass `""` when the logo is
   * decorative (e.g. a link or heading next to it already names the brand).
   */
  label?: string;
}

export const Logo = ({
  label = 'Pixelhop',
  variant,
  layout = 'full',
  size,
  ...rest
}: ILogoProps) => {
  const classNames = logoVariants({ variant, layout, size });
  const ariaProps = label
    ? { role: 'img', 'aria-label': label }
    : { 'aria-hidden': true };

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
