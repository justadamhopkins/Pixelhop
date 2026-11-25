import { ListRenderer, type TListRendererProps } from '@utilities/ListRenderer';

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
    <ul className="grid grid-cols-1 gap-space-l pr-2.5 pb-2.5">
      <ListRenderer
        items={items}
        getId={getId}
        render={args => <li>{render(args)}</li>}
      />
    </ul>
  );
};
