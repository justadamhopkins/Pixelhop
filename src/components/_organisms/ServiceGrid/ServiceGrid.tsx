import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { ListRenderer, type TListRendererProps } from '@utilities/ListRenderer';
import { type ComponentPropsWithoutRef } from 'react';

const LIST_CLASSES =
  'grid grid-cols-[repeat(auto-fit,minmax(min(100%,27.5rem),1fr))] gap-space-m pr-1.5 pb-1.5';
const ITEM_CLASSES = 'grid';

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
      <ul className={LIST_CLASSES}>
        <ListRenderer
          items={items}
          getId={getId}
          render={args => <li className={ITEM_CLASSES}>{render(args)}</li>}
        />
      </ul>
    </SectionLayout>
  );
};
