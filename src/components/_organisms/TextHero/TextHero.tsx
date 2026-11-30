import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef, type ReactNode } from 'react';

import { textHeroVariants } from './TextHero.variants';

type TTextHeroVariant = Exclude<TSectionLayoutVariants['variant'], 'onInk'>;

export interface ITextHeroProps extends TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'section'>, 'title' | 'children'>
> {
  variant?: TTextHeroVariant;
  eyebrow?: string;
  title: ReactNode;
  intro?: string;
}

export const TextHero = ({
  variant,
  eyebrow,
  title,
  intro,
  ...rest
}: ITextHeroProps) => {
  const classNames = textHeroVariants();

  return (
    <SectionLayout
      {...rest}
      variant={variant}
      size="sm"
    >
      <div className={classNames.root}>
        <hgroup className={classNames.heading}>
          {eyebrow && <SectionLayout.Eyebrow>{eyebrow}</SectionLayout.Eyebrow>}
          <SectionLayout.Title
            as="h1"
            size="displayXl"
          >
            {title}
          </SectionLayout.Title>
        </hgroup>
        {intro && (
          <div className={classNames.intro}>
            <SectionLayout.Intro>{intro}</SectionLayout.Intro>
          </div>
        )}
      </div>
    </SectionLayout>
  );
};
