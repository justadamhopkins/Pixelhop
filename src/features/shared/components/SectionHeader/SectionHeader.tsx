import { SectionLayout } from '@organisms/SectionLayout';
import { type ComponentPropsWithoutRef } from 'react';

export interface ISectionHeaderProps extends Pick<
  ComponentPropsWithoutRef<'header'>,
  'children'
> {
  eyebrow?: string;
  title: string;
  intro?: string;
  variant?: 'primary' | 'onInk';
}

export const SectionHeader = ({
  eyebrow,
  title,
  intro,
  variant = 'primary',
  children,
}: ISectionHeaderProps) => (
  <SectionLayout.Header>
    <SectionLayout.HeadingGroup>
      {eyebrow && (
        <SectionLayout.Eyebrow variant={variant}>
          {eyebrow}
        </SectionLayout.Eyebrow>
      )}
      <SectionLayout.Title variant={variant}>{title}</SectionLayout.Title>
      {intro && (
        <SectionLayout.Intro variant={variant}>{intro}</SectionLayout.Intro>
      )}
    </SectionLayout.HeadingGroup>
    {children}
  </SectionLayout.Header>
);
