import { ActionRow } from '@molecules/ActionRow';
import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef, type ReactNode } from 'react';

import { callToActionVariants } from './CallToAction.variants';

export interface ICallToActionProps
  extends
    Omit<TSectionLayoutVariants, 'variant'>,
    TWithoutClassName<Omit<ComponentPropsWithoutRef<'section'>, 'title'>> {
  eyebrow?: string;
  title?: ReactNode;
  intro?: string;
  actions: ReactNode;
}

export const CallToAction = ({
  eyebrow,
  title,
  intro,
  actions,
  size,
  children,
  ...rest
}: ICallToActionProps) => {
  const classNames = callToActionVariants();

  return (
    <SectionLayout
      {...rest}
      variant="onInk"
      size={size}
    >
      <ActionRow
        variant="onInk"
        actions={
          <div className={classNames.actions}>
            {actions}
            {children}
          </div>
        }
      >
        <SectionLayout.HeadingGroup>
          {eyebrow && (
            <SectionLayout.Eyebrow variant="onInk">
              {eyebrow}
            </SectionLayout.Eyebrow>
          )}
          <SectionLayout.Title
            as="h2"
            size="display"
            variant="onInk"
          >
            {title}
          </SectionLayout.Title>
          {intro && (
            <SectionLayout.Intro variant="onInk">{intro}</SectionLayout.Intro>
          )}
        </SectionLayout.HeadingGroup>
      </ActionRow>
    </SectionLayout>
  );
};
