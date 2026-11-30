import { ActionGroup } from '@atoms/ActionGroup';
import { ActionRow } from '@atoms/ActionRow';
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
      {/* The headline takes the full width so it stays on as few lines as
          possible. The intro and the actions share the row beneath it. */}
      <div className="flex flex-col gap-space-m">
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
        </SectionLayout.HeadingGroup>
        <ActionRow>
          {intro && (
            <div className="grow basis-105">
              <SectionLayout.Intro variant="onInk">{intro}</SectionLayout.Intro>
            </div>
          )}
          <ActionGroup layout="stack">{children}</ActionGroup>
        </ActionRow>
      </div>
    </SectionLayout>
  );
};
