import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { ListRenderer, type TListRendererProps } from '@utilities/ListRenderer';
import { type ComponentPropsWithoutRef } from 'react';

import { serviceGridVariants } from './ServiceGrid.variants';

export interface IServiceGridProps<T>
  extends
    TSectionLayoutVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'section'>>,
    Pick<TListRendererProps<T>, 'items' | 'render' | 'getId'> {}

export const ServiceGrid = <T,>({
  items,
  render,
  getId,
  variant,
  size,
  children,
  ...rest
}: IServiceGridProps<T>) => {
  const classNames = serviceGridVariants();

  return (
    <SectionLayout
      {...rest}
      variant={variant}
      size={size}
    >
      {children}
      <ul className={classNames.list}>
        <ListRenderer
          items={items}
          getId={getId}
          render={args => <li className={classNames.item}>{render(args)}</li>}
        />
      </ul>
    </SectionLayout>
  );
};
