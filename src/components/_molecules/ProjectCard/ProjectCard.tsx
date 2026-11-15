'use client';

import { BrowserFrame } from '@atoms/BrowserFrame';
import { Card } from '@atoms/Card';
import { Heading } from '@atoms/Heading';
import { Icon } from '@atoms/Icon';
import { Sticker } from '@atoms/Sticker';
import { Tag } from '@atoms/Tag';
import { Tile } from '@atoms/Tile';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { type TWithoutClassName } from '@typings/utils';
import { createContext } from '@utilities/createContext';
import { type ComponentPropsWithoutRef, type ElementType } from 'react';

import {
  type TProjectCardVariants,
  projectCardVariants,
} from './ProjectCard.variants';

type TProjectCardContext = Required<TProjectCardVariants>;

const [ProjectCardProvider, useProjectCardContext] =
  createContext<TProjectCardContext>('ProjectCard');

const useProjectCardClassNames = (consumerName: string) => {
  const { variant, layout } = useProjectCardContext(consumerName);

  return { layout, classNames: projectCardVariants({ variant, layout }) };
};

export type TProjectCardProps<C extends ElementType = 'article'> =
  TPolymorphicProps<C, TProjectCardVariants>;

const ProjectCardRoot = <C extends ElementType = 'article'>({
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

export type TProjectCardMediaProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

const ProjectCardMedia = ({ children, ...rest }: TProjectCardMediaProps) => {
  const { classNames } = useProjectCardClassNames('ProjectCard.Media');

  return (
    <div
      {...rest}
      className={classNames.media}
    >
      <div className={classNames.frame}>
        <BrowserFrame
          hasUrlBar={true}
          hasShadow={false}
        >
          <div className={classNames.screen}>{children}</div>
        </BrowserFrame>
      </div>
    </div>
  );
};

export type TProjectCardBodyProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

const ProjectCardBody = ({ children, ...rest }: TProjectCardBodyProps) => {
  const { classNames } = useProjectCardClassNames('ProjectCard.Body');

  return (
    <div
      {...rest}
      className={classNames.body}
    >
      {children}
    </div>
  );
};

export type TProjectCardContentProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

const ProjectCardContent = ({
  children,
  ...rest
}: TProjectCardContentProps) => {
  const { classNames } = useProjectCardClassNames('ProjectCard.Content');

  return (
    <div
      {...rest}
      className={classNames.content}
    >
      {children}
    </div>
  );
};

export interface IProjectCardTitleProps extends TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'h3'>, 'color'>
> {
  headingAs?: 'h2' | 'h3';
}

const ProjectCardTitle = ({
  headingAs = 'h3',
  children,
  ...rest
}: IProjectCardTitleProps) => (
  <Heading
    {...rest}
    as={headingAs}
    size="h3"
  >
    {children}
  </Heading>
);

export type TProjectCardDescriptionProps = TWithoutClassName<
  ComponentPropsWithoutRef<'p'>
>;

const ProjectCardDescription = ({
  children,
  ...rest
}: TProjectCardDescriptionProps) => {
  const { classNames } = useProjectCardClassNames('ProjectCard.Description');

  return (
    <p
      {...rest}
      className={classNames.description}
    >
      {children}
    </p>
  );
};

export type TProjectCardMetaProps = TWithoutClassName<
  ComponentPropsWithoutRef<'p'>
>;

const ProjectCardMeta = ({ children, ...rest }: TProjectCardMetaProps) => {
  const { classNames } = useProjectCardClassNames('ProjectCard.Meta');

  return (
    <p
      {...rest}
      className={classNames.meta}
    >
      {children}
    </p>
  );
};

export type TProjectCardCtaProps<C extends ElementType = 'span'> =
  TPolymorphicProps<C, object>;

const ProjectCardCta = <C extends ElementType = 'span'>({
  as,
  children,
  ...rest
}: TProjectCardCtaProps<C>) => {
  const Component: ElementType = as ?? 'span';
  const { layout, classNames } = useProjectCardClassNames('ProjectCard.Cta');
  const size = layout === 'compact' ? 'md' : 'lg';

  return (
    <Component
      {...rest}
      className={classNames.cta}
    >
      <span className={classNames.label}>{children}</span>
      <Tile
        size={size}
        hasShadow={true}
      >
        <Icon
          name="arrow-up-right"
          size={size}
        />
      </Tile>
    </Component>
  );
};

export type TProjectCardStickerProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

const ProjectCardSticker = ({
  children,
  ...rest
}: TProjectCardStickerProps) => {
  const { classNames } = useProjectCardClassNames('ProjectCard.Sticker');

  return (
    <div
      {...rest}
      className={classNames.sticker}
    >
      <Sticker>{children}</Sticker>
    </div>
  );
};

export const ProjectCard = Object.assign(ProjectCardRoot, {
  Media: ProjectCardMedia,
  Body: ProjectCardBody,
  Content: ProjectCardContent,
  Tag,
  Title: ProjectCardTitle,
  Description: ProjectCardDescription,
  Meta: ProjectCardMeta,
  Cta: ProjectCardCta,
  Sticker: ProjectCardSticker,
});
