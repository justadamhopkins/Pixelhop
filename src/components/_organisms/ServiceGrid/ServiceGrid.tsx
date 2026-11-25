import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { ListRenderer, type TListRendererProps } from '@utilities/ListRenderer';
import { type ComponentPropsWithoutRef } from 'react';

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
  return (
    <SectionLayout
      {...rest}
      variant={variant}
      size={size}
    >
      {children}
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,27.5rem),1fr))] gap-space-m pr-1.5 pb-1.5">
        <ListRenderer
          items={items}
          getId={getId}
          render={args => <li className="grid">{render(args)}</li>}
        />
      </ul>
    </SectionLayout>
  );
};
