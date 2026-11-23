import { Sticker } from '@atoms/Sticker';
import { ActionRow } from '@molecules/ActionRow';
import { type ITileGridItem, TileGrid } from '@molecules/TileGrid';
import { SectionLayout } from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef, type ReactNode } from 'react';

import { type THeroVariants, heroVariants } from './Hero.variants';

export interface IHeroProps
  extends
    THeroVariants,
    TWithoutClassName<
      Omit<ComponentPropsWithoutRef<'section'>, 'title' | 'children'>
    > {
  label?: string;
  title: ReactNode;
  intro?: string;
  actions?: ReactNode;
  tiles?: ITileGridItem[];
}

export const Hero = ({
  label,
  title,
  intro,
  actions,
  tiles,
  variant,
  ...rest
}: IHeroProps) => {
  const classNames = heroVariants({ variant });

  return (
    <SectionLayout
      {...rest}
      size="sm"
    >
      <div className={classNames.body}>
        <div className={classNames.heading}>
          {label && (
            <Sticker
              variant="secondary"
              tilt="left"
            >
              {label}
            </Sticker>
          )}
          <SectionLayout.Title
            as="h1"
            size="display"
          >
            {title}
          </SectionLayout.Title>
        </div>
        {(intro || actions) && <ActionRow actions={actions}>{intro}</ActionRow>}
        {tiles && <TileGrid items={tiles} />}
      </div>
    </SectionLayout>
  );
};
