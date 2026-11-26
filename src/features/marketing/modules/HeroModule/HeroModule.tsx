import { type MODULE_TYPE } from '@features/page/constants';
import { type IModuleBase } from '@features/page/types';
import { Action, type IActionData } from '@features/shared/components/Action';
import { HighlightTitle } from '@features/shared/components/HighlightTitle';
import { type ITileGridItem } from '@molecules/TileGrid';
import { Hero } from '@organisms/Hero';

const tileVariantMap = [
  'primary',
  'accentBlue',
  'accentPink',
  'secondary',
] as const satisfies NonNullable<ITileGridItem['variant']>[];

export interface IHeroModuleData extends IModuleBase {
  type: typeof MODULE_TYPE.HERO;
  label: string;
  title: string;
  highlight?: string;
  intro: string;
  primaryAction: IActionData;
  secondaryAction?: IActionData;
  tiles: { number: string; title: string; href: string }[];
}

const adaptTiles = (tiles: IHeroModuleData['tiles']): ITileGridItem[] =>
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
}: IHeroModuleData) => (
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
    tiles={adaptTiles(tiles)}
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
