import { BrowserFrame } from '@atoms/BrowserFrame';
import { type TIconName } from '@atoms/Icon';
import { type MODULE_TYPE } from '@features/page/constants';
import { type TModuleBase } from '@features/page/types';
import { Action, type TAction } from '@features/shared/components/Action';
import { HighlightTitle } from '@features/shared/components/HighlightTitle';
import { Hero } from '@organisms/Hero';
import { type TImage } from '@typings/client';
import Image from 'next/image';

export type THeroBadge = {
  icon: 'BUILT_RIGHT';
  label: string;
};

export type THeroModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.HERO;
  title: string;
  highlight?: string;
  intro: string;
  primaryAction: TAction;
  secondaryAction?: TAction;
  badge: THeroBadge;
  sticker: string;
  image: TImage;
};

const badgeIconMap = {
  BUILT_RIGHT: 'sticker-ring',
} satisfies Record<THeroBadge['icon'], TIconName>;

export const HeroModule = ({
  anchorId,
  title,
  highlight,
  intro,
  primaryAction,
  secondaryAction,
  badge,
  sticker,
  image,
}: THeroModuleData) => (
  <Hero
    id={anchorId}
    title={
      <HighlightTitle
        title={title}
        highlight={highlight}
      />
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
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 62rem) 40vw, 90vw"
            loading="eager"
            fetchPriority="high"
          />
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
