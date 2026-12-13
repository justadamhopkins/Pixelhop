import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { ListRenderer } from '@utilities/ListRenderer';
import { type ComponentPropsWithoutRef } from 'react';

import {
  type TProcessStepItemProps,
  ProcessStepItem,
} from './components/ProcessStepItem';

export type TProcessStepListItem = TProcessStepItemProps;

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
      <ol className="grid grid-cols-1 overflow-hidden rounded-retro-panel border-retro border-retro-ink">
        <ListRenderer
          items={items}
          getId={({ item }) => item.number}
          render={({ item }) => (
            <ProcessStepItem
              number={item.number}
              title={item.title}
              detail={item.detail}
              variant={item.variant}
            >
              {item.children}
            </ProcessStepItem>
          )}
        />
      </ol>
    </SectionLayout>
  );
};
