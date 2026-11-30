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

export type TProcessStepListItem = Omit<
  IProcessStepItemProps,
  'hasArrow' | 'isRowEnd'
>;

export interface IProcessStepListProps
  extends
    TSectionLayoutVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'section'>> {
  items: TProcessStepListItem[];
}

export const ProcessStepList = ({
  items,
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
      {/* Phone: one column joined by arrows. Tablet: a 2×2 grid, with an
          arrow in the column gap of each row. Wide screens: one row of arrows. */}
      <ol className="grid grid-cols-1 md:grid-cols-2 md:gap-x-18 md:gap-y-space-l xl:flex xl:flex-row xl:gap-0">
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
              isRowEnd={index % 2 === 1}
            >
              {item.children}
            </ProcessStepItem>
          )}
        />
      </ol>
    </SectionLayout>
  );
};
