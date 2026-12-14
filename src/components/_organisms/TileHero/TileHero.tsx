import { Logo } from '@atoms/Logo';
import { Tile, type TTileVariants } from '@atoms/Tile';
import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { ListRenderer } from '@utilities/ListRenderer';
import { VisuallyHidden } from '@utilities/VisuallyHidden';
import { type ComponentPropsWithoutRef } from 'react';

import { tileHeroVariants } from './TileHero.variants';

export interface ITileHeroProps extends TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'section'>, 'children'>
> {
  variant?: Exclude<TSectionLayoutVariants['variant'], 'onInk'>;
  word: string;
  intro?: string;
}

export const TileHero = ({ variant, word, intro, ...rest }: ITileHeroProps) => {
  const classNames = tileHeroVariants();
  const words = word.split(' ').filter(Boolean);
  const rows = words.map((text, rowIndex) => {
    const offset = words.slice(0, rowIndex).join('').length;

    return {
      text,
      letters: Array.from(text).map((letter, index) => ({
        letter,
        delay: ((offset + index) % 12) as TTileVariants['delay'],
      })),
    };
  });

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
                        delay={item.delay}
                        variant={index % 2 === 0 ? 'primary' : 'secondary'}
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
                        label=""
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
