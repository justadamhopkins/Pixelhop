import { BrowserFrame } from '@atoms/BrowserFrame';
import { Card } from '@atoms/Card';
import { Heading } from '@atoms/Heading';
import { Icon } from '@atoms/Icon';
import { Sticker } from '@atoms/Sticker';
import { Tag } from '@atoms/Tag';
import { Tile } from '@atoms/Tile';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import {
  type TProjectCardVariants,
  projectCardVariants,
} from './ProjectCard.variants';

export type TProjectCardProps<C extends ElementType = 'div'> =
  TPolymorphicProps<
    C,
    TProjectCardVariants & {
      tag: string;
      title: string;
      description?: string;
      meta?: string;
      sticker?: string;
      ctaLabel: string;
    }
  >;

/**
 * Project card. `children` is the screenshot, usually `<Image fill sizes>`.
 * With `as={Link}` the whole card is the link, so the CTA is a `span`.
 */
export const ProjectCard = <C extends ElementType = 'div'>({
  as,
  tag,
  title,
  description,
  meta,
  sticker,
  ctaLabel,
  variant,
  layout,
  children,
  ...rest
}: TProjectCardProps<C>) => {
  const classNames = projectCardVariants({ variant, layout });
  const isCompact = layout === 'compact';

  return (
    <Card
      {...(rest as Record<string, unknown>)}
      as={as as ElementType}
      size={isCompact ? 'md' : 'lg'}
      isInteractive
      hasPadding={false}
    >
      <div className={classNames.root}>
        <div className={classNames.media}>
          <div className={classNames.frame}>
            <BrowserFrame
              hasUrlBar
              hasShadow={false}
            >
              <div className={classNames.screen}>{children}</div>
            </BrowserFrame>
          </div>
        </div>
        <div className={classNames.body}>
          <div className={classNames.stack}>
            <Tag>{tag}</Tag>
            <Heading
              as="h3"
              size="h3"
            >
              {title}
            </Heading>
            {description && (
              <p className={classNames.description}>{description}</p>
            )}
            {meta && <p className={classNames.meta}>{meta}</p>}
          </div>
          <div className={classNames.footer}>
            <span className={classNames.cta}>{ctaLabel}</span>
            <Tile
              size={isCompact ? 'md' : 'lg'}
              hasShadow
            >
              <Icon
                name="arrow-up-right"
                size={isCompact ? 'md' : 'lg'}
              />
            </Tile>
          </div>
        </div>
      </div>
      {sticker && (
        <div className={classNames.sticker}>
          <Sticker>{sticker}</Sticker>
        </div>
      )}
    </Card>
  );
};
