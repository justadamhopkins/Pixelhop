import Link from 'next/link';

import { Button, type TButtonVariants } from '@atoms/Button';
import { Icon, type TIconName } from '@atoms/Icon';

export type TAction = {
  label: string;
  href: string;
};

export interface IAction {
  action: TAction;
  variant?: TButtonVariants['variant'];
  size?: TButtonVariants['size'];
  icon?: TIconName;
}

export const Action = ({ action, variant, size, icon }: IAction) => (
  <Button
    as={Link}
    href={action.href}
    variant={variant}
    size={size}
  >
    {action.label}
    {icon && (
      <Icon
        name={icon}
        size="inherit"
      />
    )}
  </Button>
);
