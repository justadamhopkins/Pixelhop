import { type ComponentPropsWithoutRef } from 'react';

import { Button, type TButtonVariants } from '@atoms/Button';
import { Icon } from '@atoms/Icon';
import { type TWithoutClassName } from '@typings/utils';

export type TProjectCardCtaProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'span'>, 'children'>
> &
  Pick<TButtonVariants, 'size'>;

export const Cta = ({ size = 'md', children }: TProjectCardCtaProps) => (
  <Button
    as="span"
    aria-hidden={true}
    variant="accentInk"
    size={size}
  >
    {children}
    <Icon
      name="arrow-up-right"
      size="inherit"
    />
  </Button>
);
