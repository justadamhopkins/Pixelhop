import { usePathname } from 'next/navigation';
import { useCallback, useState } from 'react';

export const useOffcanvasMenu = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [previousPathname, setPreviousPathname] = useState(pathname);

  if (pathname !== previousPathname) {
    setPreviousPathname(pathname);
    setIsOpen(false);
  }

  const close = useCallback(() => setIsOpen(false), []);

  return { isOpen, setIsOpen, close };
};
