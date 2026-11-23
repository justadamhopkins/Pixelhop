import { type IReasonItemProps, ReasonItem } from '@molecules/ReasonItem';
import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { ListRenderer } from '@utilities/ListRenderer';
import { type ComponentPropsWithoutRef } from 'react';

import { reasonListVariants } from './ReasonList.variants';

export interface IReasonListProps
  extends
    TSectionLayoutVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'section'>> {
  items: IReasonItemProps[];
}

export const ReasonList = ({
  items,
  variant,
  size,
  children,
  ...rest
}: IReasonListProps) => {
  const classNames = reasonListVariants();

  return (
    <SectionLayout
      {...rest}
      variant={variant}
      size={size}
    >
      {children}
      <ol className={classNames.list}>
        <ListRenderer
          items={items}
          getId={({ item }) => item.title}
          render={({ item }) => (
            <li className={classNames.item}>
              <ReasonItem {...item} />
            </li>
          )}
        />
      </ol>
    </SectionLayout>
  );
};
