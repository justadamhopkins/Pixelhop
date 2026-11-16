import { cx } from '@libs/classRecipe/recipe';
import { type TWithoutClassName } from '@typings/utils';
import { ListRenderer } from '@utilities/ListRenderer';
import Link from 'next/link';
import { type ComponentPropsWithoutRef } from 'react';

import {
  type TTileGridTileVariants,
  type TTileGridVariants,
  tileGridTileVariants,
  tileGridVariants,
} from './TileGrid.variants';

export interface ITileGridItem {
  number: string;
  title: string;
  href: string;
  variant?: TTileGridTileVariants['variant'];
}

export interface ITileGridProps
  extends TTileGridVariants, TWithoutClassName<ComponentPropsWithoutRef<'ul'>> {
  items: ITileGridItem[];
}

export const TileGrid = ({ items, variant, ...rest }: ITileGridProps) => {
  const classNames = tileGridVariants({ variant });

  return (
    <ul
      {...rest}
      className={classNames.root}
    >
      <ListRenderer
        items={items}
        getId={({ item }) => item.href}
        render={({ item }) => (
          <li className={classNames.item}>
            <Link
              href={item.href}
              className={cx(
                classNames.tile,
                tileGridTileVariants({ variant: item.variant }),
              )}
            >
              <span className={classNames.number}>{item.number}</span>
              <span className={classNames.title}>{item.title}</span>
            </Link>
          </li>
        )}
      />
    </ul>
  );
};
