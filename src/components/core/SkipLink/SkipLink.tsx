import Link from 'next/link';

import { skipLinkVariants } from './SkipLink.variants';

export const MAIN_CONTENT_ID = 'main-content';

export const SkipLink = () => {
  return (
    <Link
      href={`#${MAIN_CONTENT_ID}`}
      className={skipLinkVariants()}
    >
      Skip to main content
    </Link>
  );
};
