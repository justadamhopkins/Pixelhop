'use client';

import { type Ref } from 'react';

import { type TFormFieldPath } from '@typings/form';

import { type IFormErrorSummaryItem } from './components/Item';
import { List } from './components/List';
import {
  type TFormErrorSummaryVariants,
  formErrorSummaryVariants,
} from './FormErrorSummary.variants';

export interface IFormErrorSummaryProps extends TFormErrorSummaryVariants {
  title: string;
  items: IFormErrorSummaryItem[];
  onItemSelect: (path: TFormFieldPath) => void;
  headingAs?: 'h2' | 'h3';
  ref?: Ref<HTMLDivElement>;
}

export const FormErrorSummary = ({
  title,
  items,
  onItemSelect,
  headingAs: HeadingTag = 'h2',
  variant,
  ref,
}: IFormErrorSummaryProps) => {
  const classNames = formErrorSummaryVariants({ variant });

  return (
    <div
      ref={ref}
      tabIndex={-1}
      className={classNames.root}
    >
      <HeadingTag className={classNames.title}>{title}</HeadingTag>
      <List
        items={items}
        onSelect={onItemSelect}
      />
    </div>
  );
};
