import {
  type ISectionLayoutProps,
  SectionLayout,
} from '@organisms/SectionLayout';
import { ListRenderer, type TListRendererProps } from '@utilities/ListRenderer';

import { serviceGridVariants } from './ServiceGrid.variants';

export interface IServiceGridProps<T>
  extends
    Omit<ISectionLayoutProps, 'children'>,
    Pick<TListRendererProps<T>, 'items' | 'render' | 'getId'> {}

export const ServiceGrid = <T,>({
  items,
  render,
  getId,
  ...rest
}: IServiceGridProps<T>) => {
  const classNames = serviceGridVariants();

  return (
    <SectionLayout {...rest}>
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
