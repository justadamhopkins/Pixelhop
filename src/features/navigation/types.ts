export type TNavigationLink = {
  label: string;
  href: string;
};

export type TNavigation = {
  /** Accessible name of the nav landmark, e.g. "Main" (read as "Main navigation"). */
  label: string;
  links: TNavigationLink[];
  action: TNavigationLink;
};

export type TFooterNavigation = {
  /** Accessible name of the nav landmark, e.g. "Footer" (read as "Footer navigation"). */
  label: string;
  /** Visible column heading, e.g. "Pages". */
  title: string;
  links: TNavigationLink[];
};

export type TFooter = {
  tagline: string;
  navigation: TFooterNavigation;
  /** Name after the year, e.g. "Pixelhop" → "© 2026 Pixelhop". */
  copyright: string;
  backToTop: string;
};
