import { type TWithoutClassName } from '@typings/utils';
import Link from 'next/link';
import { type ComponentPropsWithoutRef } from 'react';

import { type TTileLinkVariants, tileLinkVariants } from './TileLink.variants';

export interface ITileLinkProps
  extends
    TTileLinkVariants,
    TWithoutClassName<
      Omit<ComponentPropsWithoutRef<typeof Link>, 'title' | 'children'>
    > {
  number: string;
  title: string;
}

export const TileLink = ({
  number,
  title,
  variant,
  ...rest
}: ITileLinkProps) => {
  const classNames = tileLinkVariants({ variant });

  return (
    <Link
      {...rest}
      className={classNames.root}
    >
      <span className={classNames.number}>{number}</span>
      <span className="sr-only">: </span>
      <span className={classNames.title}>{title}</span>
    </Link>
  );
};
