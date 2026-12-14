import { type TFormFieldPath } from '@typings/form';
import { ListRenderer } from '@utilities/ListRenderer';

import { formErrorSummaryVariants } from '../../FormErrorSummary.variants';
import { type IFormErrorSummaryItem, Item } from '../Item';

export interface IListProps {
  items: IFormErrorSummaryItem[];
  onSelect: (path: TFormFieldPath) => void;
}

export const List = ({ items, onSelect }: IListProps) => (
  <ul className={formErrorSummaryVariants().list}>
    <ListRenderer
      items={items}
      getId={({ item }) => item.path.join('.')}
      render={({ item }) => (
        <Item
          item={item}
          onSelect={onSelect}
        />
      )}
    />
  </ul>
);
