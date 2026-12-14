import { Icon } from '@atoms/Icon';
import { TextLink } from '@atoms/TextLink';
import { type MODULE_TYPE } from '@features/page/constants';
import { type TModuleBase } from '@features/page/types';
import { Action, type TAction } from '@features/shared/components/Action';
import { HighlightTitle } from '@features/shared/components/HighlightTitle';
import { Hero } from '@organisms/Hero';
import Link from 'next/link';

export type THeroModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.HERO;
  label: string;
  title: string;
  highlight?: string;
  intro: string;
  primaryAction: TAction;
  secondaryAction?: TAction;
};

export const HeroModule = ({
  anchorId,
  label,
  title,
  highlight,
  intro,
  primaryAction,
  secondaryAction,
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
  >
    <Hero.Actions>
      <Action
        action={primaryAction}
        size="lg"
        icon="arrow-right"
      />
      {secondaryAction && (
        <TextLink
          as={Link}
          href={secondaryAction.href}
        >
          {secondaryAction.label}
          <Icon
            name="arrow-right"
            size="sm"
          />
        </TextLink>
      )}
    </Hero.Actions>
  </Hero>
);
