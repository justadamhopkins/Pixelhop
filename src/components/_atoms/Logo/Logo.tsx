import { type TLogoVariants, logoVariants } from './Logo.variants';

export interface ILogoProps extends TLogoVariants {
  label?: string;
}

export const Logo = ({ label, variant, layout = 'full' }: ILogoProps) => {
  const classNames = logoVariants({ variant, layout });
  const ariaProps = label
    ? { role: 'img', 'aria-label': label }
    : { 'aria-hidden': true };

  return (
    <span
      {...ariaProps}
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
        <span className={classNames.wordmark}>PIXELHOP</span>
      )}
    </span>
  );
};
