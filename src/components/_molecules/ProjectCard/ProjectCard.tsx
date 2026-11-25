'use client';

import { Card, type TCardProps } from '@atoms/Card';
import { Tag } from '@atoms/Tag';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { createContext } from '@utilities/createContext';
import { type ElementType, useMemo } from 'react';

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

const cardSizeMap = {
  featured: 'lg',
  compact: 'md',
} as const satisfies Record<
  NonNullable<TProjectCardVariants['layout']>,
  TCardProps['size']
>;

type TProjectCardContext = { variants: Required<TProjectCardVariants> };

const [ProjectCardProvider, useProjectCardContext] =
  createContext<TProjectCardContext>('ProjectCard');

export { useProjectCardContext };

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
  const variants = useMemo(() => ({ variant, layout }), [variant, layout]);
  const classNames = projectCardVariants(variants);

  return (
    <ProjectCardProvider variants={variants}>
      <Card
        {...rest}
        as={Component}
        size={cardSizeMap[layout]}
        isInteractive={true}
        isFullBleed={true}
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
