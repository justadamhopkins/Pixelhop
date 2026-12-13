import { ActionGroup } from '@atoms/ActionGroup';
import { ActionRow } from '@atoms/ActionRow';
import { Sticker } from '@atoms/Sticker';
import { type ITileGridItem, TileGrid } from '@molecules/TileGrid';
import { SectionLayout } from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef, type ReactNode } from 'react';

export interface IHeroProps extends TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'section'>, 'title'>
> {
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
  children,
  ...rest
}: IHeroProps) => {
  const hasActionRow = Boolean(intro || children);

  return (
    <SectionLayout
      {...rest}
      size="sm"
    >
      <div className="flex flex-col gap-space-l md:gap-space-xl">
        <div className="flex flex-col items-start gap-space-m">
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
            size="displayM"
          >
            {title}
          </SectionLayout.Title>
        </div>
        {hasActionRow && (
          <ActionRow>
            {intro && (
              <p className="grow basis-105 type-body-lg text-ink">{intro}</p>
            )}
            {children && <ActionGroup>{children}</ActionGroup>}
          </ActionRow>
        )}
        {tiles && <TileGrid items={tiles} />}
      </div>
    </SectionLayout>
  );
};
