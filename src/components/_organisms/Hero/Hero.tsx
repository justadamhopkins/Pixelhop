import { Sticker } from '@atoms/Sticker';
import { ActionRow } from '@molecules/ActionRow';
import { type ITileGridItem, TileGrid } from '@molecules/TileGrid';
import { SectionLayout } from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef, type ReactNode } from 'react';

const BODY_CLASSES = 'flex flex-col gap-space-l md:gap-space-xl';
const HEADING_CLASSES = 'flex flex-col items-start gap-space-m';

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
  return (
    <SectionLayout
      {...rest}
      size="sm"
    >
      <div className={BODY_CLASSES}>
        <div className={HEADING_CLASSES}>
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
