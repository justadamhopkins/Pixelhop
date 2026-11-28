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
