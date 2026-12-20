import { BrowserFrame } from '@atoms/BrowserFrame';
import { type TIconName } from '@atoms/Icon';
import { Illustration, type TIllustrationName } from '@atoms/Illustration';
import { type MODULE_TYPE } from '@features/page/constants';
import { type TModuleBase } from '@features/page/types';
import { Action, type TAction } from '@features/shared/components/Action';
import { WordRotate } from '@molecules/WordRotate';
import { Hero } from '@organisms/Hero';

export type THeroBadge = {
  icon: 'BUILT_RIGHT';
  label: string;
};

export type THeroModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.HERO;
  title: string;
  highlightPrefix: string;
  highlights: string[];
  intro: string;
  primaryAction: TAction;
  secondaryAction?: TAction;
  badge: THeroBadge;
  sticker: string;
  art: 'BLOCKS';
};

const badgeIconMap = {
  BUILT_RIGHT: 'sticker-ring',
} satisfies Record<THeroBadge['icon'], TIconName>;

const artIllustrationMap = {
  BLOCKS: 'hero-blocks',
} satisfies Record<THeroModuleData['art'], TIllustrationName>;

export const HeroModule = ({
  anchorId,
  title,
  highlightPrefix,
  highlights,
  intro,
  primaryAction,
  secondaryAction,
  badge,
  sticker,
  art,
}: THeroModuleData) => (
  <Hero
    id={anchorId}
    title={
      <>
        {title}{' '}
        <WordRotate
          prefix={highlightPrefix}
          words={highlights}
        />
      </>
    }
    intro={intro}
  >
    <Hero.Actions>
      <Action
        action={primaryAction}
        size="lg"
        icon="arrow-right"
      />
      {secondaryAction && (
        <Action
          action={secondaryAction}
          variant="secondary"
          size="lg"
        />
      )}
    </Hero.Actions>
    <Hero.Art>
      <Hero.Frame>
        <BrowserFrame>
          <Illustration name={artIllustrationMap[art]} />
        </BrowserFrame>
      </Hero.Frame>
      <Hero.Badge
        icon={badgeIconMap[badge.icon]}
        label={badge.label}
      />
      <Hero.Sticker label={sticker} />
    </Hero.Art>
  </Hero>
);
