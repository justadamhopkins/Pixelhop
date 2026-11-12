import { type VariantsOf } from '@lynstack/class-recipe';

import { logoVariants } from './Logo.variants';

export interface ILogoProps extends VariantsOf<typeof logoVariants> {
  label?: string;
}

export const Logo = ({ label, variant = 'primary', tone }: ILogoProps) => {
  const classNames = logoVariants({ variant, tone });
  const ariaProps = label
    ? { role: 'img', 'aria-label': label }
    : { 'aria-hidden': true };

  return (
    <span
      {...ariaProps}
      className={classNames.root}
    >
      {variant !== 'wordmark' && (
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
      {variant !== 'mark' && (
        <span className={classNames.wordmark}>PIXELHOP</span>
      )}
    </span>
  );
};
