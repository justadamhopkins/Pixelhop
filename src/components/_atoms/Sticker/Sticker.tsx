import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef, type ReactNode } from 'react';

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
  const classNames = stickerVariants({ variant, layout });
  const Layout =
    STICKER_LAYOUTS[layout.toUpperCase() as keyof typeof STICKER_LAYOUTS];

  return (
    <span
      {...rest}
      aria-hidden={isDecorative || undefined}
      className={classNames.root}
    >
      <Layout classNames={classNames}>{children}</Layout>
    </span>
  );
};
