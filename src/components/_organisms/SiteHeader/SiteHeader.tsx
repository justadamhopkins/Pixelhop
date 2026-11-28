import { Container } from '@atoms/Container';
import { HeadRoom, type THeadRoomVariants } from '@molecules/HeadRoom';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import {
  type TSiteHeaderVariants,
  siteHeaderVariants,
} from './SiteHeader.variants';

const SITE_HEADER_TO_HEAD_ROOM_VARIANT = {
  primary: 'primary',
} as const satisfies Record<
  NonNullable<TSiteHeaderVariants['variant']>,
  THeadRoomVariants['variant']
>;

export interface ISiteHeaderProps
  extends
    TSiteHeaderVariants,
    TWithoutClassName<Pick<ComponentPropsWithoutRef<'div'>, 'children'>> {}

export const SiteHeader = ({
  variant = 'primary',
  children,
}: ISiteHeaderProps) => {
  const classNames = siteHeaderVariants({ variant });

  return (
    <HeadRoom variant={SITE_HEADER_TO_HEAD_ROOM_VARIANT[variant]}>
      <Container>
        <div className={classNames.inner}>{children}</div>
      </Container>
    </HeadRoom>
  );
};
