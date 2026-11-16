import { Container } from '@atoms/Container';
import { HeadingGroup, type IHeadingGroupProps } from '@molecules/HeadingGroup';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef, type ReactNode, useId } from 'react';

import {
  type TSectionLayoutVariants,
  sectionLayoutVariants,
} from './SectionLayout.variants';

export interface ISectionLayoutProps
  extends
    TSectionLayoutVariants,
    TWithoutClassName<Omit<ComponentPropsWithoutRef<'section'>, 'title'>> {
  eyebrow?: string;
  title?: ReactNode;
  intro?: string;
  headingAs?: IHeadingGroupProps['headingAs'];
  size?: IHeadingGroupProps['size'];
  action?: ReactNode;
}

export const SectionLayout = ({
  eyebrow,
  title,
  intro,
  headingAs,
  size,
  action,
  variant,
  spacing,
  flush,
  children,
  ...rest
}: ISectionLayoutProps) => {
  const headingId = useId();
  const classNames = sectionLayoutVariants({ variant, spacing, flush });

  return (
    <section
      aria-labelledby={title ? headingId : undefined}
      {...rest}
      className={classNames.root}
    >
      <Container>
        <div className={classNames.inner}>
          {title && (
            <div className={classNames.header}>
              <HeadingGroup
                eyebrow={eyebrow}
                intro={intro}
                headingAs={headingAs}
                size={size}
                variant={variant === 'onInk' ? 'onInk' : 'primary'}
                headingId={headingId}
              >
                {title}
              </HeadingGroup>
              {action}
            </div>
          )}
          {children}
        </div>
      </Container>
    </section>
  );
};
