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
          <rect
            x={4}
            y={4}
            width={36}
            height={36}
            className={classNames.shadow}
          />
          <rect
            x={1.5}
            y={1.5}
            width={33}
            height={33}
            strokeWidth={3}
            className={classNames.face}
          />
          <rect
            x={7}
            y={23}
            width={6}
            height={6}
            className={classNames.pixel}
          />
          <rect
            x={15}
            y={15}
            width={6}
            height={6}
            className={classNames.pixel}
          />
          <rect
            x={23}
            y={7}
            width={6}
            height={6}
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
