import { Button, type TButtonVariants } from '@atoms/Button';
import { Icon } from '@atoms/Icon';
import Link from 'next/link';

export type TAction = {
  label: string;
  href: string;
};

export interface IActionProps {
  action: TAction;
  variant?: TButtonVariants['variant'];
  size?: TButtonVariants['size'];
  hasArrow?: boolean;
}

export const Action = ({
  action,
  variant,
  size,
  hasArrow = false,
}: IActionProps) => (
  <Button
    as={Link}
    href={action.href}
    variant={variant}
    size={size}
  >
    {action.label}
    {hasArrow && (
      <Icon
        name="arrow-right"
        size="inherit"
      />
    )}
  </Button>
);
