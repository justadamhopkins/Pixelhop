import { ActionGroup } from '@molecules/ActionGroup';
import { ActionRow } from '@molecules/ActionRow';
import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef, type ReactNode } from 'react';

export interface ICallToActionProps
  extends
    Omit<TSectionLayoutVariants, 'variant'>,
    TWithoutClassName<Omit<ComponentPropsWithoutRef<'section'>, 'title'>> {
  eyebrow?: string;
  title: ReactNode;
  intro?: string;
}

export const CallToAction = ({
  eyebrow,
  title,
  intro,
  size,
  children,
  ...rest
}: ICallToActionProps) => {
  return (
    <SectionLayout
      {...rest}
      variant="onInk"
      size={size}
    >
      <ActionRow>
        <div className="grow basis-105">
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
        </div>
        <ActionGroup layout="stack">{children}</ActionGroup>
      </ActionRow>
    </SectionLayout>
  );
};
