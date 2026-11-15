import { Fragment, type Key, type ReactNode } from 'react';

export interface IListRendererProps<T> {
  items: readonly T[];
  renderItem: (item: T, index: number) => ReactNode;
  getKey: (item: T, index: number) => Key;
}

export const ListRenderer = <T,>({
  items,
  renderItem,
  getKey,
}: IListRendererProps<T>) =>
  items.map((item, index) => (
    <Fragment key={getKey(item, index)}>{renderItem(item, index)}</Fragment>
  ));
