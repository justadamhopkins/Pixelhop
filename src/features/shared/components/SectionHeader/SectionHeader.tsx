import { type ComponentPropsWithoutRef } from 'react';

import { SectionLayout } from '@organisms/SectionLayout';
import { type TMaybeUndefined } from '@typings/utils';

export interface ISectionHeader extends Pick<
  ComponentPropsWithoutRef<'header'>,
  'children'
> {
  eyebrow?: TMaybeUndefined<string>;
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
}: ISectionHeader) => (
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
