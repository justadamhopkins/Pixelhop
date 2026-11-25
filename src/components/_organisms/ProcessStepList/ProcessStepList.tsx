import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { ListRenderer } from '@utilities/ListRenderer';
import { type ComponentPropsWithoutRef } from 'react';

import {
  type IProcessStepItemProps,
  ProcessStepItem,
} from './components/ProcessStepItem';

export type TProcessStepListItem = Omit<IProcessStepItemProps, 'hasArrow'>;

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
        className="overflow-x-auto pr-2 pb-2"
      >
        <ol className="flex flex-col items-stretch md:min-w-240 md:flex-row">
          <ListRenderer
            items={items}
            getId={({ item }) => item.number}
            render={({ item, index, self }) => (
              <ProcessStepItem
                number={item.number}
                title={item.title}
                detail={item.detail}
                variant={item.variant}
                hasArrow={index < self.length - 1}
              >
                {item.children}
              </ProcessStepItem>
            )}
          />
        </ol>
      </div>
    </SectionLayout>
  );
};
