import { ActionRow } from '@molecules/ActionRow';
import { HeadingGroup } from '@molecules/HeadingGroup';
import {
  type ISectionLayoutProps,
  SectionLayout,
} from '@organisms/SectionLayout';
import { type ReactNode, useId } from 'react';

import { callToActionVariants } from './CallToAction.variants';

export interface ICallToActionProps extends Omit<
  ISectionLayoutProps,
  'action' | 'variant'
> {
  actions: ReactNode;
}

export const CallToAction = ({
  eyebrow,
  title,
  intro,
  actions,
  children,
  ...rest
}: ICallToActionProps) => {
  const headingId = useId();
  const classNames = callToActionVariants();

  return (
    <SectionLayout
      aria-labelledby={headingId}
      {...rest}
      variant="onInk"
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
        <HeadingGroup
          variant="onInk"
          size="display"
          eyebrow={eyebrow}
          intro={intro}
          headingId={headingId}
        >
          {title}
        </HeadingGroup>
      </ActionRow>
    </SectionLayout>
  );
};
