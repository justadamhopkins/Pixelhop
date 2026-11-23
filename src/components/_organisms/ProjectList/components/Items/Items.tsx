import { ListRenderer, type TListRendererProps } from '@utilities/ListRenderer';

import { projectListVariants } from '../../ProjectList.variants';

export type TProjectListItemsProps<T> = Pick<
  TListRendererProps<T>,
  'items' | 'render' | 'getId'
>;

export const Items = <T,>({
  items,
  render,
  getId,
}: TProjectListItemsProps<T>) => {
  const classNames = projectListVariants();

  return (
    <ul className={classNames.list}>
      <ListRenderer
        items={items}
        getId={getId}
        render={args => <li>{render(args)}</li>}
      />
    </ul>
  );
};
