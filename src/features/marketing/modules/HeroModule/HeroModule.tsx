import { type MODULE_TYPE } from '@features/page/constants';
import { type IModuleBase } from '@features/page/types';
import { Action, type IActionData } from '@features/shared/components/Action';
import { TitleWithHighlight } from '@features/shared/components/TitleWithHighlight';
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

export const HeroModule = ({
  anchorId,
  label,
  title,
  highlight,
  intro,
  primaryAction,
  secondaryAction,
  tiles,
}: IHeroModuleData) => {
  const tileItems = tiles.map((tile, index) => ({
    number: tile.number,
    title: tile.title,
    href: tile.href,
    variant: tileVariantMap[index % tileVariantMap.length],
  }));

  return (
    <Hero
      id={anchorId}
      label={label}
      title={
        <TitleWithHighlight
          title={title}
          highlight={highlight}
        />
      }
      intro={intro}
      tiles={tileItems}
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
};
