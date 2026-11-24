import { ListRenderer, type TListRendererProps } from '@utilities/ListRenderer';

const LIST_CLASSES = 'grid grid-cols-1 gap-space-l pr-2.5 pb-2.5';

export type TProjectListItemsProps<T> = Pick<
  TListRendererProps<T>,
  'items' | 'render' | 'getId'
>;

export const Items = <T,>({
  items,
  render,
  getId,
}: TProjectListItemsProps<T>) => {
  return (
    <ul className={LIST_CLASSES}>
      <ListRenderer
        items={items}
        getId={getId}
        render={args => <li>{render(args)}</li>}
      />
    </ul>
  );
};
