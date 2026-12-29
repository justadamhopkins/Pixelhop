import { type ComponentPropsWithoutRef } from 'react';

import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { ListRenderer } from '@utilities/ListRenderer';

import {
  type TReasonListItemProps,
  ReasonListItem,
} from './components/ReasonListItem';
import { reasonListVariants } from './ReasonList.variants';

export type TReasonListItem = TReasonListItemProps;

export interface IReasonListProps
  extends
    TSectionLayoutVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'section'>> {
  items: TReasonListItem[];
}

export const ReasonList = ({
  items,
  variant,
  size,
  children,
  ...rest
}: IReasonListProps) => {
  return (
    <SectionLayout
      {...rest}
      variant={variant}
      size={size}
    >
      {children}
      <ul className={reasonListVariants()}>
        <ListRenderer
          items={items}
          getId={({ item }) => item.title}
          render={({ item }) => (
            <ReasonListItem
              icon={item.icon}
              title={item.title}
              variant={item.variant}
            >
              {item.children}
            </ReasonListItem>
          )}
        />
      </ul>
    </SectionLayout>
  );
};
