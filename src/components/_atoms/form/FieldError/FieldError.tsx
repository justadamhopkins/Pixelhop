import { Field as BaseField } from '@base-ui/react/field';

import { Icon } from '@atoms/Icon';
import { type TFieldErrors } from '@typings/form';
import { isNull } from '@utils/primitives/boolean';

import {
  type TFieldErrorVariants,
  fieldErrorVariants,
} from './FieldError.variants';

export interface IFieldErrorProps extends TFieldErrorVariants {
  id?: string;
  errors: TFieldErrors;
}

export const FieldError = ({ id, errors, variant }: IFieldErrorProps) => {
  return (
    <BaseField.Error
      id={id}
      match={!isNull(errors)}
      className={fieldErrorVariants({ variant })}
    >
      <Icon
        name="error"
        size="md"
      />
      {errors?.[0]}
    </BaseField.Error>
  );
};
