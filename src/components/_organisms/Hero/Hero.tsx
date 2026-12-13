import { Sticker } from '@atoms/Sticker';
import { SectionLayout } from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef, type ReactNode } from 'react';

import { Actions } from './components/Actions';
import { Art } from './components/Art';
import { heroVariants } from './Hero.variants';

export interface IHeroProps extends TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'section'>, 'title'>
> {
  label?: string;
  title: ReactNode;
  intro?: string;
}

export const Hero = ({
  label,
  title,
  intro,
  children,
  ...rest
}: IHeroProps) => {
  const classNames = heroVariants();

  return (
    <SectionLayout
      {...rest}
      size="sm"
    >
      <div className={classNames.root}>
        <div className={classNames.text}>
          {label && (
            <Sticker
              isDecorative={false}
              label={label}
            />
          )}
          <SectionLayout.Title
            as="h1"
            size="displayS"
          >
            {title}
          </SectionLayout.Title>
          {intro && <p className={classNames.intro}>{intro}</p>}
        </div>
        {children}
      </div>
    </SectionLayout>
  );
};

Hero.Actions = Actions;
Hero.Art = Art;
