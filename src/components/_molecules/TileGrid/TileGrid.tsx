import { type TWithoutClassName } from '@typings/utils';
import { ListRenderer } from '@utilities/ListRenderer';
import { type ComponentPropsWithoutRef } from 'react';

import { TileLink, type TTileLinkVariants } from './components/TileLink';
import { type TTileGridVariants, tileGridVariants } from './TileGrid.variants';

export interface ITileGridItem {
  number: string;
  title: string;
  href: string;
  variant?: TTileLinkVariants['variant'];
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
            <TileLink
              href={item.href}
              number={item.number}
              title={item.title}
              variant={item.variant}
            />
          </li>
        )}
      />
    </ul>
  );
};
