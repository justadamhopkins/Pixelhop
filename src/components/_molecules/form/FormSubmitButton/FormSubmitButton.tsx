import { type PropsWithChildren } from 'react';

import { Button, type TButtonVariants } from '@atoms/Button';
import { Icon } from '@atoms/Icon';

export interface IFormSubmitButtonProps {
  isSending: boolean;
  sendingLabel: string;
  size?: TButtonVariants['size'];
}

export const FormSubmitButton = ({
  isSending,
  sendingLabel,
  size,
  children,
}: PropsWithChildren<IFormSubmitButtonProps>) => (
  <Button
    type="submit"
    variant="accentInk"
    size={size}
    aria-disabled={isSending || undefined}
    aria-busy={isSending || undefined}
    onClick={event => {
      if (isSending) {
        event.preventDefault();
      }
    }}
  >
    {isSending ? (
      sendingLabel
    ) : (
      <>
        {children}
        <Icon
          name="arrow-right"
          size="inherit"
        />
      </>
    )}
  </Button>
);
