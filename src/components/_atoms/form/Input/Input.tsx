import { Input as BaseInput } from '@base-ui/react/input';
import { type ComponentProps } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { type TInputVariants, inputVariants } from './Input.variants';

export type TInputProps = TWithoutClassName<ComponentProps<typeof BaseInput>> &
  Pick<TInputVariants, 'variant'>;

export const Input = ({ variant, ...rest }: TInputProps) => (
  <BaseInput
    {...rest}
    className={inputVariants({ variant })}
  />
);
