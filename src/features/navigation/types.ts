export type TNavigationLink = {
  label: string;
  href: string;
};

export type TNavigation = {
  label: string;
  links: TNavigationLink[];
  action: TNavigationLink;
  menuAction: TNavigationLink;
};

export type TFooterNavigation = {
  label: string;
  title: string;
  links: TNavigationLink[];
};

export type TFooter = {
  tagline: string;
  navigation: TFooterNavigation;
  copyright: string;
  backToTop: string;
};
