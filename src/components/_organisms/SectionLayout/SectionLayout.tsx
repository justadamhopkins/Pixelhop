import { type ComponentPropsWithoutRef } from 'react';

import { Container } from '@atoms/Container';
import { type TWithoutClassName } from '@typings/utils';

import { Eyebrow } from './components/Eyebrow';
import { Header } from './components/Header';
import { HeadingGroup } from './components/HeadingGroup';
import { Intro } from './components/Intro';
import { Note } from './components/Note';
import { Title } from './components/Title';
import {
  type TSectionLayoutVariants,
  sectionLayoutVariants,
} from './SectionLayout.variants';

export interface ISectionLayoutProps
  extends
    TSectionLayoutVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'section'>> {}

export const SectionLayout = ({
  variant,
  size,
  children,
  ...rest
}: ISectionLayoutProps) => {
  const classNames = sectionLayoutVariants({ variant, size });

  return (
    <section
      {...rest}
      className={classNames.root}
    >
      <Container>
        <div className={classNames.inner}>{children}</div>
      </Container>
    </section>
  );
};

SectionLayout.Header = Header;
SectionLayout.HeadingGroup = HeadingGroup;
SectionLayout.Eyebrow = Eyebrow;
SectionLayout.Title = Title;
SectionLayout.Intro = Intro;
SectionLayout.Note = Note;
