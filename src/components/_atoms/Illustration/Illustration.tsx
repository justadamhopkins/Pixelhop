import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { illustrationVariants } from './Illustration.variants';
import Branding from './illustrations/branding.inline.svg';
import Bunny from './illustrations/bunny.inline.svg';
import Care from './illustrations/care.inline.svg';
import HeroBlocks from './illustrations/hero-blocks.inline.svg';
import WebsiteDesign from './illustrations/website-design.inline.svg';
import WebsiteDevelopment from './illustrations/website-development.inline.svg';

const INLINE_ILLUSTRATION_MAP = {
  bunny: Bunny,
  'website-design': WebsiteDesign,
  'website-development': WebsiteDevelopment,
  branding: Branding,
  care: Care,
  'hero-blocks': HeroBlocks,
};

export type TIllustrationName = keyof typeof INLINE_ILLUSTRATION_MAP;

export const ILLUSTRATION_NAMES = Object.keys(
  INLINE_ILLUSTRATION_MAP,
) as TIllustrationName[];

export interface IIllustrationProps extends TWithoutClassName<
  ComponentPropsWithoutRef<'svg'>
> {
  name: TIllustrationName;
  /** Accessible name. Without it the illustration is hidden from assistive tech. */
  label?: string;
}

export const Illustration = ({ name, label, ...rest }: IIllustrationProps) => {
  const IllustrationComponent = INLINE_ILLUSTRATION_MAP[name];
  const ariaProps = label
    ? { role: 'img', 'aria-label': label }
    : { 'aria-hidden': true };

  return (
    <IllustrationComponent
      {...ariaProps}
      {...rest}
      className={illustrationVariants()}
    />
  );
};
