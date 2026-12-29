import Link from 'next/link';
import { type ComponentPropsWithoutRef } from 'react';

import { Logo, type ILogoProps } from '@atoms/Logo';
import { type TWithoutClassName } from '@typings/utils';

import { type TSiteLogoVariants, siteLogoVariants } from './SiteLogo.variants';

export interface ISiteLogoProps
  extends
    TSiteLogoVariants,
    Pick<ILogoProps, 'layout' | 'size'>,
    TWithoutClassName<Omit<ComponentPropsWithoutRef<typeof Link>, 'href'>> {
  /** Accessible name of the link, e.g. "Pixelhop home". */
  label: string;
  href?: string;
}

export const SiteLogo = ({
  label,
  href = '/',
  variant,
  layout,
  size,
  ...rest
}: ISiteLogoProps) => (
  <Link
    {...rest}
    href={href}
    aria-label={label}
    className={siteLogoVariants({ variant })}
  >
    <Logo
      isDecorative={true}
      variant={variant}
      layout={layout}
      size={size}
    />
  </Link>
);
