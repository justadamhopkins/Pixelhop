import { Icon } from '@atoms/Icon';
import { type IProcessStepProps, ProcessStep } from '@molecules/ProcessStep';
import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { ListRenderer } from '@utilities/ListRenderer';
import { type ComponentPropsWithoutRef } from 'react';

import { processStepListVariants } from './ProcessStepList.variants';

export type TProcessStepListItem = Pick<
  IProcessStepProps,
  'number' | 'title' | 'detail' | 'variant' | 'children'
>;

export interface IProcessStepListProps
  extends
    TSectionLayoutVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'section'>> {
  items: TProcessStepListItem[];
  scrollLabel?: string;
}

export const ProcessStepList = ({
  items,
  scrollLabel = 'Process steps',
  variant,
  size,
  children,
  ...rest
}: IProcessStepListProps) => {
  const classNames = processStepListVariants();

  return (
    <SectionLayout
      {...rest}
      variant={variant}
      size={size}
    >
      {children}
      <div
        role="region"
        aria-label={scrollLabel}
        // A scrollable region must be focusable so keyboard users can scroll it.
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        className={classNames.scroll}
      >
        <ol className={classNames.list}>
          <ListRenderer
            items={items}
            getId={({ item }) => item.number}
            render={({ item, index, self }) => {
              const hasArrow = index < self.length - 1;
              const stepClassNames = processStepListVariants({ hasArrow });

              return (
                <li className={stepClassNames.step}>
                  <div className={classNames.body}>
                    <ProcessStep
                      number={item.number}
                      title={item.title}
                      detail={item.detail}
                      variant={item.variant}
                    >
                      {item.children}
                    </ProcessStep>
                  </div>
                  {hasArrow && (
                    <span
                      aria-hidden="true"
                      className={classNames.arrow}
                    >
                      <Icon
                        name="process-arrow"
                        size="xl"
                      />
                    </span>
                  )}
                </li>
              );
            }}
          />
        </ol>
      </div>
    </SectionLayout>
  );
};
