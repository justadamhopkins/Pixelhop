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
    TWithoutClassName<Omit<ComponentPropsWithoutRef<'section'>, 'title'>> {
  label?: string;
  title: ReactNode;
  intro?: string;
  tiles?: ITileGridItem[];
}

export const Hero = ({
  label,
  title,
  intro,
  tiles,
  variant,
  children,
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
        {(intro || children) && (
          <ActionRow>
            {intro && (
              <ActionRow.Content>
                <p>{intro}</p>
              </ActionRow.Content>
            )}
            {children && <ActionRow.Actions>{children}</ActionRow.Actions>}
          </ActionRow>
        )}
        {tiles && <TileGrid items={tiles} />}
      </div>
    </SectionLayout>
  );
};
