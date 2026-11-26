import { type TWithoutClassName } from '@typings/utils';
import { ListRenderer } from '@utilities/ListRenderer';
import { type ComponentPropsWithoutRef } from 'react';

import { TileItem, type TTileItemVariants } from './components/TileItem';
import { type TTileGridVariants, tileGridVariants } from './TileGrid.variants';

export interface ITileGridItem {
  number: string;
  title: string;
  href: string;
  variant?: TTileItemVariants['variant'];
}

export interface ITileGridProps
  extends TTileGridVariants, TWithoutClassName<ComponentPropsWithoutRef<'ul'>> {
  items: ITileGridItem[];
}

export const TileGrid = ({ items, variant, ...rest }: ITileGridProps) => {
  return (
    <div className="@container">
      <ul
        {...rest}
        className={tileGridVariants({ variant })}
      >
        <ListRenderer
          items={items}
          getId={({ item }) => item.number}
          render={({ item }) => (
            <TileItem
              href={item.href}
              number={item.number}
              title={item.title}
              variant={item.variant}
            />
          )}
        />
      </ul>
    </div>
  );
};
