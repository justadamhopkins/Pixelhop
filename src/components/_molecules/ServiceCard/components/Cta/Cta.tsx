import { IconButton } from '@molecules/IconButton';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

export type TServiceCardCtaProps<C extends ElementType = 'span'> =
  TPolymorphicProps<C, { label: string; children?: never }>;

/**
 * The round Go arrow. Stays a hidden `span` when the whole card is the link;
 * pass `as={Link}` or `as="button"` when it is the action itself.
 */
export const Cta = <C extends ElementType = 'span'>({
  as,
  label,
  ...rest
}: TServiceCardCtaProps<C>) => {
  const Component: ElementType = as ?? 'span';

  return (
    <IconButton
      {...rest}
      {...(Component === 'span' && { 'aria-hidden': true })}
      as={Component}
      icon="arrow-right"
      label={label}
      variant="secondary"
      size="lg"
    />
  );
};
