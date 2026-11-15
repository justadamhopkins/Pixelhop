'use client';

import { Card } from '@atoms/Card';
import { Tag } from '@atoms/Tag';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { createContext } from '@utilities/createContext';
import { type ElementType } from 'react';

import { Body } from './components/Body';
import { Content } from './components/Content';
import { Cta } from './components/Cta';
import { Description } from './components/Description';
import { Media } from './components/Media';
import { Meta } from './components/Meta';
import { Sticker } from './components/Sticker';
import { Title } from './components/Title';
import {
  type TProjectCardVariants,
  projectCardVariants,
} from './ProjectCard.variants';

type TProjectCardContext = Required<TProjectCardVariants>;

const [ProjectCardProvider, useProjectCardContext] =
  createContext<TProjectCardContext>('ProjectCard');

export const useProjectCardClassNames = (consumerName: string) => {
  const { variant, layout } = useProjectCardContext(consumerName);

  return { layout, classNames: projectCardVariants({ variant, layout }) };
};

export type TProjectCardProps<C extends ElementType = 'article'> =
  TPolymorphicProps<C, TProjectCardVariants>;

export const ProjectCard = <C extends ElementType = 'article'>({
  as,
  variant = 'primary',
  layout = 'featured',
  children,
  ...rest
}: TProjectCardProps<C>) => {
  const Component: ElementType = as ?? 'article';
  const classNames = projectCardVariants({ variant, layout });

  return (
    <ProjectCardProvider
      variant={variant}
      layout={layout}
    >
      <Card
        {...rest}
        as={Component}
        size={layout === 'compact' ? 'md' : 'lg'}
        isInteractive={true}
        padding="none"
      >
        <div className={classNames.root}>{children}</div>
      </Card>
    </ProjectCardProvider>
  );
};

ProjectCard.Media = Media;
ProjectCard.Body = Body;
ProjectCard.Content = Content;
ProjectCard.Tag = Tag;
ProjectCard.Title = Title;
ProjectCard.Description = Description;
ProjectCard.Meta = Meta;
ProjectCard.Cta = Cta;
ProjectCard.Sticker = Sticker;
