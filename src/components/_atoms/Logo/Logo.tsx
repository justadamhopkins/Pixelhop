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
        <svg
          viewBox="0 0 40 40"
          className={classNames.mark}
        >
          <circle
            cx={20}
            cy={20}
            r={18.5}
            strokeWidth={3}
            className={classNames.face}
          />
          <path
            d="M14 9.5h3v9h-3zM23 9.5h3v9h-3zM11 18.5h18v3H11zM11 21.5h3v3h-3zM17 21.5h6v3h-6zM26 21.5h3v3h-3zM11 24.5h18v3H11zM14 27.5h12v3H14z"
            className={classNames.pixel}
          />
        </svg>
      )}
      {layout !== 'mark' && (
        <span className={classNames.wordmark}>Pixelhop</span>
      )}
    </span>
  );
};
