import { type ComponentPropsWithoutRef } from 'react';

import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { ListRenderer, type TListRendererProps } from '@utilities/ListRenderer';

import {
  type TServiceGridVariants,
  serviceGridVariants,
} from './ServiceGrid.variants';

export interface IServiceGridProps<T>
  extends
    TSectionLayoutVariants,
    TServiceGridVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'section'>>,
    Pick<TListRendererProps<T>, 'items' | 'render' | 'getId'> {}

export const ServiceGrid = <T,>({
  items,
  render,
  getId,
  variant,
  size,
  layout,
  children,
  ...rest
}: IServiceGridProps<T>) => {
  return (
    <SectionLayout
      {...rest}
      variant={variant}
      size={size}
    >
      {children}
      <ul className={serviceGridVariants({ layout })}>
        <ListRenderer
          items={items}
          getId={getId}
          render={args => <li className="grid">{render(args)}</li>}
        />
      </ul>
    </SectionLayout>
  );
};
