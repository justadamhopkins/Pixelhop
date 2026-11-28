import { useMediaQuery } from '@uidotdev/usehooks';
import { useEffect } from 'react';

const DESKTOP_MEDIA_QUERY = '(min-width: 48rem)';

export interface ICloseOnDesktop {
  onDesktop: () => void;
}

/**
 * Closes the menu when the viewport widens past `md`. Render it inside the
 * open panel only: `useMediaQuery` throws during server rendering.
 */
export const CloseOnDesktop = ({ onDesktop }: ICloseOnDesktop) => {
  const isDesktop = useMediaQuery(DESKTOP_MEDIA_QUERY);

  useEffect(() => {
    if (isDesktop) {
      onDesktop();
    }
  }, [isDesktop, onDesktop]);

  return null;
};
