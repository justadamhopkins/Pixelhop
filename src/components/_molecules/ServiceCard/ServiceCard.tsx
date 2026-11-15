import { Card } from '@atoms/Card';
import { Heading } from '@atoms/Heading';
import { Icon } from '@atoms/Icon';
import { Tag, type TTagVariants } from '@atoms/Tag';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import {
  type TServiceCardVariants,
  serviceCardVariants,
} from './ServiceCard.variants';

export type TServiceCardProps<C extends ElementType = 'div'> =
  TPolymorphicProps<
    C,
    TServiceCardVariants & {
      tag: string;
      tagVariant?: TTagVariants['variant'];
      number: string;
      title: string;
      ctaLabel: string;
    }
  >;

/**
 * Service card. `children` is the description. With `as={Link}` the whole card
 * is the link, so the CTA is a `span`, never a nested link.
 */
export const ServiceCard = <C extends ElementType = 'div'>({
  as,
  tag,
  tagVariant,
  number,
  title,
  ctaLabel,
  variant,
  children,
  ...rest
}: TServiceCardProps<C>) => {
  const classNames = serviceCardVariants({ variant });

  return (
    <Card
      {...(rest as Record<string, unknown>)}
      as={as as ElementType}
      size="md"
      isInteractive
    >
      <div className={classNames.body}>
        <div className={classNames.header}>
          <Tag variant={tagVariant}>{tag}</Tag>
          <span className={classNames.number}>{number}</span>
        </div>
        <Heading
          as="h3"
          size="h3"
        >
          {title}
        </Heading>
        <p className={classNames.text}>{children}</p>
        <span className={classNames.cta}>
          {ctaLabel}
          <Icon
            name="arrow-right"
            size="sm"
          />
        </span>
      </div>
    </Card>
  );
};
