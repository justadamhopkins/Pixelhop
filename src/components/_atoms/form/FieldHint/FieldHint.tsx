import { Field as BaseField } from '@base-ui/react/field';
import { type PropsWithChildren } from 'react';

import {
  type TFieldHintVariants,
  fieldHintVariants,
} from './FieldHint.variants';

export type TFieldHintProps = PropsWithChildren<
  TFieldHintVariants & { id?: string }
>;

export const FieldHint = ({ id, variant, children }: TFieldHintProps) => (
  <BaseField.Description
    id={id}
    className={fieldHintVariants({ variant })}
  >
    {children}
  </BaseField.Description>
);
