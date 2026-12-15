'use client';

import { Heading } from '@atoms/Heading';
import { type TFormFieldPath } from '@typings/form';
import { type Ref } from 'react';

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
  headingAs = 'h2',
  variant,
  ref,
}: IFormErrorSummaryProps) => (
  <div
    ref={ref}
    role="alert"
    tabIndex={-1}
    className={formErrorSummaryVariants({ variant }).root}
  >
    <Heading
      as={headingAs}
      size="titleS"
    >
      {title}
    </Heading>
    <List
      items={items}
      onSelect={onItemSelect}
    />
  </div>
);
