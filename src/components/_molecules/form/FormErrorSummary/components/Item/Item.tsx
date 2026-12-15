import { type TFormFieldPath } from '@typings/form';

import { formErrorSummaryVariants } from '../../FormErrorSummary.variants';

export interface IFormErrorSummaryItem {
  path: TFormFieldPath;
  message: string;
}

export interface IItemProps {
  item: IFormErrorSummaryItem;
  onSelect: (path: TFormFieldPath) => void;
}

export const Item = ({ item, onSelect }: IItemProps) => (
  <li>
    <button
      type="button"
      onClick={() => onSelect(item.path)}
      className={formErrorSummaryVariants().item}
    >
      {item.message}
    </button>
  </li>
);
