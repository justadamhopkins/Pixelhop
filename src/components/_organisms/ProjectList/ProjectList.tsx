import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { ListRenderer, type TListRendererProps } from '@utilities/ListRenderer';
import { type ComponentPropsWithoutRef, type ReactNode } from 'react';

import { projectListVariants } from './ProjectList.variants';

export interface IProjectListProps<T>
  extends
    TSectionLayoutVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'section'>>,
    Pick<TListRendererProps<T>, 'items' | 'render' | 'getId'> {
  footer?: ReactNode;
}

export const ProjectList = <T,>({
  items,
  render,
  getId,
  footer,
  variant,
  size,
  children,
  ...rest
}: IProjectListProps<T>) => {
  const classNames = projectListVariants();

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
          render={args => <li>{render(args)}</li>}
        />
      </ul>
      {footer && <div className={classNames.footer}>{footer}</div>}
    </SectionLayout>
  );
};
