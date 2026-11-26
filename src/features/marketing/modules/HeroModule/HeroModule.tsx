import { type MODULE_TYPE } from '@features/page/constants';
import { type TModuleBase } from '@features/page/types';
import { Action, type TAction } from '@features/shared/components/Action';
import { HighlightTitle } from '@features/shared/components/HighlightTitle';
import { type ITileGridItem } from '@molecules/TileGrid';
import { Hero } from '@organisms/Hero';

const tileVariantMap = [
  'primary',
  'accentBlue',
  'accentPink',
  'secondary',
] as const satisfies NonNullable<ITileGridItem['variant']>[];

export type THeroTile = {
  number: string;
  title: string;
  href: string;
};

export type THeroModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.HERO;
  label: string;
  title: string;
  highlight?: string;
  intro: string;
  primaryAction: TAction;
  secondaryAction?: TAction;
  tiles: THeroTile[];
};

const transformTiles = (tiles: THeroTile[]): ITileGridItem[] =>
  tiles.map((tile, index) => ({
    number: tile.number,
    title: tile.title,
    href: tile.href,
    variant: tileVariantMap[index % tileVariantMap.length],
  }));

export const HeroModule = ({
  anchorId,
  label,
  title,
  highlight,
  intro,
  primaryAction,
  secondaryAction,
  tiles,
}: THeroModuleData) => (
  <Hero
    id={anchorId}
    label={label}
    title={
      <HighlightTitle
        title={title}
        highlight={highlight}
      />
    }
    intro={intro}
    tiles={transformTiles(tiles)}
  >
    <Action
      action={primaryAction}
      hasArrow={true}
    />
    {secondaryAction && (
      <Action
        action={secondaryAction}
        variant="secondary"
      />
    )}
  </Hero>
);
