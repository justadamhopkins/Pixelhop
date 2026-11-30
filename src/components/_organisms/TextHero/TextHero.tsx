import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef, type ReactNode } from 'react';

import { textHeroVariants } from './TextHero.variants';

export interface ITextHeroProps
  extends
    Pick<TSectionLayoutVariants, 'variant'>,
    TWithoutClassName<
      Omit<ComponentPropsWithoutRef<'section'>, 'title' | 'children'>
    > {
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
        <div className={classNames.heading}>
          {eyebrow && <SectionLayout.Eyebrow>{eyebrow}</SectionLayout.Eyebrow>}
          <SectionLayout.Title
            as="h1"
            size="display"
          >
            {title}
          </SectionLayout.Title>
        </div>
        {intro && (
          <div className={classNames.intro}>
            <SectionLayout.Intro>{intro}</SectionLayout.Intro>
          </div>
        )}
      </div>
    </SectionLayout>
  );
};
