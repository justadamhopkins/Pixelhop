import { type ComponentPropsWithoutRef } from 'react';

import { Logo } from '@atoms/Logo';
import { Tile, type TTileVariants } from '@atoms/Tile';
import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TMaybeUndefined, type TWithoutClassName } from '@typings/utils';
import { ListRenderer } from '@utilities/ListRenderer';
import { VisuallyHidden } from '@utilities/VisuallyHidden';

import { tileHeroVariants } from './TileHero.variants';

export interface ITileHeroProps extends TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'section'>, 'children'>
> {
  variant?: Exclude<TSectionLayoutVariants['variant'], 'onInk'>;
  word: string;
  /** Tile colours per row and letter; letters left out alternate. */
  pattern?: TMaybeUndefined<NonNullable<TTileVariants['variant']>[][]>;
  intro?: TMaybeUndefined<string>;
}

export const TileHero = ({
  variant,
  word,
  pattern,
  intro,
  ...rest
}: ITileHeroProps) => {
  const classNames = tileHeroVariants();
  const rows = word
    .split(' ')
    .filter(Boolean)
    .map(text => ({
      text,
      letters: Array.from(text).map(letter => ({ letter })),
    }));

  return (
    <SectionLayout
      {...rest}
      variant={variant}
      size="sm"
    >
      <h1>
        <VisuallyHidden>{word}</VisuallyHidden>
        <span
          aria-hidden="true"
          className={classNames.tiles}
        >
          <ListRenderer
            items={rows}
            render={({ item: row, index: rowIndex }) => (
              <span className={classNames.row}>
                <ListRenderer
                  items={row.letters}
                  render={({ item, index }) => (
                    <span className={classNames.cell}>
                      <Tile
                        letter={item.letter}
                        size="fluid"
                        variant={
                          pattern?.[rowIndex]?.[index] ??
                          (index % 2 === 0 ? 'primary' : 'secondary')
                        }
                      />
                    </span>
                  )}
                />
                {rowIndex === 0 && (
                  <span className={classNames.cell}>
                    <span className={classNames.bunny}>
                      <Logo
                        layout="mark"
                        size="inherit"
                        variant="onInk"
                        isDecorative={true}
                      />
                    </span>
                  </span>
                )}
              </span>
            )}
          />
        </span>
      </h1>
      {intro && <p className={classNames.intro}>{intro}</p>}
    </SectionLayout>
  );
};
