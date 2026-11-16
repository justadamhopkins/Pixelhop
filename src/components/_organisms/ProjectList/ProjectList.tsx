import {
  type ISectionLayoutProps,
  SectionLayout,
} from '@organisms/SectionLayout';
import { ListRenderer, type TListRendererProps } from '@utilities/ListRenderer';
import { type ReactNode } from 'react';

import { projectListVariants } from './ProjectList.variants';

export interface IProjectListProps<T>
  extends
    Omit<ISectionLayoutProps, 'children'>,
    Pick<TListRendererProps<T>, 'items' | 'render' | 'getId'> {
  footer?: ReactNode;
}

export const ProjectList = <T,>({
  items,
  render,
  getId,
  footer,
  ...rest
}: IProjectListProps<T>) => {
  const classNames = projectListVariants();

  return (
    <SectionLayout {...rest}>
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
