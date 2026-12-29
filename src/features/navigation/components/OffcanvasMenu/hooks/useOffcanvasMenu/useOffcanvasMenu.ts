import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { useMediaQuery } from '@hooks/useMediaQuery';

const DESKTOP_MEDIA_QUERY = '(min-width: 48rem)';

export const useOffcanvasMenu = () => {
  const pathname = usePathname();
  const isDesktop = useMediaQuery(DESKTOP_MEDIA_QUERY);
  const [isOpen, setIsOpen] = useState(false);
  const [previousPathname, setPreviousPathname] = useState(pathname);

  if (pathname !== previousPathname) {
    setPreviousPathname(pathname);
    setIsOpen(false);
  }

  // Reset rather than derive, so narrowing the window again doesn't reopen it.
  if (isOpen && isDesktop) {
    setIsOpen(false);
  }

  return { isOpen, setIsOpen };
};
