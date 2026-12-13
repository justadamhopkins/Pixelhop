import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef, useId } from 'react';

import { type TStickerVariants, stickerVariants } from './Sticker.variants';

export interface IStickerProps
  extends
    TStickerVariants,
    TWithoutClassName<Omit<ComponentPropsWithoutRef<'span'>, 'children'>> {
  children: string;
  /** Pass `false` when the words matter to the page. */
  isDecorative?: boolean;
}

export const Sticker = ({
  children,
  variant,
  layout = 'oval',
  isDecorative = true,
  ...rest
}: IStickerProps) => {
  const ringId = useId();
  const classNames = stickerVariants({ variant, layout });

  return (
    <span
      {...rest}
      aria-hidden={isDecorative || undefined}
      className={classNames.root}
    >
      {layout === 'oval' ? (
        children
      ) : (
        <svg
          viewBox="0 0 100 100"
          className={classNames.svg}
        >
          <defs>
            <path
              id={ringId}
              d="M50,50 m-35,0 a35,35 0 1,1 70,0 a35,35 0 1,1 -70,0"
            />
          </defs>
          <circle
            cx={50}
            cy={50}
            r={47}
            className={classNames.outer}
          />
          <circle
            cx={50}
            cy={50}
            r={23}
            className={classNames.inner}
          />
          <text className={classNames.text}>
            <textPath
              href={`#${ringId}`}
              textLength={214}
              lengthAdjust="spacing"
            >
              {children}
            </textPath>
          </text>
          <rect
            x={40}
            y={53}
            width={6}
            height={6}
            className={classNames.pixel}
          />
          <rect
            x={46}
            y={47}
            width={6}
            height={6}
            className={classNames.pixel}
          />
          <rect
            x={52}
            y={41}
            width={6}
            height={6}
            className={classNames.pixel}
          />
        </svg>
      )}
    </span>
  );
};
