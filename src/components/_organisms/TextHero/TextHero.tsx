import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef, type ReactNode } from 'react';

type TTextHeroVariant = Exclude<TSectionLayoutVariants['variant'], 'onInk'>;

export interface ITextHeroProps extends TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'section'>, 'title' | 'children'>
> {
  variant?: TTextHeroVariant;
  title: ReactNode;
  intro?: string;
}

export const TextHero = ({
  variant,
  title,
  intro,
  ...rest
}: ITextHeroProps) => (
  <SectionLayout
    {...rest}
    variant={variant}
    size="sm"
  >
    <SectionLayout.Title
      as="h1"
      size="displayXl"
    >
      {title}
    </SectionLayout.Title>
    {intro && <SectionLayout.Intro size="lg">{intro}</SectionLayout.Intro>}
  </SectionLayout>
);
