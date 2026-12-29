import { type ComponentPropsWithoutRef, type ReactNode } from 'react';

import { SectionLayout } from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';

import { Actions } from './components/Actions';
import { Art } from './components/Art';
import { Badge } from './components/Badge';
import { Frame } from './components/Frame';
import { Sticker } from './components/Sticker';
import { heroVariants } from './Hero.variants';

export interface IHeroProps extends TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'section'>, 'title'>
> {
  title: ReactNode;
  intro?: string;
}

export const Hero = ({ title, intro, children, ...rest }: IHeroProps) => {
  const classNames = heroVariants();

  return (
    <SectionLayout
      {...rest}
      size="sm"
    >
      <div className={classNames.root}>
        <div className={classNames.text}>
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
Hero.Badge = Badge;
Hero.Frame = Frame;
Hero.Sticker = Sticker;
