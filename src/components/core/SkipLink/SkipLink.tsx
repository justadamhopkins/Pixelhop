import Link from 'next/link';

export const MAIN_CONTENT_ID = 'main-content';

export const SkipLink = () => {
  return (
    <Link
      href={`#${MAIN_CONTENT_ID}`}
      className="sr-only border-3 border-ink bg-primary px-4 py-2 font-bold text-ink shadow-sm focus:not-sr-only focus:fixed focus:top-space-s focus:left-space-s focus:z-50"
    >
      Skip to main content
    </Link>
  );
};
