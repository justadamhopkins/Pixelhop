import { type ComponentPropsWithoutRef, type ReactNode } from 'react';

import { type TMaybeUndefined, type TWithoutClassName } from '@typings/utils';

import { Oval } from './components/Oval';
import { Ring } from './components/Ring';
import { type IStickerLayoutProps } from './components/types';
import { type TStickerVariants, stickerVariants } from './Sticker.variants';

const STICKER_LAYOUTS = {
  OVAL: Oval,
  STAMP: Ring,
  RING: Ring,
} satisfies Record<
  Uppercase<NonNullable<TStickerVariants['layout']>>,
  (props: IStickerLayoutProps) => ReactNode
>;

export interface IStickerProps
  extends
    Omit<TStickerVariants, 'tilt'>,
    TWithoutClassName<Omit<ComponentPropsWithoutRef<'span'>, 'children'>> {
  label: string;
  /** Defaults to right for ovals, left otherwise. */
  tilt?: TMaybeUndefined<TStickerVariants['tilt']>;
  /** Pass `false` when the words matter to the page. */
  isDecorative?: boolean;
}

export const Sticker = ({
  label,
  variant,
  layout = 'oval',
  tilt = layout === 'oval' ? 'right' : 'left',
  isDecorative = true,
  ...rest
}: IStickerProps) => {
  const classNames = stickerVariants({ variant, layout, tilt });
  const Layout =
    STICKER_LAYOUTS[layout.toUpperCase() as keyof typeof STICKER_LAYOUTS];

  return (
    <span
      {...rest}
      aria-hidden={isDecorative || undefined}
      className={classNames.root}
    >
      <Layout classNames={classNames}>{label}</Layout>
    </span>
  );
};
